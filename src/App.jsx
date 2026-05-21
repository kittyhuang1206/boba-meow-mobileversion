import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { lazy, Suspense } from 'react'

import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import CollegeExplorer from './pages/CollegeExplorer'
import FAFSASimulator from './pages/FAFSASimulator'
import ScholarshipQuest from './pages/ScholarshipQuest'
import CareerPathSimulator from './pages/CareerPathSimulator'
import StudentLifeSimulator from './pages/StudentLifeSimulator'
import BudgetLiteracy from './pages/BudgetLiteracy'

function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-brand-600 to-accent-purple rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 animate-bounce-slow">
          🎓
        </div>
        <p className="text-slate-500 font-medium">Loading your future...</p>
      </div>
    </div>
  )
}

function AppRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/explore" element={<CollegeExplorer />} />
        <Route path="/fafsa" element={<FAFSASimulator />} />
        <Route path="/scholarships" element={<ScholarshipQuest />} />
        <Route path="/careers" element={<CareerPathSimulator />} />
        <Route path="/student-life" element={<StudentLifeSimulator />} />
        <Route path="/budget" element={<BudgetLiteracy />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingFallback />}>
        <AppRoutes />
      </Suspense>
    </BrowserRouter>
  )
}
