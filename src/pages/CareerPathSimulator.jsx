import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DollarSign, TrendingUp, Clock, GraduationCap, Briefcase, Star, ChevronRight, Filter, CheckCircle } from 'lucide-react'
import { Layout, PageHeader } from '../components/layout/Layout'
import { MentorBot } from '../components/characters/MentorBot'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { ProgressBar } from '../components/ui/ProgressBar'
import { Modal } from '../components/ui/Modal'
import { CAREERS, CAREER_CATEGORIES } from '../data/careers'
import { useProgress } from '../hooks/useProgress'

function SalaryBar({ label, amount, max = 500000, color }) {
  const pct = (amount / max) * 100
  return (
    <div className="flex items-center gap-3">
      <div className="w-16 text-xs text-slate-500 text-right flex-shrink-0">{label}</div>
      <div className="flex-1 h-4 bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
      <div className="w-20 text-xs font-bold text-slate-700 flex-shrink-0">${amount.toLocaleString()}</div>
    </div>
  )
}

function StatMeter({ label, value, color }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-slate-600 font-medium">{label}</span>
        <span className="font-bold text-slate-700">{value}/100</span>
      </div>
      <ProgressBar value={value} color={color} size="sm" animated />
    </div>
  )
}

export default function CareerPathSimulator() {
  const [selectedCareer, setSelectedCareer] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')
  const [explored, setExplored] = useState([])
  const { addXP, earnBadge, completeModule, progress } = useProgress()

  const handleExplore = (career) => {
    setSelectedCareer(career)
    addXP(10)
    if (!explored.includes(career.id)) {
      const newExplored = [...explored, career.id]
      setExplored(newExplored)
      if (newExplored.length >= 3) earnBadge('career-explorer')
    }
  }

  const filtered = activeCategory === 'All'
    ? CAREERS
    : CAREERS.filter(c => c.category === activeCategory)

  return (
    <Layout mentor={<MentorBot page="career" />}>
      <PageHeader
        title="Career Path Simulator"
        subtitle="Explore over 10 careers — see real salaries, days in the life, education required, and what makes each path unique."
        emoji="🚀"
        gradient="from-violet-700 to-purple-500"
        badge="Module 4 of 6"
      />

      {/* Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Careers Explored', value: explored.length, total: CAREERS.length, emoji: '🔍' },
          { label: 'Highest Salary Seen', value: explored.length > 0 ? '$350k+' : '--', total: null, emoji: '💰' },
          { label: 'Categories Viewed', value: explored.length > 0 ? activeCategory : 'All', total: null, emoji: '📁' },
          { label: 'XP from Careers', value: `${explored.length * 10}`, total: null, emoji: '⚡' },
        ].map(stat => (
          <Card key={stat.label} className="text-center py-4">
            <div className="text-2xl mb-1">{stat.emoji}</div>
            <div className="font-display font-bold text-slate-800">{stat.value}{stat.total ? `/${stat.total}` : ''}</div>
            <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
          </Card>
        ))}
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {CAREER_CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border ${
              activeCategory === cat
                ? 'bg-violet-600 text-white border-violet-600'
                : 'border-slate-200 text-slate-600 hover:border-violet-300 hover:text-violet-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Career Cards Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8"
      >
        <AnimatePresence>
          {filtered.map(career => {
            const hasExplored = explored.includes(career.id)
            return (
              <motion.div
                key={career.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -5 }}
              >
                <Card
                  onClick={() => handleExplore(career)}
                  hover
                  className={`h-full flex flex-col ${hasExplored ? 'border-violet-200' : ''}`}
                >
                  <div className={`bg-gradient-to-br ${career.color} rounded-2xl p-4 mb-4`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-4xl mb-1">{career.emoji}</div>
                        <h3 className="font-display font-bold text-white text-lg leading-tight">{career.title}</h3>
                      </div>
                      {hasExplored && (
                        <div className="bg-white/20 rounded-full p-1.5">
                          <CheckCircle size={16} className="text-white" />
                        </div>
                      )}
                    </div>
                    <Badge variant="white" size="xs" className="mt-2">{career.category}</Badge>
                  </div>

                  <div className="flex-1">
                    <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-2">{career.description}</p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <DollarSign size={14} className="text-emerald-500" />
                        <span className="font-semibold text-emerald-700">${career.salary.mid.toLocaleString()}/yr avg</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <TrendingUp size={14} className="text-brand-500" />
                        <span className="text-slate-600">{career.jobGrowth}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <GraduationCap size={14} className="text-violet-500" />
                        <span className="text-slate-600">{career.education}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <span className="text-xs text-slate-400">🕐 {career.yearsOfSchool} yrs school</span>
                    <span className="text-sm font-semibold text-violet-600 flex items-center gap-1">
                      Explore <ChevronRight size={14} />
                    </span>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>

      {/* Complete Module */}
      <div className="text-center py-6 border-t border-slate-100">
        <Button variant="success" size="lg" onClick={() => { completeModule('careers'); addXP(75) }}>
          <CheckCircle size={18} /> Complete Module (+75 XP)
        </Button>
      </div>

      {/* Career Detail Modal */}
      <Modal isOpen={!!selectedCareer} onClose={() => setSelectedCareer(null)} size="xl" title={selectedCareer ? `${selectedCareer.emoji} ${selectedCareer.title}` : ''}>
        {selectedCareer && (
          <div className="p-6 space-y-6">
            {/* Header */}
            <div className={`bg-gradient-to-br ${selectedCareer.color} rounded-2xl p-5 text-white`}>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-xs text-white/70 mb-1">Entry Salary</div>
                  <div className="font-bold">${selectedCareer.salary.entry.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-xs text-white/70 mb-1">Mid-Career</div>
                  <div className="text-xl font-display font-black">${selectedCareer.salary.mid.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-xs text-white/70 mb-1">Experienced</div>
                  <div className="font-bold">${selectedCareer.salary.senior.toLocaleString()}</div>
                </div>
              </div>
            </div>

            {/* Salary Bars */}
            <div>
              <h3 className="font-bold text-slate-800 mb-3">💰 Salary Breakdown</h3>
              <div className="space-y-2">
                <SalaryBar label="Entry" amount={selectedCareer.salary.entry} color="bg-blue-400" />
                <SalaryBar label="Mid" amount={selectedCareer.salary.mid} color="bg-violet-500" />
                <SalaryBar label="Senior" amount={selectedCareer.salary.senior} color="bg-amber-500" />
              </div>
            </div>

            {/* Day in the Life */}
            <div>
              <h3 className="font-bold text-slate-800 mb-3">🕐 A Day in the Life</h3>
              <div className="space-y-2">
                {selectedCareer.dayInLife.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                    <div className="w-2 h-2 bg-violet-400 rounded-full flex-shrink-0 mt-2" />
                    <div className="text-sm text-slate-700">{item}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div>
              <h3 className="font-bold text-slate-800 mb-3">📊 Career Ratings</h3>
              <div className="space-y-3">
                <StatMeter label="Work-Life Balance" value={selectedCareer.workLifeBalance} color="green" />
                <StatMeter label="Job Fulfillment" value={selectedCareer.fulfillment} color="brand" />
                <StatMeter label="Challenge Level" value={selectedCareer.challenge} color="purple" />
              </div>
            </div>

            {/* Education & Skills */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                  <GraduationCap size={16} /> Education Needed
                </h3>
                <div className="p-3 bg-blue-50 rounded-2xl text-sm text-blue-800 font-medium">
                  {selectedCareer.education}
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {selectedCareer.relatedMajors.map(m => (
                    <Badge key={m} variant="blue" size="xs">{m}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                  <Star size={16} /> Key Skills
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCareer.skills.map(s => (
                    <Badge key={s} variant="purple" size="xs">{s}</Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Job Growth */}
            <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
              <TrendingUp className="text-emerald-500" size={24} />
              <div>
                <div className="font-bold text-emerald-800">Job Growth: {selectedCareer.jobGrowth}</div>
                <div className="text-sm text-emerald-600">vs 5% average for all careers</div>
              </div>
            </div>

            {/* Tip */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
              <div className="flex items-start gap-2">
                <span className="text-2xl">💡</span>
                <p className="text-amber-800 text-sm">{selectedCareer.tip}</p>
              </div>
            </div>

            <Button variant="primary" className="w-full" onClick={() => setSelectedCareer(null)}>
              Explore Another Career
            </Button>
          </div>
        )}
      </Modal>
    </Layout>
  )
}
