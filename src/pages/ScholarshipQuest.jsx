import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, Star, CheckCircle, BookOpen, Target, Lightbulb, ExternalLink } from 'lucide-react'
import { Layout, PageHeader } from '../components/layout/Layout'
import { MentorBot } from '../components/characters/MentorBot'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { Modal } from '../components/ui/Modal'
import { ProgressBar } from '../components/ui/ProgressBar'
import { SCHOLARSHIPS, SCHOLARSHIP_CATEGORIES, ESSAY_TIPS, PROFILE_QUESTIONS } from '../data/scholarships'
import { useProgress } from '../hooks/useProgress'

const DIFFICULTY_COLORS = {
  'Very Competitive': 'red',
  'Highly Competitive': 'red',
  'Competitive': 'orange',
  'Moderate': 'green',
  'Lower Competition': 'teal',
}

function getMatchScore(scholarship, profile) {
  if (!profile.grade && !profile.gpa) return Math.floor(Math.random() * 30) + 50
  let score = 40
  if (profile.income && ['Under $30k', '$30k–$60k'].includes(profile.income) && scholarship.categories.includes('need')) score += 20
  if (profile.grade && ['11th', '12th'].includes(profile.grade)) score += 10
  if (profile.gpa && ['3.5–3.9', '4.0+'].includes(profile.gpa) && scholarship.categories.includes('merit')) score += 15
  if (profile.interests?.includes('STEM') && scholarship.categories.includes('stem')) score += 20
  if (profile.identity?.includes('First-generation') && scholarship.categories.includes('firstgen')) score += 20
  if (profile.identity?.includes('African American') && scholarship.categories.includes('identity')) score += 15
  return Math.min(98, score + Math.floor(Math.random() * 10))
}

export default function ScholarshipQuest() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [showProfile, setShowProfile] = useState(false)
  const [showEssayTips, setShowEssayTips] = useState(false)
  const [profile, setProfile] = useState({})
  const [profileBuilt, setProfileBuilt] = useState(false)
  const { addXP, earnBadge, completeModule } = useProgress()

  const handleProfileSubmit = () => {
    setProfileBuilt(true)
    setShowProfile(false)
    addXP(30)
    earnBadge('scholar-seeker')
  }

  const filtered = SCHOLARSHIPS.filter(s => {
    const matchCat = activeCategory === 'all' || s.categories.includes(activeCategory)
    const matchSearch = !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.org.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const handleSelectScholarship = (s) => {
    setSelected(s)
    addXP(10)
  }

  return (
    <Layout mentor={<MentorBot page="scholarship" />}>
      <PageHeader
        title="Scholarship Quest"
        subtitle="Thousands of scholarships go UNCLAIMED every year. Find yours. Apply to 10+. Change your financial future."
        emoji="🏆"
        gradient="from-amber-600 to-orange-400"
        badge="Module 3 of 6"
      />

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <motion.div whileHover={{ y: -3 }}>
          <Card onClick={() => setShowProfile(true)} hover className="text-center py-5 cursor-pointer">
            <div className="text-3xl mb-2">👤</div>
            <div className="font-bold text-slate-800 mb-1">Build Your Profile</div>
            <div className="text-sm text-slate-500">Get personalized matches</div>
            {profileBuilt && <Badge variant="green" className="mt-2" emoji="✓">Profile Ready!</Badge>}
          </Card>
        </motion.div>
        <motion.div whileHover={{ y: -3 }}>
          <Card onClick={() => setShowEssayTips(true)} hover className="text-center py-5 cursor-pointer">
            <div className="text-3xl mb-2">✍️</div>
            <div className="font-bold text-slate-800 mb-1">Essay Masterclass</div>
            <div className="text-sm text-slate-500">6 tips to win scholarships</div>
          </Card>
        </motion.div>
        <motion.div whileHover={{ y: -3 }}>
          <Card className="text-center py-5 bg-amber-50 border-amber-200">
            <div className="text-3xl mb-2">📅</div>
            <div className="font-bold text-amber-800 mb-1">Track Deadlines</div>
            <div className="text-sm text-amber-600">Most deadlines: Sept–March</div>
            <div className="text-xs text-amber-500 mt-1">Apply early. Apply often.</div>
          </Card>
        </motion.div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            className="input-field pl-11"
            placeholder="Search scholarships..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border ${
            activeCategory === 'all'
              ? 'bg-brand-600 text-white border-brand-600'
              : 'border-slate-200 text-slate-600 hover:border-brand-300 hover:text-brand-600'
          }`}
        >
          All Scholarships
        </button>
        {SCHOLARSHIP_CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border flex items-center gap-1.5 ${
              activeCategory === cat.id
                ? `bg-brand-600 text-white border-brand-600`
                : 'border-slate-200 text-slate-600 hover:border-brand-300 hover:text-brand-600'
            }`}
          >
            {cat.emoji} {cat.label}
          </button>
        ))}
      </div>

      {/* Scholarship Cards */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8"
      >
        <AnimatePresence>
          {filtered.map((scholarship) => {
            const matchScore = getMatchScore(scholarship, profile)
            const diffColor = DIFFICULTY_COLORS[scholarship.difficulty] || 'slate'
            return (
              <motion.div
                key={scholarship.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -4 }}
              >
                <Card onClick={() => handleSelectScholarship(scholarship)} hover className="h-full flex flex-col">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{scholarship.emoji}</div>
                      <div>
                        <h3 className="font-bold text-slate-800 leading-tight">{scholarship.name}</h3>
                        <div className="text-xs text-slate-500">{scholarship.org}</div>
                      </div>
                    </div>
                    {profileBuilt && (
                      <div className="text-right flex-shrink-0">
                        <div className="text-lg font-bold text-emerald-600">{matchScore}%</div>
                        <div className="text-xs text-slate-400">match</div>
                      </div>
                    )}
                  </div>

                  {profileBuilt && (
                    <ProgressBar value={matchScore} color={matchScore > 70 ? 'green' : matchScore > 50 ? 'brand' : 'orange'} size="sm" animated={false} />
                  )}

                  <div className="flex flex-wrap gap-1.5 my-3">
                    {scholarship.categories.slice(0, 3).map(cat => {
                      const catData = SCHOLARSHIP_CATEGORIES.find(c => c.id === cat)
                      return catData ? (
                        <span key={cat} className={`text-xs px-2 py-0.5 rounded-full font-medium ${catData.color}`}>
                          {catData.emoji} {catData.label}
                        </span>
                      ) : null
                    })}
                  </div>

                  <div className="text-2xl font-display font-black text-slate-800 mb-1">{scholarship.amount}</div>
                  <p className="text-sm text-slate-600 flex-1 leading-relaxed mb-3">{scholarship.description}</p>

                  <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      <Badge variant={diffColor} size="xs">{scholarship.difficulty}</Badge>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <span>📅</span>
                      <span>{scholarship.deadline}</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <div className="text-4xl mb-3">🔍</div>
          <p className="text-slate-600">No scholarships match your search. Try a different filter!</p>
        </div>
      )}

      {/* Complete Module */}
      <div className="text-center py-6 border-t border-slate-100">
        <Button variant="success" size="lg" onClick={() => { completeModule('scholarships'); earnBadge('scholar-seeker'); addXP(75) }}>
          <CheckCircle size={18} />
          Complete Module (+75 XP)
        </Button>
      </div>

      {/* Scholarship Detail Modal */}
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} size="lg" title={selected ? `${selected.emoji} ${selected.name}` : ''}>
        {selected && (
          <div className="p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-display font-black text-slate-800">{selected.amount}</div>
                <div className="text-slate-500">{selected.org}</div>
              </div>
              <Badge variant={DIFFICULTY_COLORS[selected.difficulty] || 'slate'}>{selected.difficulty}</Badge>
            </div>

            <p className="text-slate-700 leading-relaxed">{selected.description}</p>

            <div>
              <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                <CheckCircle size={16} className="text-emerald-500" /> Requirements
              </h3>
              <ul className="space-y-1">
                {selected.requirements.map(r => (
                  <li key={r} className="flex items-center gap-2 text-sm text-slate-700">
                    <div className="w-1.5 h-1.5 bg-brand-500 rounded-full flex-shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            {selected.gpa && (
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3">
                <span className="font-semibold text-blue-800 text-sm">📊 Minimum GPA: {selected.gpa}</span>
              </div>
            )}

            <div>
              <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                <Lightbulb size={16} className="text-amber-500" /> Expert Tips
              </h3>
              <ul className="space-y-2">
                {selected.tips.map(t => (
                  <li key={t} className="flex items-start gap-2 text-sm text-slate-700 bg-amber-50 p-2 rounded-xl">
                    <span className="text-amber-500 flex-shrink-0">💡</span> {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-1 text-sm text-slate-500">
              <span>📅 Deadline: <strong>{selected.deadline}</strong></span>
            </div>

            <div className="flex gap-3">
              <Button variant="primary" className="flex-1">
                <Target size={16} /> Add to My List
              </Button>
              <Button variant="secondary" onClick={() => setSelected(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Profile Builder Modal */}
      <Modal isOpen={showProfile} onClose={() => setShowProfile(false)} title="Build Your Scholarship Profile" size="lg">
        <div className="p-6 space-y-6">
          <p className="text-slate-600">Answer a few questions to get personalized scholarship matches. Your info stays private.</p>
          {PROFILE_QUESTIONS.map(q => (
            <div key={q.id}>
              <label className="block font-semibold text-slate-800 mb-2 text-sm">{q.label}</label>
              {q.multi ? (
                <div className="flex flex-wrap gap-2">
                  {q.options.map(opt => (
                    <button
                      key={opt}
                      onClick={() => {
                        const cur = profile[q.id] || []
                        setProfile(prev => ({
                          ...prev,
                          [q.id]: cur.includes(opt) ? cur.filter(x => x !== opt) : [...cur, opt]
                        }))
                      }}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${
                        (profile[q.id] || []).includes(opt)
                          ? 'bg-brand-600 text-white border-brand-600'
                          : 'border-slate-200 text-slate-600 hover:border-brand-300'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              ) : (
                <select
                  className="select-field"
                  value={profile[q.id] || ''}
                  onChange={e => setProfile(prev => ({ ...prev, [q.id]: e.target.value }))}
                >
                  <option value="">Select...</option>
                  {q.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              )}
            </div>
          ))}
          <Button variant="gradient" size="lg" className="w-full" onClick={handleProfileSubmit}>
            <Star size={18} /> See My Matches (+30 XP)
          </Button>
        </div>
      </Modal>

      {/* Essay Tips Modal */}
      <Modal isOpen={showEssayTips} onClose={() => setShowEssayTips(false)} title="✍️ Scholarship Essay Masterclass">
        <div className="p-6 space-y-4">
          {ESSAY_TIPS.map((tip, i) => (
            <motion.div
              key={tip.tip}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl"
            >
              <div className="text-2xl flex-shrink-0">{tip.emoji}</div>
              <div>
                <div className="font-bold text-slate-800 mb-1">{tip.tip}</div>
                <div className="text-sm text-slate-600">{tip.detail}</div>
              </div>
            </motion.div>
          ))}
          <div className="bg-brand-50 border border-brand-200 rounded-2xl p-4 text-center">
            <p className="text-brand-700 text-sm font-medium">
              🎯 Remember: Scholarship committees read thousands of essays. Be real. Be specific. Be YOU.
            </p>
          </div>
        </div>
      </Modal>
    </Layout>
  )
}
