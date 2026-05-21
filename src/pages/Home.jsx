import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Star, Zap, BookOpen, DollarSign, Map, Users, Award, GraduationCap, Sparkles } from 'lucide-react'
import { Layout } from '../components/layout/Layout'
import { MentorBot } from '../components/characters/MentorBot'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { useProgress } from '../hooks/useProgress'
import { Modal } from '../components/ui/Modal'

const FEATURES = [
  { path: '/explore',      emoji: '🏛️', title: 'College Explorer',      desc: 'Explore campus types, compare pathways, find your fit',          color: 'from-blue-500 to-cyan-400',    bg: 'bg-blue-50',    text: 'text-blue-700' },
  { path: '/fafsa',        emoji: '📋', title: 'FAFSA Simulator',        desc: 'Step-by-step guide to free money for college',                   color: 'from-teal-500 to-emerald-400', bg: 'bg-teal-50',    text: 'text-teal-700' },
  { path: '/scholarships', emoji: '🏆', title: 'Scholarship Quest',      desc: 'Find scholarships you actually qualify for',                     color: 'from-amber-500 to-orange-400', bg: 'bg-amber-50',   text: 'text-amber-700' },
  { path: '/careers',      emoji: '🚀', title: 'Career Simulator',       desc: 'Explore careers, salaries, and days in the life',               color: 'from-violet-500 to-purple-400', bg: 'bg-violet-50', text: 'text-violet-700' },
  { path: '/student-life', emoji: '🎓', title: 'Student Life Sim',       desc: 'Make real college choices and see the consequences',            color: 'from-pink-500 to-rose-400',    bg: 'bg-pink-50',    text: 'text-pink-700' },
  { path: '/budget',       emoji: '💰', title: 'Budget Builder',         desc: 'Plan your college finances and understand real costs',          color: 'from-green-500 to-emerald-400', bg: 'bg-green-50',  text: 'text-green-700' },
]

const STATS = [
  { value: '$150B+', label: 'in federal aid given yearly', emoji: '💸' },
  { value: '70%',   label: 'of students get financial aid', emoji: '📊' },
  { value: '6,000+', label: 'scholarships waiting for you', emoji: '🏆' },
  { value: '100+',  label: 'career paths to explore', emoji: '🚀' },
]

const TESTIMONIALS = [
  { name: 'Maria G.', grade: '12th Grade', quote: 'I had NO idea what FAFSA was. Now I know I can get almost free tuition at my state school!', emoji: '🌟' },
  { name: 'James T.', grade: '10th Grade', quote: 'The career simulator showed me that welding pays $80k/yr. My counselor never told me that.', emoji: '⚡' },
  { name: 'Aisha R.', grade: '11th Grade', quote: 'I found 3 scholarships I never knew existed. First-gen students have so much support available!', emoji: '💙' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

export default function Home() {
  const [showWelcome, setShowWelcome] = useState(false)
  const [name, setName] = useState('')
  const [grade, setGrade] = useState('')
  const navigate = useNavigate()
  const { progress, setStudentInfo, addXP, earnBadge } = useProgress()

  useEffect(() => {
    if (!progress.studentName) {
      const timer = setTimeout(() => setShowWelcome(true), 1000)
      return () => clearTimeout(timer)
    }
  }, [progress.studentName])

  const handleWelcomeSubmit = () => {
    if (name.trim()) {
      setStudentInfo(name.trim(), grade)
      addXP(25)
      earnBadge('first-step')
      setShowWelcome(false)
    }
  }

  const displayName = progress.studentName || 'Explorer'

  return (
    <Layout mentor={<MentorBot page="home" />} fullWidth>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient">
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white/10"
              style={{
                width: Math.random() * 100 + 20,
                height: Math.random() * 100 + 20,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: Math.random() * 4 + 3,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 text-white">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="max-w-3xl"
          >
            <motion.div variants={itemVariants} className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-blue-200 text-sm font-medium uppercase tracking-wide">
                {progress.studentName ? `Welcome back, ${displayName}! 👋` : 'Your journey starts here ✨'}
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black leading-tight mb-6"
            >
              Your Future{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
                Is Possible.
              </span>
              <br />
              Let's Build It{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">
                Together.
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl text-blue-100 leading-relaxed mb-8 max-w-2xl"
            >
              FutureU is built for first-generation students, underrepresented voices, and anyone who's ever felt like college was "not for me." We make college real, affordable, and achievable — one step at a time.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="gold"
                size="lg"
                onClick={() => navigate('/dashboard')}
                className="text-base"
              >
                <Sparkles size={20} />
                Start My Journey
                <ArrowRight size={20} />
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate('/explore')}
                className="bg-white/10 border-white/30 text-white hover:bg-white/20 text-base"
              >
                <GraduationCap size={20} />
                Explore Colleges
              </Button>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 mt-8">
              {['Free to use', 'No judgment', 'Built for YOU', 'First-gen friendly'].map(tag => (
                <span key={tag} className="flex items-center gap-1.5 text-sm text-blue-200">
                  <Star size={12} className="text-yellow-300 fill-yellow-300" /> {tag}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent" />
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={containerVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {STATS.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="text-center p-6 bg-white rounded-3xl shadow-card"
              >
                <div className="text-4xl mb-2">{stat.emoji}</div>
                <div className="text-2xl md:text-3xl font-display font-black text-brand-700">{stat.value}</div>
                <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={containerVariants}
            className="text-center mb-12"
          >
            <motion.h2 variants={itemVariants} className="section-title">
              Everything You Need to{' '}
              <span className="gradient-text">Succeed</span>
            </motion.h2>
            <motion.p variants={itemVariants} className="section-subtitle mx-auto">
              Interactive tools designed by educators and students — not boring government websites
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={containerVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {FEATURES.map((feature, i) => (
              <motion.div key={feature.path} variants={itemVariants}>
                <Link to={feature.path}>
                  <motion.div
                    className="group rounded-3xl p-6 border-2 border-transparent hover:border-brand-200 bg-white shadow-card hover:shadow-card-hover transition-all duration-300 cursor-pointer"
                    whileHover={{ y: -6 }}
                  >
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
                      {feature.emoji}
                    </div>
                    <h3 className="font-display font-bold text-xl text-slate-800 mb-2">{feature.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-4">{feature.desc}</p>
                    <div className={`flex items-center gap-1.5 text-sm font-semibold ${feature.text} group-hover:gap-3 transition-all`}>
                      Start exploring <ArrowRight size={14} />
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Motivation Section */}
      <section className="py-20 px-4 sm:px-6 bg-gradient-to-br from-brand-900 via-brand-800 to-accent-purple">
        <div className="max-w-4xl mx-auto text-center text-white">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="text-5xl mb-6">💙</motion.div>
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-display font-bold mb-6">
              "First-gen doesn't mean{' '}
              <span className="text-yellow-300">last chance.</span>
              <br />It means you're{' '}
              <span className="text-cyan-300">making history.</span>"
            </motion.h2>
            <motion.p variants={itemVariants} className="text-blue-200 text-lg mb-8 leading-relaxed">
              Over 11 million first-generation college students are enrolled in US colleges right now. You are not alone, and you are not behind. You're exactly where you need to be.
            </motion.p>
            <motion.div variants={itemVariants}>
              <Button variant="gold" size="lg" onClick={() => navigate('/dashboard')}>
                <Sparkles size={18} />
                Begin Your Story
                <ArrowRight size={18} />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants} className="section-title text-center mb-12">
              Students Like You Are{' '}
              <span className="gradient-text">Already Winning</span>
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t) => (
                <motion.div key={t.name} variants={itemVariants}>
                  <Card className="h-full">
                    <div className="text-3xl mb-3">{t.emoji}</div>
                    <p className="text-slate-700 italic leading-relaxed mb-4">"{t.quote}"</p>
                    <div className="mt-auto">
                      <div className="font-bold text-slate-800">{t.name}</div>
                      <div className="text-sm text-slate-500">{t.grade}</div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-5xl mb-4">🚀</div>
          <h2 className="text-3xl font-display font-bold text-slate-800 mb-4">
            Ready to Start?
          </h2>
          <p className="text-slate-600 text-lg mb-8">
            Your dashboard tracks every module, celebrates every win, and keeps your progress saved. Start exploring today — no account required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg" onClick={() => navigate('/dashboard')}>
              <Star size={18} />
              Open Dashboard
            </Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('/fafsa')}>
              <BookOpen size={18} />
              Start with FAFSA
            </Button>
          </div>
        </div>
      </section>

      {/* Welcome Modal */}
      <Modal isOpen={showWelcome} onClose={() => setShowWelcome(false)} size="sm" showClose={false}>
        <div className="p-8">
          <div className="text-center mb-6">
            <div className="text-5xl mb-3">👋</div>
            <h2 className="text-2xl font-display font-bold text-slate-800 mb-2">Welcome to FutureU!</h2>
            <p className="text-slate-600">Let's personalize your experience. What should we call you?</p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Your first name</label>
              <input
                className="input-field"
                placeholder="e.g., Sofia"
                value={name}
                onChange={e => setName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleWelcomeSubmit()}
                autoFocus
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">What grade are you in?</label>
              <select className="select-field" value={grade} onChange={e => setGrade(e.target.value)}>
                <option value="">Select grade</option>
                {['6th', '7th', '8th', '9th', '10th', '11th', '12th', 'College', 'Adult Learner'].map(g => (
                  <option key={g} value={g}>{g} grade</option>
                ))}
              </select>
            </div>
            <Button
              variant="gradient"
              size="lg"
              className="w-full"
              onClick={handleWelcomeSubmit}
              disabled={!name.trim()}
            >
              <Sparkles size={18} />
              Let's Go! +25 XP
            </Button>
            <button
              onClick={() => setShowWelcome(false)}
              className="w-full text-center text-sm text-slate-400 hover:text-slate-600 transition-colors"
            >
              Skip for now
            </button>
          </div>
        </div>
      </Modal>
    </Layout>
  )
}
