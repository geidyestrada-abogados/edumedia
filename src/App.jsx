import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ErrorBoundary from './components/ErrorBoundary'
import Home from './pages/Home'
import MediaLibrary from './pages/MediaLibrary'
import Resources from './pages/Resources'
import Contact from './pages/Contact'
import { ThemeProvider } from './context/ThemeContext'

// Lazy load editores multimedia para evitar errores de carga
const ImageEditor = lazy(() => import('./pages/ImageEditor'))
const AudioEditor = lazy(() => import('./pages/AudioEditor'))
const VideoEditor = lazy(() => import('./pages/VideoEditor'))

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <a href="#main-content" className="skip-to-content">
            Saltar al contenido principal
          </a>
          <Navbar />
          <main id="main-content" className="flex-grow">
            <ErrorBoundary>
              <Suspense fallback={
                <div className="flex items-center justify-center min-h-screen">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto mb-4"></div>
                    <p className="text-gray-600 dark:text-gray-400">Cargando...</p>
                  </div>
                </div>
              }>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/biblioteca" element={<MediaLibrary />} />
                  <Route path="/editor-imagenes" element={<ImageEditor />} />
                  <Route path="/editor-audio" element={<AudioEditor />} />
                  <Route path="/editor-video" element={<VideoEditor />} />
                  <Route path="/recursos" element={<Resources />} />
                  <Route path="/contacto" element={<Contact />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  )
}

export default App
