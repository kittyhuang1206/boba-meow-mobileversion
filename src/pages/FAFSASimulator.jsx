import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, HelpCircle, CheckCircle, BookOpen, AlertCircle } from 'lucide-react'
import { Layout, PageHeader } from '../components/layout/Layout'
import { MentorBot } from '../components/characters/MentorBot'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { StepProgress } from '../components/ui/ProgressBar'
import { SuccessModal } from '../components/ui/Modal'
import { FAFSA_STEPS, FAFSA_TERMS } from '../data/fafsaSteps'
import { useProgress } from '../hooks/useProgress'

const STEP_LABELS = FAFSA_STEPS.map(s => s.title)

export default function FAFSASimulator() {
  const [currentStep, setCurrentStep] = useState(0)
  const [showGlossary, setShowGlossary] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [activeTerm, setActiveTerm] = useState(null)
  const { addXP, earnBadge, completeModule, progress } = useProgress()

  const step = FAFSA_STEPS[currentStep]
  const isLast = currentStep === FAFSA_STEPS.length - 1
  const isFirst = currentStep === 0

  const handleNext = () => {
    addXP(15)
    earnBadge('fafsa-starter')
    if (isLast) {
      completeModule('fafsa')
      earnBadge('fafsa-complete')
      addXP(50)
      setShowSuccess(true)
    } else {
      setCurrentStep(prev => prev + 1)
    }
  }

  const handlePrev = () => {
    if (!isFirst) setCurrentStep(prev => prev - 1)
  }

  return (
    <Layout mentor={<MentorBot page="fafsa" />}>
      <PageHeader
        title="FAFSA Simulator"
        subtitle="FAFSA = Free money for college. We'll walk you through every step in plain language. No jargon. No stress."
        emoji="📋"
        gradient="from-teal-700 to-emerald-500"
        badge="Module 2 of 6"
      />

      {/* Progress */}
      <Card className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-slate-800">Step {currentStep + 1} of {FAFSA_STEPS.length}</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setShowGlossary(!showGlossary)}
              className="flex items-center gap-1.5 text-sm text-brand-600 font-semibold hover:text-brand-700 bg-brand-50 px-3 py-1.5 rounded-xl transition-colors"
            >
              <BookOpen size={14} />
              Glossary
            </button>
          </div>
        </div>
        <StepProgress currentStep={currentStep} totalSteps={FAFSA_STEPS.length} labels={STEP_LABELS} />
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35 }}
            >
              <Card>
                {/* Step Header */}
                <div className={`bg-gradient-to-r ${step.color} rounded-2xl p-5 text-white mb-6`}>
                  <div className="text-4xl mb-2">{step.emoji}</div>
                  <h2 className="text-2xl font-display font-bold">{step.title}</h2>
                  {step.content.headline && (
                    <p className="text-white/80 mt-1">{step.content.headline}</p>
                  )}
                </div>

                <div className="text-slate-700 leading-relaxed mb-6">{step.content.explanation}</div>

                {/* Key Points */}
                {step.content.keyPoints && (
                  <div className="space-y-3 mb-6">
                    {step.content.keyPoints.map(point => (
                      <div key={point.label} className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl">
                        <div className="text-2xl flex-shrink-0">{point.icon}</div>
                        <div>
                          <div className="font-bold text-slate-800">{point.label}</div>
                          <div className="text-sm text-slate-600 mt-0.5">{point.detail}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Myth Buster */}
                {step.content.myth && (
                  <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6">
                    <div className="flex items-start gap-2 mb-2">
                      <AlertCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                      <div className="text-sm font-bold text-red-700">Common Myth:</div>
                    </div>
                    <div className="text-sm text-red-600 italic mb-2">{step.content.myth.text}</div>
                    <div className="text-sm font-semibold text-emerald-700">✅ TRUTH: {step.content.myth.truth}</div>
                  </div>
                )}

                {/* Checklist */}
                {step.content.checklist && (
                  <div className="space-y-2 mb-6">
                    <h3 className="font-bold text-slate-800 mb-3">Document Checklist</h3>
                    {step.content.checklist.map(item => (
                      <div key={item.item} className="flex items-start gap-3 p-3 border border-slate-200 rounded-xl hover:border-brand-200 hover:bg-brand-50 transition-colors">
                        <div className="w-5 h-5 rounded-full border-2 border-slate-300 flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <div className="text-sm font-medium text-slate-800">{item.item}</div>
                          {item.note && <div className="text-xs text-brand-600 mt-0.5">💡 {item.note}</div>}
                        </div>
                        <Badge variant="slate" size="xs">{item.who}</Badge>
                      </div>
                    ))}
                    {step.content.tip && (
                      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mt-4">
                        <p className="text-sm text-amber-800 font-medium">⚠️ {step.content.tip}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Form Fields Preview */}
                {step.content.fields && (
                  <div className="space-y-3 mb-6">
                    {step.content.fields.map(field => (
                      <div key={field.name} className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                        <div className="font-semibold text-slate-800 text-sm mb-1">{field.name}</div>
                        <div className="text-xs text-slate-500">{field.description}</div>
                      </div>
                    ))}
                    {step.content.encouragement && (
                      <div className="text-center text-sm font-medium text-brand-600 py-2">{step.content.encouragement}</div>
                    )}
                  </div>
                )}

                {/* Definitions */}
                {step.content.definitions && (
                  <div className="space-y-3 mb-6">
                    {step.content.definitions.map(def => (
                      <div key={def.term} className="p-4 rounded-2xl border border-slate-200">
                        <div className="font-bold text-slate-800 mb-1">{def.term}</div>
                        <div className="text-sm text-slate-600">{def.definition}</div>
                      </div>
                    ))}
                    {step.content.tip && (
                      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
                        <p className="text-sm text-blue-800">💡 {step.content.tip}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Aid Types */}
                {step.content.aidTypes && (
                  <div className="space-y-4 mb-6">
                    {step.content.aidTypes.map(aid => (
                      <div key={aid.name} className={`p-4 rounded-2xl border-2 ${aid.color}`}>
                        <div className="flex items-center gap-3 mb-2">
                          <div className="text-2xl">{aid.emoji}</div>
                          <div>
                            <div className="font-bold text-slate-800">{aid.name}</div>
                            <span className={`text-xs text-white px-2 py-0.5 rounded-full font-bold ${aid.tagColor}`}>
                              {aid.tag}
                            </span>
                          </div>
                        </div>
                        <p className="text-sm text-slate-700 mb-2">{aid.description}</p>
                        <ul className="space-y-1">
                          {aid.examples.map(ex => <li key={ex} className="text-xs text-slate-500">• {ex}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {/* Strategy / Steps */}
                {step.content.steps && (
                  <div className="space-y-2 mb-6">
                    {step.content.steps.map((s, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                        <div className="w-6 h-6 bg-brand-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</div>
                        <div className="text-sm text-slate-700">{s}</div>
                      </div>
                    ))}
                  </div>
                )}

                {step.content.strategy && (
                  <div className="space-y-3 mb-6">
                    <h3 className="font-bold text-slate-800">Smart Strategy</h3>
                    {step.content.strategy.map(s => (
                      <div key={s.tip} className="flex gap-3 p-3 bg-brand-50 rounded-xl">
                        <div className="font-bold text-brand-700 text-sm whitespace-nowrap">📌 {s.tip}</div>
                        <div className="text-sm text-slate-600">{s.detail}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Next Steps (final) */}
                {step.content.nextSteps && (
                  <div className="space-y-3 mb-6">
                    {step.content.nextSteps.map(ns => (
                      <div key={ns.step} className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl">
                        <div className="text-2xl">{ns.icon}</div>
                        <div>
                          <div className="font-bold text-slate-800 text-sm">{ns.step}</div>
                          <div className="text-xs text-slate-500 mt-0.5">{ns.detail}</div>
                        </div>
                      </div>
                    ))}
                    {step.content.celebrate && (
                      <div className="bg-gradient-to-r from-violet-500 to-pink-500 rounded-2xl p-5 text-white text-center">
                        <div className="text-3xl mb-2">🎉</div>
                        <p className="font-semibold text-sm">{step.content.celebrate}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Navigation */}
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
                  <Button variant="secondary" onClick={handlePrev} disabled={isFirst}>
                    <ChevronLeft size={18} /> Previous
                  </Button>
                  <span className="text-sm text-slate-500 font-medium">{currentStep + 1} / {FAFSA_STEPS.length}</span>
                  <Button variant={isLast ? 'success' : 'primary'} onClick={handleNext}>
                    {isLast ? (<><CheckCircle size={18} /> Complete! +50 XP</>) : (<>Next <ChevronRight size={18} /></>)}
                  </Button>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Glossary Toggle */}
          <AnimatePresence>
            {showGlossary && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <Card>
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <BookOpen size={16} className="text-brand-500" /> FAFSA Glossary
                  </h3>
                  <div className="space-y-3">
                    {FAFSA_TERMS.map(term => (
                      <div
                        key={term.term}
                        className={`p-3 rounded-xl cursor-pointer border transition-all ${
                          activeTerm === term.term
                            ? 'bg-brand-50 border-brand-200'
                            : 'border-transparent hover:bg-slate-50'
                        }`}
                        onClick={() => setActiveTerm(activeTerm === term.term ? null : term.term)}
                      >
                        <div className="font-semibold text-sm text-brand-700">{term.term}</div>
                        <AnimatePresence>
                          {activeTerm === term.term && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="text-xs text-slate-600 mt-1"
                            >
                              {term.definition}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Key Reminder */}
          <Card className="bg-amber-50 border-amber-200">
            <div className="text-2xl mb-2">⭐</div>
            <h3 className="font-bold text-amber-800 mb-2">Key Reminder</h3>
            <p className="text-sm text-amber-700 leading-relaxed">
              FAFSA opens <strong>October 1st</strong> each year. Filing early = more money. Don't wait!
            </p>
          </Card>

          <Card className="bg-green-50 border-green-200">
            <div className="text-2xl mb-2">📞</div>
            <h3 className="font-bold text-green-800 mb-2">Need Real Help?</h3>
            <ul className="text-xs text-green-700 space-y-1">
              <li>• studentaid.gov/help</li>
              <li>• 1-800-433-3243 (Federal Student Aid)</li>
              <li>• Your school counselor</li>
              <li>• Local FAFSA completion events</li>
            </ul>
          </Card>

          {/* Step Progress Mini */}
          <Card>
            <h3 className="font-bold text-slate-800 mb-3">Your Steps</h3>
            <div className="space-y-2">
              {FAFSA_STEPS.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => { setCurrentStep(i); addXP(5) }}
                  className={`w-full flex items-center gap-2 p-2 rounded-xl text-left text-sm transition-colors ${
                    i === currentStep ? 'bg-brand-50 text-brand-700 font-semibold' :
                    i < currentStep ? 'text-emerald-700' : 'text-slate-400'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${
                    i < currentStep ? 'bg-emerald-500 text-white' :
                    i === currentStep ? 'bg-brand-600 text-white' :
                    'bg-slate-100 text-slate-400'
                  }`}>
                    {i < currentStep ? '✓' : i + 1}
                  </div>
                  <span className="truncate">{s.title}</span>
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <SuccessModal
        isOpen={showSuccess}
        onClose={() => setShowSuccess(false)}
        title="FAFSA Champion! 🏆"
        message="You've completed the full FAFSA Simulator. You now know more about financial aid than most adults. Go unlock that free money!"
        emoji="🎉"
        xpEarned={100}
      />
    </Layout>
  )
}
