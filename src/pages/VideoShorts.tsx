import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Play } from 'lucide-react'

const shorts = [
  { slug: 'get-into-the-job-kid', title: 'GTA6 - Get into the job, Kid!' },
  { slug: 'throw-phone', title: 'Throw Phone' },
  { slug: 'chauffer-panic', title: 'Chauffeur Panic' },
  { slug: 'shes-on-the-list', title: "She's on the list" },
  { slug: 'hot-hallway', title: 'Hot Hallway' },
  { slug: 'gta6-v1', title: 'GTA6 - v1 (720p cut)' },
]

export function VideoShorts() {
  return <>
    <section className="page-hero"><div className="container"><Link to="/guides" className="back-link"><ArrowLeft size={15} /> All how-to guides</Link><p className="eyebrow">VIDEO SHORTS</p><h1>WATCH IT<br /><span className="brass-text">IN UNDER A MINUTE.</span></h1><p>Quick clips from FDNY Mutual Tracker. Tap play on any short.</p></div></section>
    <section className="guide-library"><div className="container"><div className="shorts-grid">{shorts.map(short => <article key={short.slug} className="short-card"><div className="short-frame"><video controls playsInline preload="none" poster={`/videos/shorts/${short.slug}-poster.jpg`} aria-label={short.title}><source src={`/videos/shorts/${short.slug}.mp4`} type="video/mp4" /></video></div><h2><Play size={15} /> {short.title}</h2></article>)}</div><div className="guide-library-footer"><div><h3>Want a short on something specific?</h3><p>Tell me what would help and it may end up here.</p></div><Link to="/guides" className="button-outline">Browse how-to guides <ArrowRight size={16} /></Link></div></div></section>
  </>
}
