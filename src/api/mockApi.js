import { adminDashboardData, faqs, mentors, testimonials, userDashboardData } from '../data/mockData'

const delay = (ms = 700) => new Promise((resolve) => setTimeout(resolve, ms))

export const mockApi = {
  async getLandingData() {
    await delay()
    return { testimonials, faqs, featuredMentors: mentors.slice(0, 3) }
  },

  async getMentors(filters = {}) {
    await delay()
    const { query = '', skill = 'all', rating = 'all', experience = 'all' } = filters
    return mentors.filter((mentor) => {
      const matchesQuery =
        mentor.name.toLowerCase().includes(query.toLowerCase()) ||
        mentor.title.toLowerCase().includes(query.toLowerCase())
      const matchesSkill = skill === 'all' || mentor.skills.includes(skill)
      const matchesRating = rating === 'all' || mentor.rating >= Number(rating)
      const matchesExperience = experience === 'all' || mentor.experience >= Number(experience)
      return matchesQuery && matchesSkill && matchesRating && matchesExperience
    })
  },

  async getMentorById(id) {
    await delay()
    return mentors.find((mentor) => mentor.id === id)
  },

  async getUserDashboard() {
    await delay()
    return userDashboardData
  },

  async getAdminDashboard() {
    await delay()
    return adminDashboardData
  },
}
