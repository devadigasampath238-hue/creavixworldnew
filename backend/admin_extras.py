"""admin_extras.py: extra endpoints for the CreavixWorld admin dashboard.

Adds (all admin-only except where noted):
  GET  /api/admin/enquiry-meta        status / notes / follow-up date for every enquiry
  POST /api/admin/enquiry-meta/<id>   save them for one enquiry
  GET  /api/admin/audit               last 50 admin actions
  GET  /api/admin/chat-insights       what visitors ask the chatbot, and how often the FAQ fallback answered
  POST /api/admin/check-links         is each portfolio website still online?
  GET  /api/admin/export              one-click JSON backup of projects, reviews, enquiries, pipeline
  GET  /api/admin/security            protection score, sign-in log, failed attempts, locked IP addresses
  POST /api/admin/unlock              unlock an IP address that was locked out
  POST /api/admin/logout-all          end every admin session on every device
  POST /api/admin/logout, /ping, GET /api/admin/all   small helpers the dashboard calls
Also (automatically, no code changes): records every sign-in attempt, blocks bot logins that fill the hidden
"website" field, and optionally enforces ADMIN_ALLOWED_IPS and emails you on login (ADMIN_LOGIN_ALERT=1).
Routes your app.py already defines are left alone. Sessions are assumed to last 8 hours (as in your make_token()).

Install: put this file next to app.py, then add ONE line to app.py, just above the line `init()`:

    import admin_extras; admin_extras.register(app, db, need_admin)

It creates its own tables on first use and never touches your existing ones.
"""
import os, re, time, threading, smtplib, urllib.request, urllib.error
from email.message import EmailMessage
from concurrent.futures import ThreadPoolExecutor
from flask import request, jsonify

PG = os.getenv('DATABASE_URL', '').startswith('postgres')
STATUSES = ('new', 'contacted', 'won', 'lost')
_ready = False
_sec_ready = False
SESSION_HOURS = 8
_lock = threading.Lock()
_last = {}      # audit debounce: label -> last time logged
_count = [0]    # used to prune old rows now and then


def register(app, db, need_admin):
    def setup():
        global _ready
        if _ready:
            return
        with _lock:
            if _ready:
                return
            pk = 'serial primary key' if PG else 'integer primary key'
            db("create table if not exists enquiry_meta(enquiry_id integer primary key, status text default 'new', notes text default '', follow_up text default '', updated integer)")
            db(f'create table if not exists admin_audit(id {pk}, ts integer, action text, detail text)')
            db(f'create table if not exists chat_log(id {pk}, ts integer, question text, basic integer default 0)')
            if PG:  # same protection as your other tables: only this backend can read them
                for t in ('enquiry_meta', 'admin_audit', 'chat_log'):
                    try:
                        db(f'alter table {t} enable row level security')
                    except Exception:
                        pass
            _ready = True

    def audit(action, detail=''):
        try:
            setup()
            now = int(time.time())
            if now - _last.get(action, 0) < 5:  # reordering sends many requests; log it once
                return
            _last[action] = now
            db('insert into admin_audit(ts,action,detail) values(?,?,?)', (now, action[:60], str(detail)[:200]))
            _count[0] += 1
            if _count[0] % 25 == 0:
                db('delete from admin_audit where id < (select max(id) from admin_audit) - 500')
        except Exception as ex:
            print('audit failed', ex)

    def chat_log(question, basic):
        try:
            setup()
            db('insert into chat_log(ts,question,basic) values(?,?,?)', (int(time.time()), question.strip()[:200], int(bool(basic))))
            _count[0] += 1
            if _count[0] % 25 == 0:  # keep only the newest 300 questions
                db('delete from chat_log where id < (select max(id) from chat_log) - 300')
        except Exception as ex:
            print('chat log failed', ex)

    RULES = [
        ('POST', r'/api/projects', 'Added website'),
        ('PATCH', r'/api/projects/\d+', 'Edited website'),
        ('DELETE', r'/api/projects/\d+', 'Deleted website'),
        ('POST', r'/api/reviews/\d+/approve', 'Approved review'),
        ('DELETE', r'/api/reviews/\d+', 'Deleted review'),
        ('DELETE', r'/api/enquiries/\d+', 'Deleted enquiry'),
        ('POST', r'/api/admin/enquiry-meta/\d+', 'Updated enquiry pipeline'),
        ('POST', r'/api/admin/check-links', 'Checked website links'),
        ('GET', r'/api/admin/export', 'Downloaded backup'),
    ]

    @app.after_request
    def x_hooks(r):
        try:
            if r.status_code < 300 and request.path.startswith('/api/'):
                # 1) record admin actions (only when the request carries a valid admin session)
                for m, pat, label in RULES:
                    if request.method == m and re.fullmatch(pat, request.path) and need_admin() is None:
                        if m == 'PATCH':
                            keys = set((request.get_json(silent=True) or {}).keys())
                            if keys == {'position'}:
                                label = 'Reordered websites'
                            elif keys == {'featured'}:
                                label = 'Changed featured website'
                        audit(label, request.path)
                        break
                # 2) remember what visitors ask the public chatbot (text only, no IP address)
                if request.method == 'POST' and request.path == '/api/chat' and r.status_code == 200:
                    msgs = (request.get_json(silent=True) or {}).get('messages') or []
                    q = next((str(x.get('text', '')) for x in reversed(msgs) if x.get('role') != 'model' and x.get('text')), '')
                    out = r.get_json(silent=True) or {}
                    if q and out.get('reply'):
                        chat_log(q, out.get('basic'))
        except Exception as ex:
            print('x_hooks failed', ex)
        return r

    # ---------- enquiry pipeline ----------
    @app.get('/api/admin/enquiry-meta')
    def x_meta_get():
        if (e := need_admin()):
            return e
        setup()
        return jsonify({str(r['enquiry_id']): {'status': r['status'] or 'new', 'notes': r['notes'] or '', 'follow_up': r['follow_up'] or ''}
                        for r in db('select * from enquiry_meta')})

    @app.post('/api/admin/enquiry-meta/<int:i>')
    def x_meta_set(i):
        if (e := need_admin()):
            return e
        setup()
        d = request.get_json(silent=True) or {}
        st = str(d.get('status', 'new')).lower()
        if st not in STATUSES:
            st = 'new'
        fu = str(d.get('follow_up', ''))[:10]
        if fu and not re.fullmatch(r'\d{4}-\d{2}-\d{2}', fu):
            fu = ''
        notes = str(d.get('notes', '')).strip()[:1000]
        if not db('select 1 from enquiries where id=?', (i,), one=True):
            return jsonify(error='Enquiry not found.'), 404
        db('insert into enquiry_meta(enquiry_id,status,notes,follow_up,updated) values(?,?,?,?,?) '
           'on conflict(enquiry_id) do update set status=excluded.status, notes=excluded.notes, follow_up=excluded.follow_up, updated=excluded.updated',
           (i, st, notes, fu, int(time.time())))
        return jsonify(ok=True)

    # ---------- audit log + chatbot insights ----------
    @app.get('/api/admin/audit')
    def x_audit_get():
        if (e := need_admin()):
            return e
        setup()
        return jsonify(db('select ts,action,detail from admin_audit order by id desc limit 50'))

    @app.get('/api/admin/chat-insights')
    def x_chat_get():
        if (e := need_admin()):
            return e
        setup()
        total = db('select count(*) as n from chat_log', one=True)['n']
        basic = db('select count(*) as n from chat_log where basic=1', one=True)['n']
        recent = [{'question': r['question'], 'basic': bool(r['basic']), 'created': time.strftime('%Y-%m-%d %H:%M:%S', time.gmtime(r['ts']))}
                  for r in db('select ts,question,basic from chat_log order by id desc limit 20')]
        return jsonify(total=total, basic=basic, recent=recent)

    # ---------- broken-link check ----------
    def probe(p):
        t0 = time.time()
        out = {'id': p['id'], 'ok': False, 'status': 0, 'ms': 0}
        for method in ('HEAD', 'GET'):
            try:
                req = urllib.request.Request(p['url'], method=method, headers={'User-Agent': 'Mozilla/5.0 (CreavixWorld link check)'})
                with urllib.request.urlopen(req, timeout=4) as resp:
                    code = resp.status
            except urllib.error.HTTPError as ex:
                code = ex.code
                if method == 'HEAD' and code in (403, 405, 501):
                    continue  # some servers refuse HEAD: try a normal GET
            except Exception:
                code = 0
            # 401/403/429 mean the site answered (it is just blocking bots), so it counts as online
            out.update(ok=bool(code) and (code < 400 or code in (401, 403, 429)), status=code, ms=int((time.time() - t0) * 1000))
            break
        return out

    @app.post('/api/admin/check-links')
    def x_links():
        if (e := need_admin()):
            return e
        projects = db('select id,url from projects order by "position",id limit 20')
        with ThreadPoolExecutor(max_workers=10) as pool:  # parallel, so it finishes inside Vercel's ~10 second limit
            return jsonify(list(pool.map(probe, projects)))

    # ---------- backup ----------
    @app.get('/api/admin/export')
    def x_export():
        if (e := need_admin()):
            return e
        setup()
        return jsonify(
            exported_at=time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()),
            projects=db('select * from projects order by "position",id'),
            reviews=db('select * from reviews order by id'),
            enquiries=db('select * from enquiries order by id'),
            enquiry_meta=db('select * from enquiry_meta order by enquiry_id'),
        )

    # ================= SECURITY: status, sign-in log, sign out everywhere, locked addresses =================
    def has(path, method):
        return any(r.rule == path and method in r.methods for r in app.url_map.iter_rules())

    def cip():
        return request.headers.get('X-Forwarded-For', request.remote_addr or '').split(',')[0].strip()

    def sec_setup():
        global _sec_ready
        if _sec_ready:
            return
        with _lock:
            if _sec_ready:
                return
            pk = 'serial primary key' if PG else 'integer primary key'
            db(f'create table if not exists login_log(id {pk}, ts integer, event text, ip text, ua text)')
            db('create table if not exists admin_state(k text primary key, v text)')
            if PG:
                for t in ('login_log', 'admin_state'):
                    try:
                        db(f'alter table {t} enable row level security')
                    except Exception:
                        pass
            _sec_ready = True

    def log_event(event):
        try:
            sec_setup()
            db('insert into login_log(ts,event,ip,ua) values(?,?,?,?)',
               (int(time.time()), event, cip()[:64], (request.headers.get('User-Agent') or '')[:200]))
            _count[0] += 1
            if _count[0] % 25 == 0:
                db('delete from login_log where id < (select max(id) from login_log) - 300')
        except Exception as ex:
            print('log_event failed', ex)

    def revoked_before():
        try:
            sec_setup()
            r = db("select v from admin_state where k='revoked_before'", one=True)
            return int(r['v']) if r else 0
        except Exception:
            return 0

    def send_alert(ip, ua):
        u, p = os.getenv('SMTP_USER'), os.getenv('SMTP_PASS')
        if not (os.getenv('ADMIN_LOGIN_ALERT') and u and p):
            return

        def go():
            try:
                m = EmailMessage()
                m['Subject'] = 'CreavixWorld admin sign-in'
                m['From'] = u
                m['To'] = os.getenv('NOTIFY_TO', 'teamcreavixworld.org@gmail.com')
                m.set_content(f'Someone signed in to your admin dashboard.\nTime (UTC): {time.strftime("%Y-%m-%d %H:%M:%S", time.gmtime())}\nIP: {ip}\nDevice: {ua}\n\nNot you? Open Security and press "Sign out all", then change your password.')
                with smtplib.SMTP_SSL('smtp.gmail.com', 465, timeout=5) as srv:
                    srv.login(u, p)
                    srv.send_message(m)
            except Exception as ex:
                print('login alert failed', ex)
        if os.getenv('VERCEL'):
            go()
        else:
            threading.Thread(target=go, daemon=True).start()

    @app.before_request
    def x_gate():
        path = request.path
        allow = [x.strip() for x in os.getenv('ADMIN_ALLOWED_IPS', '').split(',') if x.strip()]
        if allow and path.startswith('/api/admin/') and cip() not in allow:
            log_event('blocked_ip')
            return jsonify(error='This address is not allowed.'), 403
        if request.method == 'POST' and path == '/api/admin/login' and (request.get_json(silent=True) or {}).get('website'):
            log_event('honeypot')  # the hidden field is only ever filled in by bots
            return jsonify(error='Request blocked.'), 400
        h = request.headers.get('Authorization', '')
        if path.startswith('/api/') and h.startswith('Bearer '):
            try:  # sessions created before "Sign out everywhere" are dead
                if int(h[7:].split('.')[0]) - SESSION_HOURS * 3600 < revoked_before():
                    return jsonify(error='unauthorized'), 401
            except Exception:
                pass

    @app.after_request
    def x_login_log(r):
        try:
            if request.method == 'POST' and request.path in ('/api/admin/login', '/api/admin/verify'):
                out, c, ev = r.get_json(silent=True) or {}, r.status_code, None
                if c == 200 and out.get('token'):
                    ev = 'login_ok'
                elif c == 200 and out.get('challenge') is not None:
                    ev = 'password_ok'
                elif c == 429:
                    ev = 'locked'
                elif c == 400 and request.path.endswith('login') and 'aptcha' in str(out.get('error', '')):
                    ev = 'captcha_fail'
                elif c == 401:
                    ev = 'otp_fail' if request.path.endswith('verify') else 'login_fail'
                if ev:
                    log_event(ev)
                    if ev == 'login_ok':
                        send_alert(cip(), (request.headers.get('User-Agent') or '')[:120])
        except Exception as ex:
            print('x_login_log failed', ex)
        return r

    if not has('/api/admin/security', 'GET'):
        @app.get('/api/admin/security')
        def x_security():
            if (e := need_admin()):
                return e
            sec_setup()
            now, env = int(time.time()), os.getenv
            sk, pw = env('SESSION_SECRET') or '', env('ADMIN_PASSWORD') or ''
            fo = env('FRONTEND_ORIGIN') or '*'
            checks = {
                'totp': bool(env('ADMIN_TOTP_SECRET') and env('ADMIN_REQUIRE_OTP')),
                'secret': len(sk) >= 40,
                'pwlen': len(pw) >= 14,
                'hashed': None,  # not supported by this backend: the dashboard hides this row
                'username': (env('ADMIN_USERNAME', 'admin').strip().lower() not in ('', 'admin')),
                'turnstile': bool(env('TURNSTILE_SECRET') and env('TURNSTILE_SITEKEY') and env('ADMIN_REQUIRE_CAPTCHA')),
                'alerts': bool(env('ADMIN_LOGIN_ALERT') and env('SMTP_USER') and env('SMTP_PASS')),
                'cors': '*' not in [o.strip() for o in fo.split(',')],
                'allowlist': bool((env('ADMIN_ALLOWED_IPS') or '').strip()),
                'https': request.is_secure or request.headers.get('X-Forwarded-Proto', '') == 'https',
            }
            log = db('select event,ip,ua,ts from login_log order by id desc limit 30')
            fails24 = db("select count(*) as n from login_log where ts>? and event in ('login_fail','captcha_fail','otp_fail','honeypot','blocked_ip')", (now - 86400,), one=True)['n']
            try:
                locked = [{'ip': r['ip'], 'n': r['n'], 'until': r['last'] + 900}
                          for r in db('select ip, count(*) as n, max(ts) as last from auth_fails where ts>? group by ip having count(*)>=6', (now - 900,))]
            except Exception:
                locked = []
            return jsonify(checks=checks, log=log, fails24=fails24, idle_min=20, max_hours=SESSION_HOURS, locked=locked)

    if not has('/api/admin/unlock', 'POST'):
        @app.post('/api/admin/unlock')
        def x_unlock():
            if (e := need_admin()):
                return e
            ip = str((request.get_json(silent=True) or {}).get('ip', '')).strip()[:64]
            if not ip:
                return jsonify(error='No address given.'), 400
            try:
                db('delete from auth_fails where ip=?', (ip,))
            except Exception:
                pass
            log_event('unlock')
            return jsonify(ok=True)

    if not has('/api/admin/logout-all', 'POST'):
        @app.post('/api/admin/logout-all')
        def x_logout_all():
            if (e := need_admin()):
                return e
            sec_setup()
            db("insert into admin_state(k,v) values('revoked_before',?) on conflict(k) do update set v=excluded.v", (str(int(time.time())),))
            log_event('logout_all')
            return jsonify(ok=True)

    if not has('/api/admin/logout', 'POST'):
        @app.post('/api/admin/logout')
        def x_logout():
            if need_admin() is None:
                log_event('logout')
            return jsonify(ok=True)

    if not has('/api/admin/ping', 'POST'):
        @app.post('/api/admin/ping')
        def x_ping():
            if (e := need_admin()):
                return e
            return jsonify(ok=True)

    if not has('/api/admin/all', 'GET'):
        @app.get('/api/admin/all')
        def x_all():  # one request instead of four: the dashboard loads faster
            if (e := need_admin()):
                return e
            projs = [{**p, 'shot_url': (p['shot'] if p['shot'].startswith('http') else f"/static/shots/{p['shot']}") if p['shot'] else None}
                     for p in db('select * from projects order by "position",id')]
            return jsonify(projects=projs,
                           reviews=db('select * from reviews order by approved,id desc'),
                           enquiries=db('select * from enquiries order by id desc'),
                           stats=db('select day,n from hits order by day desc limit 14')[::-1])