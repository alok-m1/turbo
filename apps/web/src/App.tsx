import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Tailwind CSS v4 + Vite + React
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Professional setup with custom theme variables, extended utilities, and modern design patterns
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-medium">
            <h2 className="text-2xl font-semibold mb-4 text-blue-400">Custom Colors</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-1000"></div>
                <span>Custom Blue (--color-blue-1000)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-purple-1000"></div>
                <span>Custom Purple (--color-purple-1000)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-red-1000"></div>
                <span>Custom Red (--color-red-1000)</span>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-medium">
            <h2 className="text-2xl font-semibold mb-4 text-purple-400">Extended Utilities</h2>
            <div className="space-y-3">
              <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
                <p className="text-2xs text-slate-400">Extra Small Text (--font-size-2xs)</p>
              </div>
              <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700">
                <p className="text-3xl font-bold">Large Text (--font-size-3xl)</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button 
            onClick={() => setCount((count) => count + 1)}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-soft"
          >
            Count is {count}
          </button>
          <p className="mt-4 text-slate-400">
            Interactive button with custom shadows and hover effects
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
