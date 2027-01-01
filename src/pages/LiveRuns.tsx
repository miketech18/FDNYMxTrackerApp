import { useState } from 'react'
import { ArrowDown, BellRing, Check, ChevronLeft, ExternalLink, RadioTower, ShieldCheck } from 'lucide-react'
import { StoreButtons } from '../components/Layout'

const BOROUGHS = [['MN', 'Manhattan'], ['BX', 'Bronx'], ['BK', 'Brooklyn'], ['QN', 'Queens'], ['SI', 'Staten Island']] as const
const TYPES = ['Fire', 'EMS', 'Police', 'Other'] as const

// Made-up calls: the page shows how the feed looks, never real incidents.
const SAMPLE_CALLS = [
  { time: '1:41 PM', borough: 'Bronx', type: 'Fire', box: 'Box 9921', title: '10-75 Transmitted for Fire in a Private Dwelling', text: 'Fire on the second floor of a 2-story frame. All hands are working, with a primary search under way.', units: 'E199, L99, BN99, SQ99, R99' },
  { time: '1:37 PM', borough: 'Queens', type: 'Fire', box: 'Box 9912', title: 'Food on the Stove in a 6-Story Multiple Dwelling', text: 'Units are on scene with food on the stove in a fourth-floor apartment. Smoke condition in the apartment only, being vented.', units: 'E99, L99' },
  { time: '1:30 PM', borough: 'Manhattan', type: 'EMS', box: null, title: 'Person Injured on a Subway Platform', text: 'EMS is treating one patient on the platform. Trains are running with delays in both directions.', units: null },
  { time: '1:22 PM', borough: 'Brooklyn', type: 'Police', box: null, title: 'Street Closed for Police Activity', text: 'Police have closed one block to traffic. Expect detours in the area.', units: null },
  { time: '1:15 PM', borough: 'Staten Island', type: 'Other', box: null, title: 'Water Main Break Floods an Intersection', text: 'DEP crews are on the way. Water is covering both lanes at the intersection.', units: null },
]

export function LiveRuns() {
  return <>
    <section className="hero-section lr-hero"><div className="container"><div className="hero-copy">
      <p className="eyebrow hero-eyebrow"><span className="status-dot" /> <span className="hero-tencode">10-75</span> <span className="eyebrow-divider" /> NEW IN V5.3.0</p>
      <h1>STOP MONITORING<br />THE SCANNER.<br /><span className="brass-text">FOLLOW YOUR COMPANIES.</span><br /><span className="red-text">BUFF EVERY RUN LIVE.</span></h1>
      <p className="lr-lede">Pick five companies and your phone tells you when they catch a job. Or open the feed and see every run in the city as it comes in, sorted by borough.</p>
      <div className="lr-jump"><a className="button-outline button-outline--brass" href="#company-run-alerts">Company Run Alerts <ArrowDown size={16} /></a><a className="button-outline" href="#live-fdny-runs">Live FDNY Runs <ArrowDown size={16} /></a></div>
    </div></div></section>

    <section className="lr-feature" id="company-run-alerts"><div className="container lr-feature-grid">
      <div className="lr-copy">
        <span className="small-icon"><BellRing size={22} /></span>
        <p className="eyebrow">COMPANY RUN ALERTS <span className="lr-badge">ADD-ON · $4.99/YEAR</span></p>
        <h2>PICK 5. YOUR PHONE CALLS IT.</h2>
        <p>For $4.99 a year, follow up to five units: engines, ladders, squads, rescues or battalions. When one of them is on a run that goes 10-75 or greater, you get a push. You get another when it's under control.</p>
        <ul className="lr-points">
          <li><Check size={16} /> Find units by borough, division and battalion</li>
          <li><Check size={16} /> 10-75 or greater, and under control, straight to your lock screen</li>
          <li><Check size={16} /> A new follow starts alerting within about 30 minutes</li>
          <li><Check size={16} /> Turn it on in Settings, then Company Run Alerts</li>
        </ul>
        <figure className="lr-push"><img src="/images/company-run-alerts-push.webp" alt="Three FDNY Mutual Tracker notifications for E99 at a structural fire: 10-75, then all hands, then alarm" loading="lazy" /><figcaption>What it looks like on your lock screen.</figcaption></figure>
      </div>
      <div className="lr-device"><img src="/images/company-run-alerts.webp" alt="Company Run Alerts screen following E99, L99, BN99, SQ99 and R99, with units grouped by borough, division and battalion" loading="lazy" /></div>
    </div></section>

    <section className="lr-feature lr-feature--alt" id="live-fdny-runs"><div className="container lr-feature-grid">
      <LiveFeedMockup />
      <div className="lr-copy">
        <span className="small-icon"><RadioTower size={22} /></span>
        <p className="eyebrow">LIVE FDNY RUNS <span className="lr-badge lr-badge--included">INCLUDED</span></p>
        <h2>ALL 10-75 BOXES IN NYC AT A GLANCE.</h2>
        <p>See what's going on across the five boroughs as calls come in. Filter by borough, or by Fire, EMS, Police and Other. Try the chips on the phone.</p>
        <ul className="lr-points">
          <li><Check size={16} /> Updates live as calls come in</li>
          <li><Check size={16} /> Time, borough, type and box on every run</li>
          <li><Check size={16} /> Units on the run, when they're known</li>
          <li><Check size={16} /> Open it from Settings, then Live FDNY Runs</li>
        </ul>
      </div>
    </div></section>

    <section className="download-section"><div className="container"><p className="eyebrow">LIVE RUNS COME WITH THE APP</p><h2>GET V5.3.0 NOW.</h2><p>Live FDNY Runs is included. Company Run Alerts is a $4.99-a-year add-on you turn on in Settings.</p><StoreButtons /><span className="download-footnote"><ShieldCheck size={14} /> Available for iPhone and Android.</span></div></section>
  </>
}

function LiveFeedMockup() {
  const [boroughs, setBoroughs] = useState<string[]>(BOROUGHS.map(([, name]) => name))
  const [types, setTypes] = useState<string[]>([...TYPES])
  const toggle = (list: string[], set: (next: string[]) => void, value: string) => set(list.includes(value) ? list.filter(item => item !== value) : [...list, value])
  const calls = SAMPLE_CALLS.filter(call => boroughs.includes(call.borough) && types.includes(call.type))
  return <figure className="lr-mock-wrap">
    <div className="lr-device lr-mock">
      <div className="lr-mock-top"><span className="lr-mock-back" aria-hidden="true"><ChevronLeft size={16} /></span><img src="/images/nyc-alert-logo.webp" alt="NYC Alert" /><span className="lr-mock-open" aria-hidden="true"><ExternalLink size={13} /></span></div>
      <div className="lr-mock-filters">
        <p>Live · updates as calls come in</p>
        <div className="lr-chips lr-chips--5" role="group" aria-label="Filter sample calls by borough">
          {BOROUGHS.map(([code, name]) => <button key={code} className={`lr-chip${boroughs.includes(name) ? ' is-on' : ''}`} aria-pressed={boroughs.includes(name)} aria-label={name} onClick={() => toggle(boroughs, setBoroughs, name)}>{boroughs.includes(name) && <Check size={11} />}{code}</button>)}
        </div>
        <div className="lr-chips lr-chips--4" role="group" aria-label="Filter sample calls by type">
          {TYPES.map(type => <button key={type} className={`lr-chip${types.includes(type) ? ' is-on' : ''}`} aria-pressed={types.includes(type)} onClick={() => toggle(types, setTypes, type)}>{types.includes(type) && <Check size={11} />}{type}</button>)}
        </div>
      </div>
      <ol className="lr-mock-feed" aria-live="polite">
        {calls.map(call => <li key={call.title}>
          <p className="lr-meta">{[call.time, call.borough, call.type, call.box].filter(Boolean).join(' · ')}</p>
          <h3>{call.title}</h3>
          <p>{call.text}</p>
          {call.units && <p className="lr-units">{call.units}</p>}
        </li>)}
        {!calls.length && <li className="lr-empty">No sample calls match these filters.</li>}
      </ol>
    </div>
    <figcaption>Sample calls for illustration.</figcaption>
  </figure>
}
