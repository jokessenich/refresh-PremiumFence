import { useState, useEffect, useCallback } from 'react'
import Nav from './components/Nav'
import Footer from './components/Footer'
import MockupModal from './components/MockupModal'
import HomePage from './pages/HomePage'
import WorkPage from './pages/WorkPage'
import ApproachPage from './pages/ApproachPage'
import PricingPage from './pages/PricingPage'
import ClientsPage from './pages/ClientsPage'

export default function App() {
  const [page, setPage] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [modal, setModal] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const openModal = useCallback(() => setModal(true), [])
  const closeModal = useCallback(() => setModal(false), [])

  const renderPage = () => {
    switch (page) {
      case 'work':     return <WorkPage openModal={openModal} />
      case 'approach':  return <ApproachPage openModal={openModal} />
      case 'pricing':   return <PricingPage openModal={openModal} />
      case 'clients':   return <ClientsPage openModal={openModal} />
      default:          return <HomePage openModal={openModal} go={setPage} />
    }
  }

  return (
    <div className="grain">
      <Nav page={page} go={setPage} scrolled={scrolled} openModal={openModal} />
      <main>{renderPage()}</main>
      <Footer go={setPage} />
      <MockupModal open={modal} close={closeModal} />
    </div>
  )
}
