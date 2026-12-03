import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Header, Footer, DownloadBar } from './components/Layout'
import { FeedbackModal } from './components/FeedbackModal'
const AppSimulator = lazy(() => import('./pages/AppSimulator').then(module => ({ default: module.AppSimulator })))
import { Home } from './pages/Home'
import { Guides, GuidePage, NotFound } from './pages/Guides'
import { VideoShorts } from './pages/VideoShorts'
import { guides } from './lib/guides'

function AppContent() {
  const [feedback, setFeedback] = useState(() => window.location.hash === '#feedback-section')
  const location = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const guide = guides.find(item => location.pathname === `/guides/${item.slug}`)
    document.title = location.pathname.replace(/\/$/, '') === '/app-simulator' ? 'App Simulator · FDNY Mutual Tracker' : location.pathname.replace(/\/$/, '') === '/shorts' ? 'Video Shorts · FDNY Mutual Tracker' : guide ? `${guide.title} · FDNY Mutual Tracker` : location.pathname.includes('guides') ? 'How-to Guides · FDNY Mutual Tracker' : 'FDNY Mutual Tracker · Built for our job'
  }, [location.pathname])

  const isSimulator = /^\/app-simulator(?:\/|$)/i.test(location.pathname)

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      {!isSimulator && <Header key={`header-${location.pathname}`} onFeedback={() => setFeedback(true)} />}
      <main id="main-content" key={`main-${location.pathname}`} className="page-fade">
        <Routes>
          <Route path="/" element={<Home onFeedback={() => setFeedback(true)} />} />
          <Route path="/app-simulator" element={<Suspense fallback={<p role="status" className="container">Loading app simulator…</p>}><AppSimulator /></Suspense>} />
          <Route path="/guides" element={<Guides onFeedback={() => setFeedback(true)} />} />
          <Route path="/shorts" element={<VideoShorts />} />
          <Route path="/guides/:slug" element={<GuidePage key={location.pathname} onFeedback={() => setFeedback(true)} />} />
          <Route path="/how-to-share-calendar.html" element={<Navigate to="/guides/share-calendar" replace />} />
          <Route path="/Send-MxP-Mutuals.html" element={<Navigate to="/guides/send-mxp-mutuals" replace />} />
          <Route path="/how-to-overtime-equalization.html" element={<Navigate to="/guides/overtime-equalization" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer onFeedback={() => setFeedback(true)} />
      {location.pathname.replace(/\/$/, '') !== '/app-simulator' && <DownloadBar key={`download-${location.pathname}`} />}
      {feedback && <FeedbackModal onClose={() => setFeedback(false)} context={location.pathname} />}
    </>
  )
}

function App() {
  return <BrowserRouter><AppContent /></BrowserRouter>
}

export default App
