# CreavixWorld update: 6 small edits to src/App.tsx

## 1. Copy files into your project
- public/creavix-film.mp4, public/creavix-film-poster.jpg, public/sampath-dots.png  ->  your /public folder
- src/extras.tsx, src/extras.css  ->  your /src folder

## 2. Imports (top of App.tsx, after the lucide-react import)
import { Film, WhyUs, FAQ, BackToTop, Rotator } from './extras'
import './extras.css'

## 3. NAV (adds a FILM link; show 5 links in the top bar)
const NAV = ['home', 'work', 'film', 'services', 'about', 'reviews', 'contact']
and change  NAV.slice(0, 4)  ->  NAV.slice(0, 5)

## 4. Founder card = dotted portrait (replace the whole FounderCard line)
const FounderCard = () => <figure className="fc2"><Portrait small /><figcaption><b>Sampath Devadiga</b><span>Developer & Founder, CreavixWorld</span></figcaption></figure>
(Portrait is defined above it already and uses /sampath-dots.png)

## 5. Hero: add the rotating line
Right after the hero paragraph  <p>I’m Sampath, a developer ... and more.</p>  add:
<Rotator />

## 6. Place the new sections
- <BackToTop />  right after  <Chatbot />
- <Film />       between  </section> of #work  and  <StatsStrip ... />
- <WhyUs />      right before  <Planner />
- <FAQ />        right after  <Reviews list={reviews} projects={projects} />
