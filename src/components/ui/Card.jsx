import { motion } from 'framer-motion'
import clsx from 'clsx'

export function Card({ children, className, onClick, hover = false, glow = false, glass = false, padding = 'p-6' }) {
  const base = 'rounded-3xl border border-slate-100 shadow-card'
  const bg = glass ? 'bg-white/70 backdrop-blur-md border-white/40' : 'bg-white'
  const hoverStyles = hover || onClick ? 'card-hover cursor-pointer' : ''
  const glowStyle = glow ? 'shadow-glow border-brand-200' : ''

  if (onClick || hover) {
    return (
      <motion.div
        className={clsx(base, bg, hoverStyles, glowStyle, padding, className)}
        onClick={onClick}
        whileHover={{ y: -4, boxShadow: '0 8px 40px rgba(0,0,0,0.15)' }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div className={clsx(base, bg, glowStyle, padding, className)}>
      {children}
    </div>
  )
}

export function GradientCard({ children, gradient, className, padding = 'p-6' }) {
  return (
    <div className={clsx('rounded-3xl text-white overflow-hidden relative', `bg-gradient-to-br ${gradient}`, padding, className)}>
      <div className="absolute inset-0 opacity-10 bg-white" style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}

export function StatsCard({ label, value, emoji, color = 'brand', trend }) {
  const colors = {
    brand: 'bg-brand-50 text-brand-700',
    teal: 'bg-teal-50 text-teal-700',
    purple: 'bg-violet-50 text-violet-700',
    orange: 'bg-orange-50 text-orange-700',
    green: 'bg-emerald-50 text-emerald-700',
  }

  return (
    <Card className={clsx('text-center', colors[color])}>
      <div className="text-3xl mb-1">{emoji}</div>
      <div className="text-2xl font-bold font-display">{value}</div>
      <div className="text-sm font-medium mt-1 opacity-80">{label}</div>
      {trend && <div className="text-xs mt-1 font-semibold">{trend}</div>}
    </Card>
  )
}
