import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ScrollRestorer from './components/ScrollRestorer'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import SobrePage from './pages/SobrePage'
import EventosPage from './pages/EventosPage'
import GaleriaPage from './pages/GaleriaPage'
import AlbumPage from './pages/AlbumPage'
import ContactosPage from './pages/ContactosPage'
import SummerFestPage from './pages/SummerFestPage'

function App() {
  return (
    <BrowserRouter>
      <ScrollRestorer />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/sobre" element={<SobrePage />} />
            <Route path="/eventos" element={<EventosPage />} />
            <Route path="/galeria" element={<GaleriaPage />} />
            <Route path="/galeria/:slug" element={<AlbumPage />} />
            <Route path="/contactos" element={<ContactosPage />} />
            <Route path="/summer-fest" element={<SummerFestPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
