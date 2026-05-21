import { useLocalStorage } from './useLocalStorage'

const INITIAL_PROGRESS = {
  xp: 0,
  level: 1,
  badges: [],
  completedModules: [],
  fafsaStep: 0,
  scholarshipMatches: [],
  careerExplored: [],
  budgetCompleted: false,
  studentLifeChoices: [],
  collegesBookmarked: [],
  studentName: '',
  gradeLevel: '',
  startedAt: null,
}

const XP_PER_LEVEL = 200

export function useProgress() {
  const [progress, setProgress] = useLocalStorage('futureU_progress', INITIAL_PROGRESS)

  const addXP = (amount) => {
    setProgress(prev => {
      const newXP = prev.xp + amount
      const newLevel = Math.floor(newXP / XP_PER_LEVEL) + 1
      return { ...prev, xp: newXP, level: newLevel }
    })
  }

  const earnBadge = (badgeId) => {
    setProgress(prev => {
      if (prev.badges.includes(badgeId)) return prev
      return { ...prev, badges: [...prev.badges, badgeId] }
    })
  }

  const completeModule = (moduleId) => {
    setProgress(prev => {
      if (prev.completedModules.includes(moduleId)) return prev
      return { ...prev, completedModules: [...prev.completedModules, moduleId] }
    })
  }

  const bookmarkCollege = (collegeId) => {
    setProgress(prev => {
      const list = prev.collegesBookmarked.includes(collegeId)
        ? prev.collegesBookmarked.filter(id => id !== collegeId)
        : [...prev.collegesBookmarked, collegeId]
      return { ...prev, collegesBookmarked: list }
    })
  }

  const setStudentInfo = (name, grade) => {
    setProgress(prev => ({
      ...prev,
      studentName: name,
      gradeLevel: grade,
      startedAt: prev.startedAt || new Date().toISOString(),
    }))
  }

  const levelProgress = () => {
    const currentLevelXP = (progress.level - 1) * XP_PER_LEVEL
    const xpIntoLevel = progress.xp - currentLevelXP
    return Math.min(100, (xpIntoLevel / XP_PER_LEVEL) * 100)
  }

  const resetProgress = () => {
    setProgress(INITIAL_PROGRESS)
  }

  return {
    progress,
    addXP,
    earnBadge,
    completeModule,
    bookmarkCollege,
    setStudentInfo,
    levelProgress,
    resetProgress,
    setProgress,
  }
}
