import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-accent-purple rounded-xl flex items-center justify-center text-lg">
                🎓
              </div>
              <span className="font-display font-bold text-xl text-white">FutureU</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Helping first-generation and underrepresented students navigate the path to college and career success. Your future is possible.
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm">
              <span>Made with</span>
              <Heart size={14} className="text-pink-400 fill-pink-400" />
              <span>for students everywhere</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Explore</h4>
            <ul className="space-y-2 text-sm">
              {[
                ['/', 'Home'],
                ['/explore', '🏛️ College Explorer'],
                ['/fafsa', '📋 FAFSA Guide'],
                ['/scholarships', '🏆 Scholarships'],
                ['/careers', '🚀 Career Explorer'],
              ].map(([path, label]) => (
                <li key={path}>
                  <Link to={path} className="hover:text-brand-400 transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Learn More</h4>
            <ul className="space-y-2 text-sm">
              {[
                ['/student-life', '🎓 Student Life'],
                ['/budget', '💰 Budget Tool'],
                ['/dashboard', '⭐ My Dashboard'],
              ].map(([path, label]) => (
                <li key={path}>
                  <Link to={path} className="hover:text-brand-400 transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h4 className="text-white font-semibold mb-2 text-sm">Resources</h4>
              <ul className="space-y-1 text-xs text-slate-500">
                <li>studentaid.gov — FAFSA</li>
                <li>commonapp.org — Applications</li>
                <li>bigfuture.collegeboard.org</li>
                <li>uncf.org — Scholarships</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            © 2024 FutureU Platform. Educational use only. Financial aid information is approximate — always verify with official sources.
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1">🔒 Private & Safe</span>
            <span className="flex items-center gap-1">📱 Mobile Friendly</span>
            <span className="flex items-center gap-1">♿ Accessible</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
