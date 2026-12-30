import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeftRight, ArrowRight, ArrowUpRight, BellRing, CalendarCheck, CalendarRange, CalendarDays, DoorOpen, MapPin, MessageSquare, ShieldCheck, ScanLine, Smartphone } from 'lucide-react'
import { PhoneCarousel } from '../components/PhoneCarousel'
import { StoreButtons } from '../components/Layout'
import { guides } from '../lib/guides'

const ROTATOR_INTERVAL_MS = 3500

function useRotator(length: number, interval = ROTATOR_INTERVAL_MS) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  // WCAG 2.2.2: no auto-advance under reduced motion, and picking a card stops it for good.
  const [stopped, setStopped] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    if (paused || stopped) return
    const timer = window.setInterval(() => setIndex(v => (v + 1) % length), interval)
    return () => window.clearInterval(timer)
  }, [length, interval, paused, stopped])
  const choose = (i: number) => { setStopped(true); setIndex(i) }
  return { index, setIndex: choose, setPaused }
}

// Rolodex scroll effect for the "Drill in the kitchen" cards. Each card's tilt follows its place on screen:
// it stands up from lying back as it rises past the download bar, sits flat mid-screen, then flips up over its
// top edge and flies off under the header. Scrolling back reverses it. Off under reduced motion or without JS.
function useRolodex<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [active] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const grid = ref.current
    if (!grid || !active) return
    const clamp = (v: number) => Math.min(1, Math.max(0, v))
    let frame = 0
    const update = () => {
      frame = 0
      const header = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0
      const bar = document.querySelector('.download-bar:not(.is-hidden)')?.getBoundingClientRect().top ?? window.innerHeight
      const bottomEdge = Math.min(bar, window.innerHeight)
      const gridTop = grid.getBoundingClientRect().top
      // Keep the eye at the middle of the screen so cards folding up near the header show their face, not their back.
      grid.style.perspectiveOrigin = `50% ${Math.round(window.innerHeight / 2 - gridTop)}px`
      // Read layout positions (offsetTop ignores the transforms we set), then write.
      const cards = Array.from(grid.children) as HTMLElement[]
      const layout = cards.map(card => ({ top: gridTop + card.offsetTop, height: card.offsetHeight, lag: card.offsetLeft > 0 ? 70 : 0 }))
      cards.forEach((card, i) => {
        const { top, height, lag } = layout[i]
        // The right-hand card in a row trails its partner slightly, like the next card on the wheel.
        const enter = clamp((bottomEdge - (top + lag)) / (height * 1.1))
        const exit = clamp((header + 90 - (top + lag)) / (height * 0.9))
        card.style.setProperty('--enter', enter.toFixed(3))
        card.style.setProperty('--exit', exit.toFixed(3))
        card.dataset.rolodex = exit > 0 ? 'out' : 'in'
      })
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule) }
  }, [active])
  return [ref, active ? ' is-rolodex' : ''] as const
}

export function Home({ onFeedback }: { onFeedback: () => void }) {
  const [rolodexRef, rolodexClass] = useRolodex<HTMLDivElement>()
  return <>
    <section className="hero-section"><div className="container hero-grid">
      <div className="hero-copy"><p className="eyebrow hero-eyebrow"><span className="status-dot" /> <span className="hero-tencode">10-84</span> <span className="eyebrow-divider" /> READY FOR YOUR NEXT TOUR</p><h1>BUILT BY AN FDNY<br />FIREFIGHTER.<br /><span className="brass-text">MADE FOR OUR JOB.</span><br /><span className="red-text">EVERYTHING WE NEED.</span></h1><div className="home-simulator-cta"><Link className="button-outline button-outline--brass" to="/app-simulator">Try the app simulator <ArrowRight size={16} /></Link></div></div>
      <PhoneCarousel />
    </div><div className="container hero-trust hero-features"><span><ScanLine size={14} /> Find missing marks - Scan the OT Sheet with your phone</span><span className="trust-separator" aria-hidden="true" /><span><Smartphone size={14} /> Home-screen widget with your next tour</span><span className="trust-separator" aria-hidden="true" /><span><DoorOpen size={14} /> Door codes, phone numbers &amp; FDNY links</span><span className="trust-separator" aria-hidden="true" /><span><CalendarCheck size={14} /> Share Live App Calendar with family via iCal Link</span><span className="trust-separator" aria-hidden="true" /><span><ArrowLeftRight size={14} /> Swap Mutuals in the app</span></div></section>
    <section className="quick-help-section" id="field-guide"><div className="container"><div className="section-heading"><div><h2>Drill in the kitchen.</h2></div><Link className="text-link" to="/guides">All how-to guides <ArrowUpRight size={17} /></Link></div>
      <div ref={rolodexRef} className={`quick-help-grid${rolodexClass}`}>
      {guides.map(guide => <Link key={guide.slug} to={`/guides/${guide.slug}`} className="guide-card" data-umami-event="guide-click" data-umami-event-guide={guide.slug} data-umami-event-location="home"><div className="guide-card-top"><span className="card-icon"><guide.icon size={23} /></span><span className="guide-label">HOW-TO GUIDE</span><ArrowUpRight size={18} /></div><h3>{guide.shortTitle}</h3><p>{guide.description}</p><div className="guide-card-bottom"><span>Read the guide <ArrowRight size={16} /></span><small>{guide.time}</small></div></Link>)}
      <button className="feedback-card" onClick={onFeedback} data-umami-event="feedback-click" data-umami-event-location="home"><span className="feedback-card-top"><span className="card-icon"><MessageSquare size={23} /></span><span className="feedback-card-label">YOUR VOICE MATTERS</span><ArrowUpRight size={20} /></span><span className="feedback-card-title">HELP BUILD A BETTER APP.</span><span className="feedback-card-description">Found a bug? Have an idea?<br />Let’s make the next tour even better.</span><span className="feedback-card-cta">Send feedback <ArrowRight size={17} /></span></button>
      </div>
    </div>
    </section>
    <LocatorRotator />
    <section className="download-section"><div className="container"><p className="eyebrow">BIG IMPROVEMENTS SINCE YOU LAST TRIED IT</p><h2>24 HOURS FREE. TRY IT AGAIN.</h2><p>Every feature unlocked for 24 hours. No card, no subscription, no catch.</p><StoreButtons /><span className="download-footnote"><ShieldCheck size={14} /> Available for iPhone and Android. Your calendar stays yours.</span></div></section>
  </>
}

const FEATURE_CARDS = [
  { icon: BellRing, eyebrow: 'NEW IN V5.3.0', title: 'LIVE RUNS + COMPANY ALERTS.', text: 'Follow five companies and get a push when they go 10-75. Buff every run in the city, live, by borough.', image: '/images/company-run-alerts.webp', alt: 'Company Run Alerts screen following five units', dot: 'Show Live Runs and Company Alerts', link: '/live-runs' },
  { icon: MapPin, eyebrow: "WHO'S TAKING THE DETAIL?", title: 'TAKE IT ON THE HOP.', text: 'Search and navigate to any firehouse in NYC, right from your tracker.', image: '/images/original-4.webp', alt: 'FDNY Unit Locator map showing firehouses in Manhattan', dot: 'Show Take it on the hop' },
  { icon: CalendarDays, panel: 'vacation', eyebrow: "WHEN'S YOUR NEXT VACATION?", title: 'VACATION LOOKUP.', text: 'Just enter your vacation letter and group number to find your vacation sets until 2033.', image: '/images/screen-13.webp', alt: 'Vacation Lookup showing vacation sets by seniority', dot: 'Show Vacation Lookup' },
  { icon: ArrowLeftRight, panel: 'mutual', eyebrow: 'NEED A MUTUAL?', title: 'SEND MUTUALS WITH A LONG PRESS.', text: 'Send your MX partner the next sets for approval, or post a tour off on the Mutual Board.', image: '/images/long-press-mutuals.webp', alt: 'Long-press menu on a calendar day with Create Board Post for MX Off and Send Set to MX Partner', dot: 'Show Send mutuals with a long press' },
  { icon: CalendarRange, eyebrow: "IT'S HERE NOW.", title: 'ABCD CHART?', text: 'Swap tours and track RSOT by hours.', image: '/images/abcd-chart.webp', alt: 'Month calendar showing A, B, C and D tours with RSOT, MSOT and mutual entries', dot: 'Show ABCD Chart' },
]

function LocatorRotator() {
  const { index, setIndex, setPaused } = useRotator(FEATURE_CARDS.length)
  return (
    <section
      className="locator-rotator"
      aria-roledescription="carousel"
      aria-label="Featured features"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="container locator-rotator-viewport">
        {FEATURE_CARDS.map((card, i) => (
          <div key={card.title} className={`locator-card ${index === i ? 'is-active' : 'is-hidden'}`} aria-hidden={index !== i}>
            <div className={card.panel ? `locator-panel locator-panel--${card.panel}` : 'locator-panel'}>
              <div className="locator-copy">
                <span className="small-icon"><card.icon size={22} /></span>
                <p className="eyebrow">{card.eyebrow}</p>
                <h2>{card.title}</h2>
                <p>{card.text}</p>
                {card.link && <Link className="text-link" to={card.link} tabIndex={index === i ? undefined : -1}>See Live Runs <ArrowRight size={16} /></Link>}
              </div>
              <div className="locator-image"><img src={card.image} alt={card.alt} loading="lazy" /></div>
            </div>
          </div>
        ))}
      </div>
      <div className="locator-rotator-dots" role="tablist" aria-label="Choose feature">
        {FEATURE_CARDS.map((card, i) => (
          <button
            key={card.title}
            role="tab"
            aria-selected={index === i}
            aria-label={card.dot}
            className={index === i ? 'is-active' : ''}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  )
}
