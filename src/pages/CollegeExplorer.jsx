import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bookmark, BookmarkCheck, X, ChevronRight, DollarSign, Clock, Star, MapPin, CheckCircle, XCircle } from 'lucide-react'
import { Layout, PageHeader } from '../components/layout/Layout'
import { MentorBot } from '../components/characters/MentorBot'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { Modal } from '../components/ui/Modal'
import { COLLEGE_TYPES } from '../data/colleges'
import { useProgress } from '../hooks/useProgress'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

export default function CollegeExplorer() {
  const [selected, setSelected] = useState(null)
  const [comparing, setComparing] = useState([])
  const [showCompare, setShowCompare] = useState(false)
  const { progress, bookmarkCollege, addXP, earnBadge, completeModule } = useProgress()

  const handleSelect = (college) => {
    setSelected(college)
    addXP(10)
  }

  const handleBookmark = (e, id) => {
    e.stopPropagation()
    bookmarkCollege(id)
    addXP(5)
    if (progress.collegesBookmarked.length >= 2) earnBadge('dream-builder')
  }

  const toggleCompare = (e, college) => {
    e.stopPropagation()
    setComparing(prev => {
      if (prev.find(c => c.id === college.id)) return prev.filter(c => c.id !== college.id)
      if (prev.length >= 2) return [prev[1], college]
      return [...prev, college]
    })
  }

  const handleCompleteExplorer = () => {
    completeModule('explore')
    earnBadge('college-curious')
    addXP(50)
  }

  const isBookmarked = (id) => progress.collegesBookmarked.includes(id)

  return (
    <Layout mentor={<MentorBot page="explore" />}>
      <PageHeader
        title="College Explorer"
        subtitle="Every college type is a valid path. Explore all 6, compare your options, and find what fits YOU — not what others expect."
        emoji="🏛️"
        gradient="from-blue-700 to-cyan-500"
        badge="Module 1 of 6"
      />

      {/* Explorer Grid */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
      >
        {COLLEGE_TYPES.map((college) => {
          const saved = isBookmarked(college.id)
          const inCompare = comparing.find(c => c.id === college.id)
          return (
            <motion.div key={college.id} variants={itemVariants}>
              <motion.div
                className={`rounded-3xl border-2 overflow-hidden cursor-pointer transition-all duration-300 bg-white ${
                  inCompare ? 'border-brand-400 shadow-glow' : 'border-slate-100 hover:border-brand-200 shadow-card hover:shadow-card-hover'
                }`}
                whileHover={{ y: -4 }}
                onClick={() => handleSelect(college)}
              >
                <div className={`bg-gradient-to-br ${college.color} p-5 text-white`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-4xl mb-2">{college.emoji}</div>
                      <h3 className="font-display font-bold text-xl leading-tight">{college.name}</h3>
                      <p className="text-white/80 text-sm mt-1">{college.tagline}</p>
                    </div>
                    <button
                      onClick={(e) => handleBookmark(e, college.id)}
                      className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors flex-shrink-0"
                    >
                      {saved ? <BookmarkCheck size={18} className="fill-white" /> : <Bookmark size={18} />}
                    </button>
                  </div>
                </div>

                <div className="p-5">
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className={`${college.bgColor} rounded-2xl p-3 text-center`}>
                      <DollarSign size={14} className={`${college.textColor} mx-auto mb-0.5`} />
                      <div className={`text-xs font-bold ${college.textColor}`}>{college.cost}</div>
                      <div className="text-xs text-slate-500">per year</div>
                    </div>
                    <div className={`${college.bgColor} rounded-2xl p-3 text-center`}>
                      <Clock size={14} className={`${college.textColor} mx-auto mb-0.5`} />
                      <div className={`text-xs font-bold ${college.textColor}`}>{college.duration}</div>
                      <div className="text-xs text-slate-500">program</div>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-2">{college.description}</p>

                  <div className="flex items-center justify-between">
                    <button
                      onClick={(e) => toggleCompare(e, college)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
                        inCompare
                          ? 'bg-brand-100 text-brand-700 border-brand-300'
                          : 'border-slate-200 text-slate-600 hover:border-brand-200 hover:text-brand-600'
                      }`}
                    >
                      {inCompare ? '✓ Comparing' : '+ Compare'}
                    </button>
                    <span className={`text-sm font-semibold ${college.textColor} flex items-center gap-1`}>
                      Learn more <ChevronRight size={14} />
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Compare Bar */}
      <AnimatePresence>
        {comparing.length > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-20 bg-white rounded-full shadow-2xl border border-slate-200 px-6 py-3 flex items-center gap-4"
          >
            <div className="flex items-center gap-2">
              {comparing.map(c => (
                <Badge key={c.id} variant="blue" emoji={c.emoji}>{c.name}</Badge>
              ))}
            </div>
            {comparing.length === 2 && (
              <Button variant="primary" size="sm" onClick={() => setShowCompare(true)}>
                Compare Now
              </Button>
            )}
            <button onClick={() => setComparing([])} className="text-slate-400 hover:text-slate-600">
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Complete Module */}
      <div className="text-center py-8">
        <p className="text-slate-600 mb-4">Explored all the college types? Mark this module complete!</p>
        <Button variant="success" size="lg" onClick={handleCompleteExplorer}>
          <CheckCircle size={18} />
          Mark Complete (+50 XP)
        </Button>
      </div>

      {/* Detail Modal */}
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} size="lg" title={selected ? `${selected.emoji} ${selected.name}` : ''}>
        {selected && (
          <div className="p-6 space-y-6">
            <div className={`bg-gradient-to-br ${selected.color} rounded-2xl p-5 text-white`}>
              <div className="flex flex-wrap gap-4">
                <div className="text-center">
                  <div className="text-lg font-bold">{selected.cost}</div>
                  <div className="text-white/70 text-xs">Cost/year</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold">{selected.duration}</div>
                  <div className="text-white/70 text-xs">Duration</div>
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold">{selected.financialAid}</div>
                  <div className="text-white/70 text-xs">Financial Aid</div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-slate-800 mb-2">About {selected.name}</h3>
              <p className="text-slate-600 leading-relaxed">{selected.description}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                  <CheckCircle size={16} className="text-emerald-500" /> Pros
                </h3>
                <ul className="space-y-2">
                  {selected.pros.map(p => (
                    <li key={p} className="flex items-start gap-2 text-sm text-slate-700">
                      <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                      </div>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                  <XCircle size={16} className="text-red-400" /> Things to Consider
                </h3>
                <ul className="space-y-2">
                  {selected.cons.map(c => (
                    <li key={c} className="flex items-start gap-2 text-sm text-slate-700">
                      <div className="w-5 h-5 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 bg-orange-400 rounded-full" />
                      </div>
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-slate-800 mb-2">Career Paths</h3>
              <div className="flex flex-wrap gap-2">
                {selected.careerPaths.map(c => (
                  <Badge key={c} variant="blue">{c}</Badge>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold text-slate-800 mb-2">Example Schools</h3>
              <div className="flex flex-wrap gap-2">
                {selected.examples.map(e => (
                  <span key={e} className="bg-slate-100 text-slate-700 text-sm px-3 py-1 rounded-full flex items-center gap-1">
                    <MapPin size={12} /> {e}
                  </span>
                ))}
              </div>
            </div>

            <div className={`${selected.bgColor} rounded-2xl p-4 border ${selected.borderColor}`}>
              <div className="font-bold text-slate-800 mb-1">Ideal for students who...</div>
              <p className={`text-sm ${selected.textColor}`}>{selected.idealFor}</p>
            </div>

            <div className="flex gap-3">
              <Button variant="primary" className="flex-1" onClick={() => { bookmarkCollege(selected.id); addXP(5) }}>
                {isBookmarked(selected.id) ? <><BookmarkCheck size={16} /> Saved!</> : <><Bookmark size={16} /> Save This</>}
              </Button>
              <Button variant="secondary" onClick={() => setSelected(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Compare Modal */}
      <Modal isOpen={showCompare} onClose={() => setShowCompare(false)} size="xl" title="Side-by-Side Comparison">
        {comparing.length === 2 && (
          <div className="p-6">
            <div className="grid grid-cols-2 gap-6">
              {comparing.map(c => (
                <div key={c.id}>
                  <div className={`bg-gradient-to-br ${c.color} rounded-2xl p-4 text-white mb-4 text-center`}>
                    <div className="text-3xl mb-1">{c.emoji}</div>
                    <div className="font-bold text-lg">{c.name}</div>
                  </div>
                  <div className="space-y-3">
                    {[
                      ['💰 Cost', c.cost],
                      ['⏱️ Duration', c.duration],
                      ['📚 Financial Aid', c.financialAid],
                    ].map(([label, val]) => (
                      <div key={label} className="text-sm">
                        <div className="font-semibold text-slate-700">{label}</div>
                        <div className="text-slate-600">{val}</div>
                      </div>
                    ))}
                    <div>
                      <div className="font-semibold text-slate-700 text-sm mb-1">✅ Top Pros</div>
                      <ul className="space-y-1">
                        {c.pros.slice(0, 3).map(p => <li key={p} className="text-xs text-slate-600">• {p}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-brand-50 rounded-2xl border border-brand-100">
              <p className="text-brand-700 text-sm font-medium text-center">
                💡 Remember: There's no "wrong" choice. The best college is the one that fits your goals, budget, and personality.
              </p>
            </div>
          </div>
        )}
      </Modal>
    </Layout>
  )
}
