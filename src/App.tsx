import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Header, Footer, DownloadBar } from './components/Layout'
import { FeedbackModal } from './components/FeedbackModal'
const AppSimulator = lazy(() => import('./pages/AppSimulator').then(module => ({ default: module.AppSimulator })))
import { Home } from './pages/Home'
import { Guides, GuidePage, NotFound } from './pages/Guides'
import { VideoShorts } from './pages/VideoShorts'
import { LiveRuns } from './pages/LiveRuns'
import { guides } from './lib/guides'

function AppContent() {
  const [feedback, setFeedback] = useState(() => window.location.hash === '#feedback-section')
  const location = useLocation()
  // Stable, so FeedbackModal's setup effect (and its abort-on-cleanup) doesn't re-run on navigation.
  const closeFeedback = useCallback(() => setFeedback(false), [])
  // GitHub Pages redirects /guides/x to /guides/x/, so compare paths without the trailing slash.
  const path = location.pathname.replace(/\/+$/, '') || '/'
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const guide = guides.find(item => path === `/guides/${item.slug}`)
    document.title = path === '/app-simulator' ? 'App Simulator · FDNY Mutual Tracker' : path === '/shorts' ? 'Video Shorts · FDNY Mutual Tracker' : path === '/live-runs' ? 'Live FDNY Runs & Company Run Alerts · FDNY Mutual Tracker' : guide ? `${guide.title} · FDNY Mutual Tracker` : path.startsWith('/guides') ? 'How-to Guides · FDNY Mutual Tracker' : 'FDNY Mutual Tracker · Built for our job'
  }, [path])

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
          <Route path="/live-runs" element={<LiveRuns />} />
          <Route path="/guides/:slug" element={<GuidePage key={location.pathname} onFeedback={() => setFeedback(true)} />} />
          <Route path="/how-to-share-calendar.html" element={<Navigate to="/guides/share-calendar" replace />} />
          <Route path="/Send-MxP-Mutuals.html" element={<Navigate to="/guides/send-mxp-mutuals" replace />} />
          <Route path="/how-to-overtime-equalization.html" element={<Navigate to="/guides/overtime-equalization" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer onFeedback={() => setFeedback(true)} />
      {!isSimulator && <DownloadBar key={`download-${location.pathname}`} />}
      {feedback && <FeedbackModal onClose={closeFeedback} context={location.pathname} />}
    </>
  )
}

function App() {
  return <BrowserRouter><AppContent /></BrowserRouter>
}

export default App
