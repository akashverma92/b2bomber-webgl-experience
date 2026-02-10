import { useRef, useEffect } from 'react'
import ThreeScene from './components/ThreeScene'

function App() {
  return (
    <div className="relative w-full min-h-screen bg-black text-white overflow-x-hidden selection:bg-blue-500 selection:text-white">
      {/* 3D Background */}
      <div className="fixed inset-0 z-0">
        <ThreeScene />
      </div>

      {/* Content Overlay */}
      <main className="relative z-10 w-full">
        {/* Hero Section */}
        <section className="h-screen flex flex-col items-center justify-center p-8">
          <div className="text-center space-y-4 mix-blend-difference">
            <h2 className="text-blue-500 tracking-[0.2em] text-sm md:text-base font-bold uppercase animate-pulse">
              Next Gen Stealth Technology
            </h2>
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-600 drop-shadow-lg">
              AEROZONE
            </h1>
            <p className="max-w-md mx-auto text-gray-400 text-sm md:text-lg leading-relaxed">
              Dominating the skies with unmatchable precision and stealth capabilities.
              The future of aerial superiority is here.
            </p>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <svg
              className="w-6 h-6 text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7-7-7" />
            </svg>
          </div>
        </section>

        {/* Features Section */}
        <section className="min-h-screen bg-gradient-to-b from-transparent via-black/80 to-black backdrop-blur-sm flex items-center justify-center py-20">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="border-l-2 border-blue-500 pl-6">
                <h3 className="text-3xl font-bold mb-2">Radar Insolence</h3>
                <p className="text-gray-400">
                  Advanced composite materials and shape design reduce radar cross-section to that of a large bird.
                </p>
              </div>
              <div className="border-l-2 border-transparent hover:border-blue-500 pl-6 transition-colors duration-300">
                <h3 className="text-3xl font-bold mb-2">Global Reach</h3>
                <p className="text-gray-400">
                  Capable of delivering massive payloads to any coordinate on Earth with a single refueling.
                </p>
              </div>
              <div className="border-l-2 border-transparent hover:border-blue-500 pl-6 transition-colors duration-300">
                <h3 className="text-3xl font-bold mb-2">Digital Dominance</h3>
                <p className="text-gray-400">
                  Integrated sensor suites provide unparalleled situational awareness and electronic warfare capabilities.
                </p>
              </div>
            </div>

            {/* Visual placeholder or secondary graphic */}
            <div className="bg-blue-900/10 border border-blue-500/20 rounded-lg p-8 aspect-square flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-blue-500/5 group-hover:bg-blue-500/10 transition-colors" />
              <div className="relative text-center">
                <span className="text-5xl font-mono font-bold block mb-2">{`0128`}</span>
                <span className="text-xs tracking-widest text-blue-400 uppercase">System Active</span>
              </div>

              {/* Decorative lines */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-blue-500" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-blue-500" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-blue-500" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-blue-500" />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 bg-black border-t border-white/10 text-center text-gray-600 text-sm">
          <p>&copy; 2026 AEROZONE DEFENSE SYSTEMS. CLASSIFIED.</p>
        </footer>
      </main>
    </div>
  )
}

export default App
