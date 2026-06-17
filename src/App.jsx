import { Suspense, lazy } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Footer from './components/Footer'

// Lazy-load the heavy 3D canvas to keep initial paint fast
const Background3D = lazy(() => import('./components/Background3D'))

function Loader() {
  return (
    <div
      className="fixed inset-0 z-0 flex items-center justify-center"
      style={{ background: '#050816' }}
    >
      <div
        className="w-8 h-8 rounded-full border-2 animate-spin"
        style={{
          borderColor: 'transparent',
          borderTopColor: '#00d4ff',
          borderRightColor: '#a855f7',
        }}
      />
    </div>
  )
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-grid" style={{ background: '#050816' }}>
      {/* 3D Background - fixed, behind all content */}
      <Suspense fallback={<Loader />}>
        <Background3D />
      </Suspense>

      {/* Foreground UI */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Achievements />
        </main>
        <Footer />
      </div>
    </div>
  )
}
