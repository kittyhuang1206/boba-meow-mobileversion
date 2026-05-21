import { motion } from 'framer-motion'
import clsx from 'clsx'

export function Button({ children, variant = 'primary', size = 'md', onClick, disabled, className, type = 'button', ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-2xl transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed select-none'

  const variants = {
    primary: 'bg-brand-600 hover:bg-brand-700 text-white shadow-glow hover:shadow-glow',
    secondary: 'bg-white hover:bg-brand-50 text-brand-600 border-2 border-brand-200 hover:border-brand-300',
    ghost: 'text-slate-600 hover:text-brand-600 hover:bg-brand-50',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
    success: 'bg-emerald-500 hover:bg-emerald-600 text-white',
    gradient: 'bg-gradient-to-r from-brand-600 to-accent-purple text-white hover:opacity-90',
    gold: 'bg-gradient-to-r from-accent-gold to-accent-orange text-white hover:opacity-90',
    outline: 'border-2 border-slate-200 hover:border-brand-300 text-slate-700 hover:text-brand-600 hover:bg-brand-50',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-xl',
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: disabled ? 1 : 0.96 }}
      className={clsx(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </motion.button>
  )
}
