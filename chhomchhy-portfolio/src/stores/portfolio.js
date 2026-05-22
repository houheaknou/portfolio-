import { defineStore } from 'pinia'
import { ref } from 'vue'

export const usePortfolioStore = defineStore('portfolio', () => {

  /* ── Profile ──────────────────────────────────────────── */
  const profile = ref({
    name: 'Chhom Chhy',
    role: 'MEP Quantity Surveyor',
    tagline:
      'Delivering accurate cost analysis, BOQ preparation, and efficient project solutions for mechanical, electrical, and plumbing systems.',
    email: 'chhomchhy@email.com',
    phone: '+855 12 345 678',
    linkedin: 'https://linkedin.com/in/chhomchhy',
    location: 'Phnom Penh, Cambodia',
    cvUrl: '/cv.pdf',
  })

  /* ── Hero stats ───────────────────────────────────────── */
  const heroStats = ref([
    { value: '5+',  label: 'Years Experience',   icon: '📅' },
    { value: '50+', label: 'Completed Projects',  icon: '🏗️' },
    { value: '30+', label: 'Successful Tenders',  icon: '📋' },
  ])

  /* ── Skills ───────────────────────────────────────────── */
  const skills = ref([
    {
      category: 'MEP Quantity Surveying',
      icon: '📐',
      accentClass: 'from-blue-500/20 to-cyan-500/20',
      items: [
        { name: 'Quantity Takeoff',      level: 95 },
        { name: 'BOQ Preparation',       level: 92 },
        { name: 'Cost Estimation',       level: 90 },
        { name: 'Tender Documentation',  level: 88 },
        { name: 'Cost Control',          level: 87 },
        { name: 'Material Takeoff',      level: 93 },
        { name: 'Project Budgeting',     level: 88 },
        { name: 'Variation Claims',      level: 85 },
      ],
    },
    {
      category: 'Engineering Knowledge',
      icon: '⚙️',
      accentClass: 'from-violet-500/20 to-purple-500/20',
      items: [
        { name: 'Mechanical Systems',        level: 88 },
        { name: 'Electrical Systems',        level: 85 },
        { name: 'Plumbing Systems',          level: 90 },
        { name: 'HVAC Systems',             level: 83 },
        { name: 'Fire Protection Systems',   level: 80 },
      ],
    },
    {
      category: 'Software & Tools',
      icon: '🖥️',
      accentClass: 'from-emerald-500/20 to-teal-500/20',
      items: [
        { name: 'AutoCAD',          level: 90 },
        { name: 'Revit',            level: 82 },
        { name: 'Microsoft Excel',  level: 95 },
        { name: 'PlanSwift',        level: 85 },
        { name: 'Bluebeam',         level: 80 },
        { name: 'Primavera P6',     level: 75 },
      ],
    },
    {
      category: 'Soft Skills',
      icon: '🤝',
      accentClass: 'from-orange-500/20 to-amber-500/20',
      items: [
        { name: 'Communication',        level: 92 },
        { name: 'Problem Solving',      level: 90 },
        { name: 'Team Collaboration',   level: 93 },
        { name: 'Time Management',      level: 88 },
        { name: 'Project Coordination', level: 87 },
      ],
    },
  ])

  /* ── Services ─────────────────────────────────────────── */
  const services = ref([
    {
      icon: '📏',
      title: 'MEP Quantity Takeoff',
      desc: 'Accurate and detailed quantity measurements for mechanical, electrical, and plumbing systems from drawings and BIM models.',
      gradient: 'from-blue-500/15 to-cyan-500/15',
      iconBg: 'from-blue-500 to-cyan-500',
    },
    {
      icon: '💰',
      title: 'Cost Estimation & Budgeting',
      desc: 'Comprehensive cost estimation and project budgeting services to ensure financial control throughout the entire project lifecycle.',
      gradient: 'from-violet-500/15 to-purple-500/15',
      iconBg: 'from-violet-500 to-purple-500',
    },
    {
      icon: '📋',
      title: 'BOQ Preparation',
      desc: 'Professional Bill of Quantities preparation aligned with project specifications, standards, and procurement requirements.',
      gradient: 'from-emerald-500/15 to-teal-500/15',
      iconBg: 'from-emerald-500 to-teal-500',
    },
    {
      icon: '📄',
      title: 'Tender Documentation',
      desc: 'Complete tender package preparation including pricing schedules, specifications, and compliance documentation for competitive bids.',
      gradient: 'from-orange-500/15 to-amber-500/15',
      iconBg: 'from-orange-500 to-amber-500',
    },
    {
      icon: '📊',
      title: 'Project Cost Control',
      desc: 'Ongoing cost monitoring, variation tracking, and budget management to keep your projects on time and within financial targets.',
      gradient: 'from-pink-500/15 to-rose-500/15',
      iconBg: 'from-pink-500 to-rose-500',
    },
    {
      icon: '🏗️',
      title: 'Construction Coordination',
      desc: 'MEP coordination with contractors, consultants, and site teams to ensure smooth project execution and on-time delivery.',
      gradient: 'from-sky-500/15 to-blue-500/15',
      iconBg: 'from-sky-500 to-blue-500',
    },
  ])

  /* ── Projects ─────────────────────────────────────────── */
  const projects = ref([
    {
      id: 1,
      title: 'Commercial Building MEP Estimation',
      desc: 'Full MEP cost estimation for a 15-story commercial office building including complete quantity takeoff, HVAC cost estimation, electrical load analysis, and plumbing material calculation.',
      tags: ['HVAC', 'Electrical', 'Plumbing', 'AutoCAD'],
      icon: '🏢',
      color: 'from-blue-500 to-cyan-600',
      features: [
        'Complete quantity takeoff',
        'HVAC cost estimation',
        'Electrical load analysis',
        'Plumbing material calculation',
      ],
    },
    {
      id: 2,
      title: 'High-Rise Residential Project',
      desc: 'Comprehensive BOQ preparation and tender cost analysis for a 25-floor residential tower with full MEP coordination and project budgeting for all building systems.',
      tags: ['BOQ', 'Tender', 'MEP', 'Revit'],
      icon: '🏗️',
      color: 'from-violet-500 to-purple-600',
      features: [
        'BOQ preparation',
        'Tender cost analysis',
        'MEP coordination',
        'Project budgeting',
      ],
    },
    {
      id: 3,
      title: 'Industrial Factory Project',
      desc: 'MEP cost analysis for a large-scale industrial facility covering fire protection estimation, mechanical system costing, material tracking, and comprehensive cost reporting.',
      tags: ['Fire Protection', 'Mechanical', 'PlanSwift', 'Excel'],
      icon: '🏭',
      color: 'from-orange-500 to-red-600',
      features: [
        'Fire protection estimation',
        'Mechanical system costing',
        'Material tracking',
        'Cost reporting',
      ],
    },
  ])

  /* ── Experience ───────────────────────────────────────── */
  const experience = ref([
    {
      year: '2023 – Present',
      role: 'MEP Quantity Surveyor',
      company: 'Construction Consultancy Firm',
      location: 'Phnom Penh, Cambodia',
      desc: 'Leading MEP quantity surveying for commercial and residential projects. Responsible for complete BOQ preparation, cost estimation, and tender documentation across multiple concurrent projects.',
      achievements: [
        'Delivered accurate BOQs for 15+ major projects',
        'Reduced estimation errors by 30% through process improvements',
        'Led MEP coordination for high-rise tower developments',
      ],
      tags: ['BOQ', 'AutoCAD', 'Revit', 'Cost Control'],
    },
    {
      year: '2021 – 2023',
      role: 'Junior Quantity Surveyor',
      company: 'Engineering & Construction Group',
      location: 'Phnom Penh, Cambodia',
      desc: 'Assisted senior surveyors in quantity takeoff, material tracking, and cost estimation. Developed strong expertise in MEP systems costing and tender documentation preparation.',
      achievements: [
        'Completed quantity takeoffs for 20+ projects',
        'Gained proficiency in PlanSwift and Bluebeam',
        'Supported tender submissions totaling $5M+',
      ],
      tags: ['Quantity Takeoff', 'PlanSwift', 'Excel', 'Tender'],
    },
    {
      year: '2020 – 2021',
      role: 'QS Trainee',
      company: 'MEP Contracting Company',
      location: 'Phnom Penh, Cambodia',
      desc: 'Hands-on training in MEP systems, site supervision, and foundational quantity surveying principles. Mastered AutoCAD, Excel-based estimating, and construction documentation workflows.',
      achievements: [
        'Completed intensive MEP systems training program',
        'Mastered AutoCAD for engineering drawing interpretation',
        'Actively supported on-site coordination activities',
      ],
      tags: ['AutoCAD', 'MEP Systems', 'Training', 'Site Work'],
    },
  ])

  /* ── Certificates ─────────────────────────────────────── */
  const certificates = ref([
    {
      title: 'AutoCAD Certification',
      issuer: 'Autodesk',
      year: '2022',
      icon: '📐',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Revit MEP Certification',
      issuer: 'Autodesk',
      year: '2023',
      icon: '🏗️',
      color: 'from-violet-500 to-purple-500',
    },
    {
      title: 'Quantity Surveying Training',
      issuer: 'RICS Accredited',
      year: '2022',
      icon: '🏆',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      title: 'Construction Safety Training',
      issuer: 'Safety Institute',
      year: '2021',
      icon: '🦺',
      color: 'from-orange-500 to-amber-500',
    },
  ])

  return {
    profile, heroStats, skills, services, projects, experience, certificates,
  }
})
