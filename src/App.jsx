import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ToastProvider from './components/Toast'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Create from './pages/Create'
import Pricing from './pages/Pricing'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/create" element={<Create />} />
          <Route path="/pricing" element={<Pricing />} />
        </Routes>
        <Footer />
      </ToastProvider>
    </BrowserRouter>
  )
}
