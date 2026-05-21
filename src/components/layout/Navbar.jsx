import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap, Star, ChevronDown } from 'lucide-react'
import { useProgress } from '../../hooks/useProgress'
import { XPBar } from '../ui/ProgressBar'

const NAV_LINKS = [
  { path: '/explore', label: 'Explore Colleges', emoji: '🏛️' },
  { path: '/fafsa', label: 'FAFSA Guide', emoji: '📋' },
  { path: '/scholarships', label: 'Scholarships', emoji: '🏆' },
  { path: '/careers', label: 'Careers', emoji: '🚀' },
  { path: '/student-life', label: 'Student Life', emoji: '🎓' },
  { path: '/budget', label: 'Budget', emoji: '💰' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { progress, levelProgress } = useProgress()

  const isActive = (path) => pathname === path

  return (
    <nav className="fixed top-0 left-0 right-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-9 h-9 bg-gradient-to-br from-brand-600 to-accent-purple rounded-xl flex items-center justify-center text-lg">
              🎓
            </div>
            <span className="font-display font-bold text-xl gradient-text hidden sm:block">FutureU</span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'bg-brand-50 text-brand-700 font-semibold'
                    : 'text-slate-600 hover:text-brand-600 hover:bg-brand-50'
                }`}
              >
                <span className="text-base">{link.emoji}</span>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/dashboard')}
              className="hidden sm:flex items-center gap-2 bg-brand-50 hover:bg-brand-100 text-brand-700 px-3 py-2 rounded-xl transition-all"
            >
              <Zap size={14} className="text-brand-500" />
              <span className="text-sm font-bold">Lvl {progress.level}</span>
              <div className="w-16 hidden md:block">
                <XPBar current={progress.xp} level={progress.level} levelProgress={levelProgress()} />
              </div>
            </button>

            <Link
              to="/dashboard"
              className="hidden sm:flex items-center gap-1.5 btn-primary text-sm px-4 py-2"
            >
              <Star size={14} />
              Dashboard
            </Link>

            <button
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-slate-100 bg-white overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              <div className="flex items-center gap-3 py-3 border-b border-slate-100 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-accent-purple rounded-xl flex items-center justify-center text-lg">
                  ⚡
                </div>
                <div className="flex-1">
                  <div className="font-bold text-slate-800 text-sm">Level {progress.level} Explorer</div>
                  <div className="text-xs text-slate-500">{progress.xp} XP earned</div>
                </div>
              </div>

              {NAV_LINKS.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-base font-medium transition-all ${
                    isActive(link.path)
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-xl">{link.emoji}</span>
                  {link.label}
                </Link>
              ))}

              <Link
                to="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 btn-primary w-full mt-3"
              >
                <Star size={16} />
                Go to Dashboard
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
