import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DollarSign, Plus, Minus, TrendingUp, AlertCircle, CheckCircle, Info } from 'lucide-react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'
import { Layout, PageHeader } from '../components/layout/Layout'
import { MentorBot } from '../components/characters/MentorBot'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { ProgressBar } from '../components/ui/ProgressBar'
import { COLLEGE_COST_SCENARIOS, BUDGET_CATEGORIES, INCOME_SOURCES, MONEY_TIPS, LOAN_CALCULATOR_SCENARIOS } from '../data/budgetData'
import { useProgress } from '../hooks/useProgress'

const PIE_COLORS = ['#3b82f6', '#8b5cf6', '#f97316', '#06b6d4', '#10b981', '#ec4899']

export default function BudgetLiteracy() {
  const [activeScenario, setActiveScenario] = useState('community')
  const [incomes, setIncomes] = useState({ pell: 7395, 'state-grant': 2000, 'school-scholarship': 0, 'external-scholarship': 0, 'work-study': 2400, 'part-time-job': 0, family: 0, 'subsidized-loan': 0, 'unsubsidized-loan': 0 })
  const [activeTab, setActiveTab] = useState('overview') // 'overview' | 'budget' | 'loans' | 'tips'
  const { addXP, earnBadge, completeModule } = useProgress()

  const scenario = COLLEGE_COST_SCENARIOS.find(s => s.id === activeScenario)

  const totalIncome = useMemo(() => Object.values(incomes).reduce((a, b) => a + Number(b), 0), [incomes])
  const gap = scenario ? scenario.annual.total - totalIncome : 0

  const pieData = useMemo(() => BUDGET_CATEGORIES.map((cat, i) => ({
    name: cat.label,
    value: scenario ? scenario.annual[cat.id] : 0,
    color: PIE_COLORS[i],
    emoji: cat.emoji,
  })), [scenario])

  const handleComplete = () => {
    completeModule('budget')
    earnBadge('budget-boss')
    addXP(75)
  }

  return (
    <Layout mentor={<MentorBot page="budget" />}>
      <PageHeader
        title="Budget Builder"
        subtitle="College costs can feel overwhelming — until you break them down. Let's build a real financial plan, step by step."
        emoji="💰"
        gradient="from-green-700 to-emerald-500"
        badge="Module 6 of 6"
      />

      {/* Scenario Selector */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        {COLLEGE_COST_SCENARIOS.map(sc => (
          <button
            key={sc.id}
            onClick={() => setActiveScenario(sc.id)}
            className={`flex-1 p-4 rounded-2xl border-2 text-left transition-all ${
              activeScenario === sc.id
                ? 'border-brand-400 bg-brand-50 shadow-glow'
                : 'border-slate-200 hover:border-brand-200 bg-white'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl">{sc.emoji}</span>
              <span className={`font-bold text-sm ${activeScenario === sc.id ? 'text-brand-700' : 'text-slate-800'}`}>{sc.name}</span>
            </div>
            <div className="text-2xl font-display font-black text-slate-800">${sc.annual.total.toLocaleString()}/yr</div>
            <div className="text-xs text-slate-500 mt-0.5">{sc.notes}</div>
          </button>
        ))}
      </div>

      {/* Tab Nav */}
      <div className="flex gap-1 bg-slate-100 rounded-2xl p-1 mb-6">
        {[
          { id: 'overview', label: 'Cost Overview', emoji: '📊' },
          { id: 'budget', label: 'Build Budget', emoji: '🏗️' },
          { id: 'loans', label: 'Loan Calculator', emoji: '📈' },
          { id: 'tips', label: 'Money Tips', emoji: '💡' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === tab.id ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <span className="hidden sm:inline">{tab.emoji}</span>
            <span className="truncate">{tab.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <motion.div key="overview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="grid lg:grid-cols-2 gap-6 mb-6">
              <Card>
                <h3 className="font-bold text-slate-800 mb-4">Annual Cost Breakdown</h3>
                <div className="space-y-3">
                  {BUDGET_CATEGORIES.map(cat => (
                    <div key={cat.id} className="flex items-center gap-3">
                      <div className="text-xl flex-shrink-0">{cat.emoji}</div>
                      <div className="flex-1">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium text-slate-700">{cat.label}</span>
                          <span className="font-bold text-slate-800">${(scenario?.annual[cat.id] || 0).toLocaleString()}</span>
                        </div>
                        <ProgressBar
                          value={scenario?.annual[cat.id] || 0}
                          max={scenario?.annual.total}
                          animated={false}
                          size="sm"
                        />
                      </div>
                    </div>
                  ))}
                  <div className="border-t border-slate-200 pt-3 flex justify-between">
                    <span className="font-bold text-slate-800">Total Annual Cost</span>
                    <span className="font-display font-black text-2xl text-slate-900">${(scenario?.annual.total || 0).toLocaleString()}</span>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="font-bold text-slate-800 mb-4">Where Your Money Goes</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={90} dataKey="value" paddingAngle={3}>
                      {pieData.map((entry, index) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(val) => [`$${val.toLocaleString()}`, '']} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {pieData.map((entry) => (
                    <div key={entry.name} className="flex items-center gap-1.5 text-xs">
                      <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: entry.color }} />
                      <span className="text-slate-600 truncate">{entry.emoji} {entry.name}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <Card className="bg-green-50 border-green-200">
              <div className="flex items-start gap-3">
                <DollarSign className="text-green-600 flex-shrink-0 mt-0.5" size={24} />
                <div>
                  <h3 className="font-bold text-green-800 mb-1">Financial Aid Available</h3>
                  <p className="text-green-700">
                    Average aid available for this school type: <strong className="text-2xl">${(scenario?.aidAvailable || 0).toLocaleString()}/year</strong>
                  </p>
                  <p className="text-sm text-green-600 mt-1">{scenario?.notes}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Budget Builder Tab */}
        {activeTab === 'budget' && (
          <motion.div key="budget" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <Card>
                  <h3 className="font-bold text-slate-800 mb-4">Add Your Funding Sources</h3>
                  <p className="text-sm text-slate-500 mb-4">Enter estimated amounts for each source of funding. Grants and scholarships are FREE money!</p>
                  <div className="space-y-3">
                    {INCOME_SOURCES.map(source => (
                      <div key={source.id} className={`p-3 rounded-2xl border ${source.color.replace('text-', 'border-').replace('-700', '-200').replace('bg-', 'bg-')}`}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{source.emoji}</span>
                            <div>
                              <div className="text-sm font-bold text-slate-800">{source.label}</div>
                              <div className={`text-xs ${source.color.split(' ')[1]}`}>{source.type.toUpperCase()}</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-slate-500 text-sm">$</span>
                          <input
                            type="number"
                            min="0"
                            className="flex-1 border border-slate-200 rounded-xl px-3 py-1.5 text-sm font-semibold text-slate-800 focus:outline-none focus:border-brand-400"
                            value={incomes[source.id]}
                            onChange={e => setIncomes(prev => ({ ...prev, [source.id]: Number(e.target.value) }))}
                          />
                        </div>
                        <p className="text-xs text-slate-500 mt-1">{source.description}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              <div className="space-y-4">
                <Card className={`${gap > 0 ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`}>
                  <h3 className={`font-bold mb-4 ${gap > 0 ? 'text-red-800' : 'text-green-800'}`}>Your Budget Summary</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b border-slate-200">
                      <span className="text-slate-600">Total Annual Cost</span>
                      <span className="font-bold text-slate-800">${(scenario?.annual.total || 0).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-200">
                      <span className="text-slate-600">Total Funding</span>
                      <span className="font-bold text-emerald-700">${totalIncome.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="font-bold text-slate-800">
                        {gap > 0 ? '⚠️ Gap (what you still need)' : '✅ Surplus (extra money!)'}
                      </span>
                      <span className={`font-display font-black text-2xl ${gap > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                        {gap > 0 ? `-$${gap.toLocaleString()}` : `+$${Math.abs(gap).toLocaleString()}`}
                      </span>
                    </div>
                  </div>
                  {gap > 0 ? (
                    <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl">
                      <p className="text-sm text-amber-700">💡 You have a ${gap.toLocaleString()} gap. Options: more scholarships, loans, part-time work, or choose a more affordable school.</p>
                    </div>
                  ) : (
                    <div className="mt-4 p-3 bg-green-100 border border-green-300 rounded-xl">
                      <p className="text-sm text-green-700">🎉 Your funding covers all costs! That extra ${Math.abs(gap).toLocaleString()} can cover personal expenses.</p>
                    </div>
                  )}
                </Card>

                <Card>
                  <h3 className="font-bold text-slate-800 mb-3">Funding Breakdown</h3>
                  <div className="space-y-2">
                    {INCOME_SOURCES.filter(s => incomes[s.id] > 0).map(source => (
                      <div key={source.id} className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">{source.emoji} {source.label}</span>
                        <span className="font-bold text-slate-800">${Number(incomes[source.id]).toLocaleString()}</span>
                      </div>
                    ))}
                    {Object.values(incomes).every(v => v === 0) && (
                      <p className="text-sm text-slate-400 text-center py-3">Add funding sources on the left →</p>
                    )}
                  </div>
                </Card>
              </div>
            </div>
          </motion.div>
        )}

        {/* Loans Tab */}
        {activeTab === 'loans' && (
          <motion.div key="loans" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="mb-4 p-4 bg-amber-50 border border-amber-200 rounded-2xl">
              <div className="flex items-start gap-2">
                <AlertCircle className="text-amber-500 flex-shrink-0" size={20} />
                <p className="text-amber-800 text-sm">
                  <strong>Golden Rule:</strong> Never borrow more in student loans than your expected first-year salary. If you plan to be a teacher ($38,000), don't borrow $80,000.
                </p>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <h3 className="font-bold text-slate-800 mb-4">Loan Repayment Scenarios</h3>
                <div className="space-y-4">
                  {LOAN_CALCULATOR_SCENARIOS.map(loan => (
                    <div key={loan.amount} className="p-4 border border-slate-200 rounded-2xl">
                      <div className="flex justify-between mb-2">
                        <span className="font-bold text-slate-800">${loan.amount.toLocaleString()} borrowed</span>
                        <Badge variant={loan.amount <= 20000 ? 'green' : loan.amount <= 40000 ? 'orange' : 'red'} size="xs">
                          {loan.amount <= 20000 ? 'Manageable' : loan.amount <= 40000 ? 'Caution' : 'Heavy'}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center text-sm">
                        <div className="bg-slate-50 rounded-xl p-2">
                          <div className="font-bold text-slate-800">${loan.monthly}/mo</div>
                          <div className="text-xs text-slate-500">Monthly</div>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-2">
                          <div className="font-bold text-slate-800">{loan.years}yr</div>
                          <div className="text-xs text-slate-500">Plan</div>
                        </div>
                        <div className="bg-red-50 rounded-xl p-2">
                          <div className="font-bold text-red-700">${loan.totalPaid.toLocaleString()}</div>
                          <div className="text-xs text-red-500">Total paid</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <h3 className="font-bold text-slate-800 mb-4">Loan Types — Know the Difference</h3>
                <div className="space-y-4">
                  {[
                    { name: 'Subsidized Loans', emoji: '✅', color: 'bg-green-50 border-green-200', desc: 'Government pays interest WHILE you\'re in school. Repayment starts 6 months after graduation. Best loan type.', limit: 'Up to $3,500–$5,500/yr' },
                    { name: 'Unsubsidized Loans', emoji: '⚠️', color: 'bg-yellow-50 border-yellow-200', desc: 'Interest starts immediately, even while in school. Your balance grows every month you\'re in college.', limit: 'Up to $7,000/yr total' },
                    { name: 'Parent PLUS Loans', emoji: '👨‍👩‍👧', color: 'bg-orange-50 border-orange-200', desc: 'Parents borrow on your behalf. Higher interest rates. This debt belongs to YOUR FAMILY.', limit: 'Up to full cost of attendance' },
                    { name: 'Private Loans', emoji: '🏦', color: 'bg-red-50 border-red-200', desc: 'From banks, NOT the government. Use ONLY as absolute last resort. No income-driven repayment options.', limit: 'Varies by lender' },
                  ].map(loan => (
                    <div key={loan.name} className={`p-4 border rounded-2xl ${loan.color}`}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xl">{loan.emoji}</span>
                        <span className="font-bold text-slate-800">{loan.name}</span>
                      </div>
                      <p className="text-sm text-slate-600 mb-2">{loan.desc}</p>
                      <div className="text-xs font-semibold text-slate-500">Limit: {loan.limit}</div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </motion.div>
        )}

        {/* Tips Tab */}
        {activeTab === 'tips' && (
          <motion.div key="tips" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {MONEY_TIPS.map(tip => (
                <motion.div key={tip.tip} whileHover={{ y: -3 }}>
                  <Card className="h-full">
                    <div className="text-3xl mb-3">{tip.emoji}</div>
                    <h3 className="font-bold text-slate-800 mb-1">{tip.tip}</h3>
                    <div className="text-emerald-700 font-semibold text-sm mb-2">💰 {tip.savings}</div>
                  </Card>
                </motion.div>
              ))}
            </div>

            <Card className="bg-gradient-to-r from-brand-600 to-accent-purple text-white">
              <div className="text-center py-4">
                <div className="text-4xl mb-3">🎯</div>
                <h3 className="font-display font-bold text-2xl mb-3">Your Financial Aid Action Plan</h3>
                <div className="grid sm:grid-cols-2 gap-3 text-left">
                  {[
                    'File FAFSA on October 1st, every year',
                    'Apply to 10+ scholarships minimum',
                    'Never take more loans than first-year salary',
                    'Use campus resources — they\'re included!',
                    'Get a campus job (15–20 hrs/week max)',
                    'Track spending with a free budgeting app',
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-blue-100">
                      <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Complete Module */}
      <div className="text-center py-8 mt-4 border-t border-slate-100">
        <Button variant="success" size="lg" onClick={handleComplete}>
          <CheckCircle size={18} />
          Complete All Modules! (+75 XP)
        </Button>
        <p className="text-slate-500 text-sm mt-2">This is your final module. You're officially college-ready! 🎓</p>
      </div>
    </Layout>
  )
}
