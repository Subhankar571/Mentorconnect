export const mentors = [
  {
    id: 'm1',
    name: 'Sophia Bennett',
    title: 'Senior Product Leader at Atlas',
    skills: ['Product Strategy', 'Career Growth', 'Leadership'],
    rating: 4.9,
    experience: 12,
    sessions: 430,
    price: 95,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
    bio: 'I help product professionals ship with clarity, align cross-functional teams, and grow into leadership roles.',
    availability: ['Mon 10:00 AM', 'Wed 2:00 PM', 'Fri 11:30 AM'],
    reviews: [
      { id: 1, name: 'Arjun', text: 'Great mentor for product thinking and influence.', stars: 5 },
      { id: 2, name: 'Nina', text: 'Actionable and motivating sessions every week.', stars: 5 },
    ],
  },
  {
    id: 'm2',
    name: 'Daniel Park',
    title: 'Staff Engineer at Nebula',
    skills: ['System Design', 'Backend', 'Interview Prep'],
    rating: 4.8,
    experience: 10,
    sessions: 375,
    price: 85,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    bio: 'I mentor engineers on architecture decisions, technical communication, and role transitions.',
    availability: ['Tue 7:00 PM', 'Thu 9:00 AM', 'Sat 10:00 AM'],
    reviews: [{ id: 1, name: 'Mia', text: 'My design interview confidence improved a lot.', stars: 5 }],
  },
  {
    id: 'm3',
    name: 'Aisha Rahman',
    title: 'Growth Marketing Director',
    skills: ['Growth', 'Go-to-Market', 'Brand'],
    rating: 4.7,
    experience: 9,
    sessions: 290,
    price: 78,
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80',
    bio: 'I help marketers build experimentation systems and clear GTM plans that scale.',
    availability: ['Mon 5:00 PM', 'Wed 10:30 AM', 'Sun 1:30 PM'],
    reviews: [{ id: 1, name: 'Leo', text: 'My campaign planning went from reactive to strategic.', stars: 5 }],
  },
]

export const testimonials = [
  {
    id: 1,
    quote: 'MentorConnect helped me find a mentor who completely transformed my product roadmap process.',
    author: 'Elena Rodriguez',
    role: 'Product Manager',
  },
  {
    id: 2,
    quote: 'Scheduling and follow-up are effortless. I now track goals and progress from one dashboard.',
    author: 'Marcus Lee',
    role: 'Software Engineer',
  },
]

export const faqs = [
  { q: 'How do I choose a mentor?', a: 'Use filters by skill, rating, and experience, then compare profile details.' },
  { q: 'Can I reschedule sessions?', a: 'Yes. Sessions can be rescheduled from your dashboard at any time.' },
  { q: 'Is there progress tracking?', a: 'Yes. Each session can be linked to goals with visual progress charts.' },
]

export const userDashboardData = {
  upcoming: [
    { id: 's1', mentor: 'Sophia Bennett', date: 'Mar 03, 2026', time: '10:00 AM', topic: 'Roadmap Clarity' },
    { id: 's2', mentor: 'Daniel Park', date: 'Mar 05, 2026', time: '07:00 PM', topic: 'System Design Deep Dive' },
  ],
  history: [
    { id: 'h1', mentor: 'Aisha Rahman', date: 'Feb 18, 2026', topic: 'Funnel Metrics Review', outcome: 'Completed' },
    { id: 'h2', mentor: 'Sophia Bennett', date: 'Feb 11, 2026', topic: 'Career Positioning', outcome: 'Completed' },
  ],
  notifications: [
    { id: 'n1', text: 'Session reminder: Product strategy with Sophia in 24 hours.' },
    { id: 'n2', text: 'New review request for your recent session with Daniel.' },
  ],
  weeklyProgress: [
    { week: 'W1', hours: 2 },
    { week: 'W2', hours: 4 },
    { week: 'W3', hours: 3 },
    { week: 'W4', hours: 6 },
    { week: 'W5', hours: 5 },
  ],
  goals: [
    { name: 'Career', value: 45 },
    { name: 'Technical', value: 35 },
    { name: 'Leadership', value: 20 },
  ],
}

export const adminDashboardData = {
  stats: [
    { id: 'a1', label: 'Active Mentors', value: 124 },
    { id: 'a2', label: 'Active Mentees', value: 820 },
    { id: 'a3', label: 'Sessions This Month', value: 1480 },
    { id: 'a4', label: 'Match Success', value: '92%' },
  ],
  analytics: [
    { name: 'Week 1', sessions: 280 },
    { name: 'Week 2', sessions: 320 },
    { name: 'Week 3', sessions: 410 },
    { name: 'Week 4', sessions: 470 },
  ],
  mentorTable: [
    { id: 'm1', name: 'Sophia Bennett', skill: 'Product Strategy', rating: 4.9, sessions: 56 },
    { id: 'm2', name: 'Daniel Park', skill: 'System Design', rating: 4.8, sessions: 49 },
    { id: 'm3', name: 'Aisha Rahman', skill: 'Growth', rating: 4.7, sessions: 42 },
  ],
}
