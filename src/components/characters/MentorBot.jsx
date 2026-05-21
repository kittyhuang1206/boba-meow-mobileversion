import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, ChevronRight, Sparkles } from 'lucide-react'

const MENTOR_MESSAGES = {
  home: [
    "Hey! I'm Sage, your college guide. Every big journey starts with one step. You've got this! 💫",
    "Welcome! Did you know 1 in 3 students are first-generation college students? You're not alone. 🌟",
    "Not sure where to start? Try exploring different college types first — there's no wrong choice!",
  ],
  dashboard: [
    "Look at that progress! You're building real college knowledge that will change your life. 🎓",
    "Pro tip: Students who explore FAFSA early get MORE financial aid. It's worth 30 minutes!",
    "You're doing amazing. Keep exploring — every module you complete = more confidence. 💪",
  ],
  fafsa: [
    "FAFSA can feel scary at first. But I've helped thousands of students through it. Take it one step at a time! 📋",
    "Fun fact: Many families leave free money on the table by not filing FAFSA. Don't be one of them!",
    "If your parents are nervous about taxes on the form, remind them: the IRS Data Retrieval Tool does it automatically!",
  ],
  scholarship: [
    "Scholarships are literally free money. The only way to NOT get one is to not apply. Start today! 🏆",
    "Most students only apply to 1-2 scholarships. Apply to 10+. It's a numbers game!",
    "Essay tip: The most powerful essays tell real, personal stories. Your story matters. ✍️",
  ],
  career: [
    "There's no single 'right' career. The goal is finding work that pays well AND lights you up. 🔥",
    "Careers change! Many people work in 3–5 different fields in their lifetime. Explore freely.",
    "Shadowing a professional for just one day can completely change what you want to do. 👀",
  ],
  studentLife: [
    "College life has real ups and downs. The students who succeed learn to ask for help. 💙",
    "Feeling homesick? It's totally normal. Even the most confident students feel it in weeks 2–4.",
    "The choices you make in your first semester set habits for your whole college career. Choose wisely!",
  ],
  budget: [
    "Money stress is real. But with the right plan, college IS affordable. Let's figure it out together! 💰",
    "Golden rule: Never borrow more in student loans than your expected first-year salary.",
    "Scholarships, grants, and campus jobs can cover more than you think. Let's do the math!",
  ],
  default: [
    "You're doing the work that will change your future. Be proud of every step forward! 🌟",
    "College feels impossible until it isn't. Keep going. I believe in you.",
    "Need help? I'm always here. No question is too small when it comes to your future.",
  ],
}

const ENCOURAGEMENTS = [
  "You've got this! 💪",
  "Keep going, future graduate! 🎓",
  "You're crushing it! ⭐",
  "I believe in you! 💙",
  "One step at a time! 🚀",
]

export function MentorBot({ page = 'default' }) {
  const [isOpen, setIsOpen] = useState(false)
  const [messageIndex, setMessageIndex] = useState(0)
  const [isThinking, setIsThinking] = useState(false)
  const [hasGreeted, setHasGreeted] = useState(false)

  const messages = MENTOR_MESSAGES[page] || MENTOR_MESSAGES.default
  const currentMessage = messages[messageIndex % messages.length]

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasGreeted) {
        setIsOpen(true)
        setHasGreeted(true)
      }
    }, 2500)
    return () => clearTimeout(timer)
  }, [hasGreeted])

  const nextMessage = () => {
    setIsThinking(true)
    setTimeout(() => {
      setMessageIndex(prev => prev + 1)
      setIsThinking(false)
    }, 600)
  }

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="mb-4 w-80 bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden"
            initial={{ opacity: 0, scale: 0.8, y: 20, originX: 1, originY: 1 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          >
            <div className="bg-gradient-to-r from-brand-600 to-accent-purple p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-xl">
                  🦉
                </div>
                <div>
                  <div className="font-bold text-white text-sm">Sage</div>
                  <div className="text-blue-200 text-xs flex items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                    Your College Guide
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
              >
                <X size={14} className="text-white" />
              </button>
            </div>

            <div className="p-4">
              <AnimatePresence mode="wait">
                {isThinking ? (
                  <motion.div
                    key="thinking"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex gap-1 py-2"
                  >
                    {[0, 1, 2].map(i => (
                      <motion.div
                        key={i}
                        className="w-2 h-2 bg-brand-400 rounded-full"
                        animate={{ y: [-3, 3, -3] }}
                        transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.15 }}
                      />
                    ))}
                  </motion.div>
                ) : (
                  <motion.p
                    key={messageIndex}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-slate-700 text-sm leading-relaxed"
                  >
                    {currentMessage}
                  </motion.p>
                )}
              </AnimatePresence>

              <div className="flex items-center justify-between mt-4">
                <div className="flex gap-1">
                  {messages.map((_, i) => (
                    <div
                      key={i}
                      className={`w-1.5 h-1.5 rounded-full transition-colors ${
                        i === messageIndex % messages.length ? 'bg-brand-500' : 'bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={nextMessage}
                  className="flex items-center gap-1 text-brand-600 text-sm font-semibold hover:text-brand-700 transition-colors"
                >
                  Next tip <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-gradient-to-br from-brand-600 to-accent-purple rounded-full shadow-glow flex items-center justify-center relative"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ boxShadow: ['0 0 20px rgba(37,99,235,0.3)', '0 0 35px rgba(124,58,237,0.4)', '0 0 20px rgba(37,99,235,0.3)'] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-2xl">🦉</span>
        {!isOpen && (
          <motion.div
            className="absolute -top-1 -right-1 w-5 h-5 bg-pink-500 rounded-full flex items-center justify-center"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <Sparkles size={10} className="text-white" />
          </motion.div>
        )}
      </motion.button>
    </div>
  )
}
