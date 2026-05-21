export const COLLEGE_COST_SCENARIOS = [
  {
    id: 'community',
    name: 'Community College',
    emoji: '🏫',
    color: 'teal',
    annual: {
      tuition: 4000,
      housing: 8400,
      food: 4200,
      books: 1200,
      transport: 1800,
      personal: 1500,
      total: 21100,
    },
    aidAvailable: 7500,
    notes: 'Living at home saves ~$8,400/yr. Many students work part-time.',
  },
  {
    id: 'public-instate',
    name: 'Public University (In-State)',
    emoji: '🏛️',
    color: 'blue',
    annual: {
      tuition: 11000,
      housing: 10800,
      food: 5400,
      books: 1200,
      transport: 1400,
      personal: 2000,
      total: 31800,
    },
    aidAvailable: 14000,
    notes: 'Average Pell Grant + state grant can cover significant portion.',
  },
  {
    id: 'private',
    name: 'Private University',
    emoji: '🎓',
    color: 'purple',
    annual: {
      tuition: 58000,
      housing: 14000,
      food: 6500,
      books: 1200,
      transport: 1000,
      personal: 2500,
      total: 83200,
    },
    aidAvailable: 48000,
    notes: 'Net cost after aid often = $10,000–$25,000/yr for qualifying families.',
  },
]

export const BUDGET_CATEGORIES = [
  { id: 'tuition', label: 'Tuition & Fees', emoji: '🎓', color: '#3b82f6', description: 'The core cost of taking classes' },
  { id: 'housing', label: 'Housing / Dorm', emoji: '🏠', color: '#8b5cf6', description: 'Where you live — dorm, apartment, home' },
  { id: 'food', label: 'Food / Meal Plan', emoji: '🍕', color: '#f97316', description: 'Dining hall, groceries, eating out' },
  { id: 'books', label: 'Books & Supplies', emoji: '📚', color: '#06b6d4', description: 'Textbooks, materials, software' },
  { id: 'transport', label: 'Transportation', emoji: '🚌', color: '#10b981', description: 'Car, bus pass, Uber, gas' },
  { id: 'personal', label: 'Personal / Fun', emoji: '🎉', color: '#ec4899', description: 'Clothes, entertainment, misc' },
]

export const INCOME_SOURCES = [
  { id: 'pell', label: 'Pell Grant', emoji: '🎁', color: 'bg-green-100 text-green-700', type: 'grant', description: 'Free money from federal government. Up to $7,395/year.' },
  { id: 'state-grant', label: 'State Grant', emoji: '🌟', color: 'bg-teal-100 text-teal-700', type: 'grant', description: 'Free money from your state. Varies widely.' },
  { id: 'school-scholarship', label: 'School Scholarship', emoji: '🏫', color: 'bg-blue-100 text-blue-700', type: 'scholarship', description: 'Merit or need-based aid from the college.' },
  { id: 'external-scholarship', label: 'External Scholarship', emoji: '🏆', color: 'bg-violet-100 text-violet-700', type: 'scholarship', description: 'From organizations, foundations, employers.' },
  { id: 'work-study', label: 'Work-Study', emoji: '💼', color: 'bg-yellow-100 text-yellow-700', type: 'work', description: 'Campus job funded by federal program.' },
  { id: 'part-time-job', label: 'Part-Time Job', emoji: '⏰', color: 'bg-orange-100 text-orange-700', type: 'work', description: 'Off-campus or gig work. Be careful not to overwork!' },
  { id: 'family', label: 'Family Contribution', emoji: '👨‍👩‍👧', color: 'bg-pink-100 text-pink-700', type: 'family', description: 'What family can contribute after expenses.' },
  { id: 'subsidized-loan', label: 'Subsidized Loan', emoji: '📊', color: 'bg-amber-100 text-amber-700', type: 'loan', description: 'Government loan. Interest paid while in school.' },
  { id: 'unsubsidized-loan', label: 'Unsubsidized Loan', emoji: '⚠️', color: 'bg-red-100 text-red-700', type: 'loan', description: 'Interest starts immediately. Use sparingly.' },
]

export const MONEY_TIPS = [
  { tip: 'Rent textbooks or buy used', savings: 'Save $400–$800/year', emoji: '📚' },
  { tip: 'Use student discounts everywhere', savings: 'Save $200–$500/year', emoji: '💳' },
  { tip: 'Cook your own meals sometimes', savings: 'Save $1,000–$2,000/year', emoji: '🍳' },
  { tip: 'Apply for every scholarship you qualify for', savings: 'Potentially thousands', emoji: '🏆' },
  { tip: 'Use campus free events for entertainment', savings: 'Save $50–$200/month', emoji: '🎉' },
  { tip: 'Get a campus job (work-study or not)', savings: 'Earn $3,000–$8,000/year', emoji: '💼' },
  { tip: 'Track spending with a free app', savings: 'Avoid overspending', emoji: '📱' },
  { tip: 'Never take more student loans than your first year salary', savings: 'Avoid loan trap', emoji: '⚠️' },
]

export const LOAN_CALCULATOR_SCENARIOS = [
  { amount: 10000, rate: 5.5, years: 10, monthly: 108, totalPaid: 12943 },
  { amount: 20000, rate: 5.5, years: 10, monthly: 217, totalPaid: 25886 },
  { amount: 40000, rate: 5.5, years: 10, monthly: 433, totalPaid: 51992 },
  { amount: 80000, rate: 6.5, years: 10, monthly: 907, totalPaid: 108793 },
  { amount: 150000, rate: 7.0, years: 20, monthly: 1163, totalPaid: 279151 },
]
