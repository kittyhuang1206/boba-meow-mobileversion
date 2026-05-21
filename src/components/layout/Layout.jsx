import { Navbar } from './Navbar'
import { Footer } from './Footer'

export function Layout({ children, mentor, fullWidth = false }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16">
        {fullWidth ? children : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
            {children}
          </div>
        )}
      </main>
      <Footer />
      {mentor}
    </div>
  )
}

export function PageHeader({ title, subtitle, emoji, badge, gradient = 'from-brand-600 to-accent-purple' }) {
  return (
    <div className={`bg-gradient-to-r ${gradient} rounded-3xl p-8 md:p-12 mb-8 text-white relative overflow-hidden`}>
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'radial-gradient(circle at 20% 80%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)',
        backgroundSize: '30px 30px'
      }} />
      <div className="relative z-10">
        {badge && (
          <span className="inline-block bg-white/20 text-white text-sm font-semibold px-3 py-1 rounded-full mb-4 border border-white/30">
            {badge}
          </span>
        )}
        <div className="flex items-start gap-4">
          {emoji && <div className="text-5xl md:text-6xl flex-shrink-0">{emoji}</div>}
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-2 text-balance">{title}</h1>
            {subtitle && <p className="text-blue-100 text-lg leading-relaxed max-w-2xl">{subtitle}</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
