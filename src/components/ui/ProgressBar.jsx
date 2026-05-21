import { motion } from 'framer-motion'
import clsx from 'clsx'

export function ProgressBar({ value, max = 100, color = 'brand', label, showPercent = false, size = 'md', animated = true }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))

  const colors = {
    brand:  'bg-gradient-to-r from-brand-500 to-brand-400',
    purple: 'bg-gradient-to-r from-violet-500 to-purple-400',
    teal:   'bg-gradient-to-r from-teal-500 to-cyan-400',
    green:  'bg-gradient-to-r from-emerald-500 to-green-400',
    orange: 'bg-gradient-to-r from-orange-500 to-amber-400',
    pink:   'bg-gradient-to-r from-pink-500 to-rose-400',
    gold:   'bg-gradient-to-r from-amber-400 to-yellow-300',
    rainbow: 'bg-gradient-to-r from-brand-500 via-purple-400 to-pink-400',
  }

  const sizes = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4',
    xl: 'h-6',
  }

  return (
    <div>
      {(label || showPercent) && (
        <div className="flex justify-between items-center mb-1">
          {label && <span className="text-sm font-medium text-slate-600">{label}</span>}
          {showPercent && <span className="text-sm font-bold text-slate-700">{Math.round(pct)}%</span>}
        </div>
      )}
      <div className={clsx('rounded-full bg-slate-100 overflow-hidden', sizes[size])}>
        <motion.div
          className={clsx('h-full rounded-full', colors[color])}
          initial={animated ? { width: 0 } : { width: `${pct}%` }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
        />
      </div>
    </div>
  )
}

export function XPBar({ current, level, levelProgress }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs font-semibold text-slate-500">
        <span>Level {level}</span>
        <span>{current} XP</span>
      </div>
      <ProgressBar value={levelProgress} color="rainbow" size="md" />
      <div className="text-right text-xs text-slate-400">→ Level {level + 1}</div>
    </div>
  )
}

export function StepProgress({ currentStep, totalSteps, labels }) {
  return (
    <div className="flex items-center gap-0">
      {Array.from({ length: totalSteps }).map((_, i) => {
        const done = i < currentStep
        const active = i === currentStep
        return (
          <div key={i} className="flex items-center flex-1 last:flex-none">
            <div className={clsx(
              'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 flex-shrink-0',
              done ? 'bg-brand-600 text-white' :
              active ? 'bg-white border-2 border-brand-600 text-brand-600 shadow-glow' :
              'bg-slate-100 text-slate-400 border-2 border-slate-200'
            )}>
              {done ? '✓' : i + 1}
            </div>
            {labels && labels[i] && (
              <span className={clsx(
                'hidden sm:block text-xs font-medium ml-1',
                active ? 'text-brand-600' : done ? 'text-emerald-600' : 'text-slate-400'
              )}>
                {labels[i]}
              </span>
            )}
            {i < totalSteps - 1 && (
              <div className={clsx(
                'flex-1 h-0.5 mx-2 transition-all duration-500',
                done ? 'bg-brand-400' : 'bg-slate-200'
              )} />
            )}
          </div>
        )
      })}
    </div>
  )
}
