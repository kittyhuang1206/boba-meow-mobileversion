import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Zap, Trophy, BookOpen, Target, Star, ArrowRight, CheckCircle, Lock } from 'lucide-react'
import { Layout, PageHeader } from '../components/layout/Layout'
import { MentorBot } from '../components/characters/MentorBot'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Badge, AchievementBadge, ALL_BADGES } from '../components/ui/Badge'
import { ProgressBar, XPBar } from '../components/ui/ProgressBar'
import { useProgress } from '../hooks/useProgress'

const MODULES = [
  {
    id: 'explore',
    path: '/explore',
    title: 'College Explorer',
    emoji: '🏛️',
    desc: 'Learn about different college types and compare pathways',
    xp: 50,
    color: 'from-blue-500 to-cyan-400',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-700',
    badge: 'college-curious',
    steps: ['Community College', 'Public University', 'Private University', 'HBCU', 'Trade School', 'Online College'],
  },
  {
    id: 'fafsa',
    path: '/fafsa',
    title: 'FAFSA Simulator',
    emoji: '📋',
    desc: 'Navigate FAFSA step-by-step and understand free money',
    xp: 100,
    color: 'from-teal-500 to-emerald-400',
    bg: 'bg-teal-50',
    border: 'border-teal-200',
    text: 'text-teal-700',
    badge: 'fafsa-complete',
    steps: ['What is FAFSA?', 'Documents needed', 'Your info', 'Parent info', 'Aid types', 'Add schools', 'Submit!'],
  },
  {
    id: 'scholarships',
    path: '/scholarships',
    title: 'Scholarship Quest',
    emoji: '🏆',
    desc: 'Find scholarships matched to your unique profile',
    xp: 75,
    color: 'from-amber-500 to-orange-400',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-700',
    badge: 'scholar-seeker',
    steps: ['Build profile', 'Find matches', 'Essay tips', 'Apply strategy'],
  },
  {
    id: 'careers',
    path: '/careers',
    title: 'Career Simulator',
    emoji: '🚀',
    desc: 'Explore careers, salaries, and days in the life',
    xp: 75,
    color: 'from-violet-500 to-purple-400',
    bg: 'bg-violet-50',
    border: 'border-violet-200',
    text: 'text-violet-700',
    badge: 'career-explorer',
    steps: ['Browse careers', 'Explore a day', 'Check salary', 'Find related majors'],
  },
  {
    id: 'student-life',
    path: '/student-life',
    title: 'Student Life Sim',
    emoji: '🎓',
    desc: 'Make real college decisions and see the outcomes',
    xp: 75,
    color: 'from-pink-500 to-rose-400',
    bg: 'bg-pink-50',
    border: 'border-pink-200',
    text: 'text-pink-700',
    badge: 'life-simulator',
    steps: ['Move-in day', 'First week', 'Money crunch', 'Finals week', 'Homesick', 'Internship'],
  },
  {
    id: 'budget',
    path: '/budget',
    title: 'Budget Builder',
    emoji: '💰',
    desc: 'Plan your real college costs and funding strategy',
    xp: 75,
    color: 'from-green-500 to-emerald-400',
    bg: 'bg-green-50',
    border: 'border-green-200',
    text: 'text-green-700',
    badge: 'budget-boss',
    steps: ['Understand costs', 'Find funding', 'Build budget', 'Plan loans'],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

export default function Dashboard() {
  const { progress, levelProgress } = useProgress()
  const completedCount = progress.completedModules.length
  const totalModules = MODULES.length
  const overallProgress = Math.round((completedCount / totalModules) * 100)

  const displayName = progress.studentName || 'Explorer'
  const gradeLabel = progress.gradeLevel ? ` · ${progress.gradeLevel} Grade` : ''

  const getMotivation = () => {
    if (overallProgress === 0) return 'Your journey begins today. Every expert was once a beginner! 🌱'
    if (overallProgress < 30) return 'Great start! You\'re building the knowledge that changes lives. 💫'
    if (overallProgress < 70) return 'You\'re making real progress! Keep going — you\'re ahead of most students! 🚀'
    if (overallProgress < 100) return 'Almost there! You\'re practically college-ready at this point! 🎓'
    return 'You are COLLEGE READY! You\'ve completed the full platform. Outstanding! 👑'
  }

  return (
    <Layout mentor={<MentorBot page="dashboard" />}>
      <motion.div initial="hidden" animate="visible" variants={containerVariants}>
        {/* Welcome Header */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="bg-gradient-to-r from-brand-700 via-brand-600 to-accent-purple rounded-3xl p-6 md:p-8 text-white">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-blue-200 text-sm">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
                </div>
                <h1 className="text-2xl md:text-3xl font-display font-bold mb-1">
                  Welcome back, {displayName}! 👋{gradeLabel && <span className="text-blue-300 text-lg font-normal ml-2">{gradeLabel}</span>}
                </h1>
                <p className="text-blue-200 text-base">{getMotivation()}</p>
              </div>
              <div className="flex-shrink-0 text-right">
                <div className="flex items-center gap-3 justify-end mb-2">
                  <div>
                    <div className="text-xs text-blue-300 mb-0.5">Level {progress.level}</div>
                    <div className="text-2xl font-bold">{progress.xp} XP</div>
                  </div>
                  <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                    <Zap size={24} className="text-yellow-300" />
                  </div>
                </div>
                <div className="w-32">
                  <XPBar current={progress.xp} level={progress.level} levelProgress={levelProgress()} />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Row */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Modules Done', value: `${completedCount}/${totalModules}`, emoji: '✅', color: 'text-green-600' },
            { label: 'Badges Earned', value: progress.badges.length, emoji: '🏅', color: 'text-amber-600' },
            { label: 'Colleges Saved', value: progress.collegesBookmarked.length, emoji: '📌', color: 'text-blue-600' },
            { label: 'XP Earned', value: `${progress.xp}`, emoji: '⚡', color: 'text-violet-600' },
          ].map(stat => (
            <Card key={stat.label} className="text-center py-4">
              <div className="text-2xl mb-1">{stat.emoji}</div>
              <div className={`text-2xl font-display font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
            </Card>
          ))}
        </motion.div>

        {/* Overall Progress */}
        <motion.div variants={itemVariants} className="mb-8">
          <Card>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-lg text-slate-800">Overall Progress</h2>
              <Badge variant="blue" emoji="🎯">{overallProgress}% Complete</Badge>
            </div>
            <ProgressBar value={overallProgress} color="rainbow" size="lg" animated />
            <p className="text-sm text-slate-500 mt-2">{completedCount} of {totalModules} modules completed</p>
          </Card>
        </motion.div>

        {/* Modules Grid */}
        <motion.div variants={itemVariants} className="mb-8">
          <h2 className="section-title mb-2">Your Learning Modules</h2>
          <p className="text-slate-500 mb-6">Complete each module to earn XP, badges, and college knowledge that lasts a lifetime.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MODULES.map((mod) => {
              const isComplete = progress.completedModules.includes(mod.id)
              return (
                <motion.div
                  key={mod.id}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link to={mod.path}>
                    <div className={`rounded-3xl p-5 border-2 transition-all ${
                      isComplete
                        ? 'bg-emerald-50 border-emerald-200'
                        : `${mod.bg} ${mod.border} hover:shadow-card-hover`
                    }`}>
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${mod.color} flex items-center justify-center text-xl flex-shrink-0`}>
                          {mod.emoji}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <span className="font-bold text-slate-800">{mod.title}</span>
                            {isComplete && (
                              <CheckCircle size={16} className="text-emerald-500 flex-shrink-0" />
                            )}
                          </div>
                          <p className="text-sm text-slate-500 mb-3 leading-relaxed">{mod.desc}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1">
                              <Zap size={12} className="text-amber-500" />
                              <span className="text-xs font-semibold text-amber-700">+{mod.xp} XP</span>
                            </div>
                            <div className={`flex items-center gap-1 text-xs font-semibold ${isComplete ? 'text-emerald-600' : mod.text}`}>
                              {isComplete ? 'Completed! Review →' : 'Start →'}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Badges Section */}
        <motion.div variants={itemVariants}>
          <h2 className="section-title mb-2">Achievement Badges</h2>
          <p className="text-slate-500 mb-6">Earn badges as you explore. Collect them all! 🏅</p>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {ALL_BADGES.map(badge => (
              <AchievementBadge
                key={badge.id}
                name={badge.name}
                emoji={badge.emoji}
                description={badge.description}
                earned={progress.badges.includes(badge.id)}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </Layout>
  )
}
