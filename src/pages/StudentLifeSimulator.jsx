import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, RotateCcw, CheckCircle, Heart, BookOpen, Users, DollarSign } from 'lucide-react'
import { Layout, PageHeader } from '../components/layout/Layout'
import { MentorBot } from '../components/characters/MentorBot'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { ProgressBar } from '../components/ui/ProgressBar'
import { SuccessModal } from '../components/ui/Modal'
import { STUDENT_LIFE_SCENARIOS, STATS_LABELS } from '../data/studentLifeScenarios'
import { useProgress } from '../hooks/useProgress'

const INITIAL_STATS = { mood: 60, gpa: 60, social: 50, money: 70 }

export default function StudentLifeSimulator() {
  const [currentScenario, setCurrentScenario] = useState(0)
  const [phase, setPhase] = useState('scenario') // 'scenario' | 'consequence'
  const [chosenChoice, setChosenChoice] = useState(null)
  const [stats, setStats] = useState(INITIAL_STATS)
  const [allDone, setAllDone] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [history, setHistory] = useState([])
  const { addXP, earnBadge, completeModule } = useProgress()

  const scenario = STUDENT_LIFE_SCENARIOS[currentScenario]

  const handleChoice = (choice) => {
    setChosenChoice(choice)
    setPhase('consequence')
    addXP(15)

    setStats(prev => ({
      mood: Math.max(0, Math.min(100, prev.mood + choice.consequence.mood)),
      gpa: Math.max(0, Math.min(100, prev.gpa + choice.consequence.gpa)),
      social: Math.max(0, Math.min(100, prev.social + choice.consequence.social)),
      money: Math.max(0, Math.min(100, prev.money + choice.consequence.money)),
    }))

    setHistory(prev => [...prev, { scenario: scenario.title, choice: choice.text, lesson: choice.consequence.lesson }])
  }

  const handleNext = () => {
    if (currentScenario < STUDENT_LIFE_SCENARIOS.length - 1) {
      setCurrentScenario(prev => prev + 1)
      setPhase('scenario')
      setChosenChoice(null)
    } else {
      setAllDone(true)
      setShowSuccess(true)
      completeModule('student-life')
      earnBadge('life-simulator')
      addXP(75)
    }
  }

  const handleReset = () => {
    setCurrentScenario(0)
    setPhase('scenario')
    setChosenChoice(null)
    setStats(INITIAL_STATS)
    setAllDone(false)
    setHistory([])
  }

  const getStatColor = (key) => STATS_LABELS[key].color
  const getStatLabel = (key) => STATS_LABELS[key]

  return (
    <Layout mentor={<MentorBot page="studentLife" />}>
      <PageHeader
        title="Student Life Simulator"
        subtitle="Real college choices. Real consequences. See what college life actually feels like — before you get there."
        emoji="🎓"
        gradient="from-pink-600 to-rose-400"
        badge="Module 5 of 6"
      />

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Stats Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span>📊</span> Your College Stats
            </h3>
            <div className="space-y-4">
              {Object.entries(STATS_LABELS).map(([key, { label, emoji, color }]) => (
                <div key={key}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-sm font-medium text-slate-600 flex items-center gap-1">
                      {emoji} {label}
                    </span>
                    <span className="text-sm font-bold text-slate-800">{stats[key]}</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${color}`}
                      animate={{ width: `${stats[key]}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100">
              <div className="text-xs text-slate-500 text-center">
                Every choice affects your college stats!
              </div>
            </div>
          </Card>

          {/* Progress */}
          <Card>
            <h3 className="font-bold text-slate-800 mb-3">Scenarios</h3>
            <div className="space-y-2">
              {STUDENT_LIFE_SCENARIOS.map((s, i) => (
                <div
                  key={s.id}
                  className={`flex items-center gap-2 text-sm p-2 rounded-xl ${
                    i === currentScenario ? 'bg-pink-50 text-pink-700 font-semibold' :
                    i < currentScenario ? 'text-emerald-600' : 'text-slate-400'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${
                    i < currentScenario ? 'bg-emerald-500 text-white' :
                    i === currentScenario ? 'bg-pink-500 text-white' :
                    'bg-slate-100'
                  }`}>
                    {i < currentScenario ? '✓' : s.emoji}
                  </div>
                  <span className="truncate">{s.title}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* History */}
          {history.length > 0 && (
            <Card>
              <h3 className="font-bold text-slate-800 mb-3">Lessons Learned</h3>
              <div className="space-y-2">
                {history.slice(-3).map((h, i) => (
                  <div key={i} className="text-xs text-slate-600 p-2 bg-slate-50 rounded-xl">
                    <div className="font-semibold text-slate-700 mb-0.5">{h.scenario}</div>
                    <div className="italic text-slate-500">"{h.lesson.slice(0, 80)}..."</div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        {/* Main Scenario */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {phase === 'scenario' && (
              <motion.div
                key={`scenario-${currentScenario}`}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35 }}
              >
                <Card>
                  <div className="flex items-center gap-3 mb-2">
                    <Badge variant="pink" emoji="🎓">
                      Scenario {currentScenario + 1} of {STUDENT_LIFE_SCENARIOS.length}
                    </Badge>
                    <div className="text-slate-400 text-sm">{scenario.title}</div>
                  </div>

                  <div className="bg-gradient-to-r from-pink-500 to-rose-400 rounded-2xl p-6 text-white mb-6">
                    <div className="text-4xl mb-3">{scenario.emoji}</div>
                    <h2 className="text-2xl font-display font-bold mb-2">{scenario.title}</h2>
                    <p className="text-pink-100 leading-relaxed">{scenario.description}</p>
                  </div>

                  <h3 className="font-bold text-slate-800 mb-3">What do you do?</h3>
                  <div className="space-y-3">
                    {scenario.choices.map((choice) => (
                      <motion.button
                        key={choice.id}
                        onClick={() => handleChoice(choice)}
                        className="w-full text-left p-5 rounded-2xl border-2 border-slate-200 hover:border-pink-300 hover:bg-pink-50 transition-all group"
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-start gap-3">
                          <div className="text-2xl flex-shrink-0">{choice.emoji}</div>
                          <div className="flex-1">
                            <div className="font-semibold text-slate-800 group-hover:text-pink-700 transition-colors">
                              {choice.text}
                            </div>
                          </div>
                          <ChevronRight size={18} className="text-slate-400 group-hover:text-pink-500 flex-shrink-0 mt-0.5 transition-colors" />
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </Card>
              </motion.div>
            )}

            {phase === 'consequence' && chosenChoice && (
              <motion.div
                key={`consequence-${currentScenario}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <Card>
                  <div className="mb-4">
                    <Badge variant="pink">You chose:</Badge>
                    <div className="flex items-center gap-2 mt-2 font-semibold text-slate-800">
                      <span>{chosenChoice.emoji}</span>
                      <span>{chosenChoice.text}</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-slate-700 to-slate-600 rounded-2xl p-5 text-white mb-5">
                    <div className="text-2xl mb-2">📺</div>
                    <h3 className="font-bold text-lg mb-2">What Happened Next...</h3>
                    <p className="text-slate-200 leading-relaxed">{chosenChoice.consequence.message}</p>
                  </div>

                  {/* Stat Changes */}
                  <div className="mb-5">
                    <h3 className="font-bold text-slate-800 mb-3">Stat Changes</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {Object.entries(chosenChoice.consequence).filter(([k]) => ['mood', 'gpa', 'social', 'money'].includes(k)).map(([key, val]) => {
                        if (val === 0) return null
                        const stat = STATS_LABELS[key]
                        return (
                          <div key={key} className={`flex items-center gap-2 p-3 rounded-xl ${val > 0 ? 'bg-emerald-50 border border-emerald-200' : 'bg-red-50 border border-red-200'}`}>
                            <span className="text-xl">{stat.emoji}</span>
                            <div>
                              <div className="text-xs font-medium text-slate-600">{stat.label}</div>
                              <div className={`text-sm font-bold ${val > 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                                {val > 0 ? `+${val}` : val}
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Lesson */}
                  <div className="bg-brand-50 border border-brand-200 rounded-2xl p-4 mb-5">
                    <div className="flex items-start gap-2">
                      <div className="text-2xl">💡</div>
                      <div>
                        <div className="font-bold text-brand-800 mb-1 text-sm">The Takeaway</div>
                        <p className="text-brand-700 text-sm">{chosenChoice.consequence.lesson}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      variant={currentScenario < STUDENT_LIFE_SCENARIOS.length - 1 ? 'primary' : 'success'}
                      size="lg"
                      className="flex-1"
                      onClick={handleNext}
                    >
                      {currentScenario < STUDENT_LIFE_SCENARIOS.length - 1 ? (
                        <>Next Scenario <ChevronRight size={18} /></>
                      ) : (
                        <><CheckCircle size={18} /> Complete! +75 XP</>
                      )}
                    </Button>
                    <Button variant="ghost" onClick={handleReset}>
                      <RotateCcw size={16} />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <SuccessModal
        isOpen={showSuccess}
        onClose={() => setShowSuccess(false)}
        title="Student Life Complete! 🎓"
        message="You've experienced 6 real college scenarios. The lessons you learned here can genuinely change how your college experience goes. You're now better prepared than most incoming freshmen!"
        emoji="🌟"
        xpEarned={75}
      />
    </Layout>
  )
}
