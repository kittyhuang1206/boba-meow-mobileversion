import { motion } from 'framer-motion'
import clsx from 'clsx'

const VARIANTS = {
  blue:    'bg-blue-100 text-blue-700 border-blue-200',
  purple:  'bg-violet-100 text-violet-700 border-violet-200',
  green:   'bg-emerald-100 text-emerald-700 border-emerald-200',
  teal:    'bg-teal-100 text-teal-700 border-teal-200',
  orange:  'bg-orange-100 text-orange-700 border-orange-200',
  pink:    'bg-pink-100 text-pink-700 border-pink-200',
  gold:    'bg-amber-100 text-amber-700 border-amber-200',
  red:     'bg-red-100 text-red-700 border-red-200',
  slate:   'bg-slate-100 text-slate-700 border-slate-200',
  white:   'bg-white/20 text-white border-white/30',
}

export function Badge({ children, variant = 'blue', size = 'sm', emoji, className }) {
  const sizes = {
    xs: 'px-2 py-0.5 text-xs',
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-1.5 text-base',
  }

  return (
    <span className={clsx(
      'inline-flex items-center gap-1 rounded-full font-semibold border',
      VARIANTS[variant],
      sizes[size],
      className
    )}>
      {emoji && <span>{emoji}</span>}
      {children}
    </span>
  )
}

export function AchievementBadge({ name, emoji, earned, description }) {
  return (
    <motion.div
      className={clsx(
        'flex flex-col items-center gap-2 p-4 rounded-2xl border-2 text-center transition-all',
        earned
          ? 'bg-gradient-to-b from-amber-50 to-yellow-50 border-amber-300 shadow-md'
          : 'bg-slate-50 border-slate-200 opacity-50 grayscale'
      )}
      whileHover={earned ? { scale: 1.05 } : {}}
    >
      <div className={clsx(
        'w-14 h-14 rounded-full flex items-center justify-center text-2xl',
        earned ? 'bg-gradient-to-br from-amber-400 to-orange-400 shadow-lg' : 'bg-slate-200'
      )}>
        {emoji}
      </div>
      <div className="font-bold text-sm text-slate-800">{name}</div>
      {description && <div className="text-xs text-slate-500">{description}</div>}
      {!earned && <div className="text-xs font-semibold text-slate-400">Locked</div>}
    </motion.div>
  )
}

export const ALL_BADGES = [
  { id: 'first-step', name: 'First Step', emoji: '👣', description: 'Started your journey' },
  { id: 'fafsa-starter', name: 'FAFSA Brave', emoji: '📋', description: 'Began FAFSA simulator' },
  { id: 'fafsa-complete', name: 'FAFSA Champion', emoji: '🏆', description: 'Completed FAFSA simulator' },
  { id: 'scholar-seeker', name: 'Scholar Seeker', emoji: '🔍', description: 'Explored scholarships' },
  { id: 'career-explorer', name: 'Career Explorer', emoji: '🗺️', description: 'Explored 3 careers' },
  { id: 'budget-boss', name: 'Budget Boss', emoji: '💰', description: 'Completed budget simulator' },
  { id: 'college-curious', name: 'College Curious', emoji: '🎓', description: 'Explored all college types' },
  { id: 'life-simulator', name: 'Life Simulator', emoji: '🎮', description: 'Completed student life scenarios' },
  { id: 'dream-builder', name: 'Dream Builder', emoji: '⭐', description: 'Bookmarked 3+ colleges' },
  { id: 'level-5', name: 'Rising Star', emoji: '🌟', description: 'Reached Level 5' },
  { id: 'level-10', name: 'College Ready', emoji: '🎯', description: 'Reached Level 10' },
  { id: 'knowledge-king', name: 'Knowledge King', emoji: '👑', description: 'Completed all modules' },
]
