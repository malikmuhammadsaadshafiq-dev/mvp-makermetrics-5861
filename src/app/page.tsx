'use client'

import { useState, useEffect } from 'react'
import { ProjectCard } from '@/components/ProjectCard'
import { DashboardStats } from '@/components/DashboardStats'
import { Toast } from '@/components/Toast'
import { Skeleton } from '@/components/Skeleton'
import { askAI } from '@/lib/ai'
import { Search, Plus, Download, Moon, Sun, User, Settings, Home, LayoutDashboard, Sparkles } from 'lucide-react'

interface Project {
  id: string
  name: string
  description: string
  stripeMrr: number
  githubCommits: number
  githubReleases: number
  lastCommitDate: string
  createdAt: string
  healthScore: number
  trend: 'up' | 'down' | 'stable'
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'settings'>('home')
  const [projects, setProjects] = useState<Project[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'date' | 'mrr' | 'health'>('date')
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  const [darkMode, setDarkMode] = useState(false)
  const [userName, setUserName] = useState('Alex Rivera')
  const [aiLoading, setAiLoading] = useState(false)
  
  const [formData, setFormData] = useState({ name: '', description: '', mrr: '' })
  const [formErrors, setFormErrors] = useState<{[key: string]: string}>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)

  const initialProjects: Project[] = [
    {
      id: '1',
      name: 'AnalyticsPro',
      description: 'Privacy-focused analytics platform for indie developers with real-time dashboards and GDPR compliance built-in. Tracks user behavior without compromising personal data using edge computing.',
      stripeMrr: 2840,
      githubCommits: 156,
      githubReleases: 12,
      lastCommitDate: '2024-03-15',
      createdAt: '2023-08-20',
      healthScore: 92,
      trend: 'up'
    },
    {
      id: '2',
      name: 'NotionFlow',
      description: 'Workflow automation tool that bridges Notion workspaces with external APIs. Enables complex automations without coding through a visual builder interface and webhook integrations.',
      stripeMrr: 4150,
      githubCommits: 234,
      githubReleases: 18,
      lastCommitDate: '2024-03-14',
      createdAt: '2023-06-12',
      healthScore: 96,
      trend: 'up'
    },
    {
      id: '3',
      name: 'MailCraft',
      description: 'Email template builder specifically designed for SaaS companies with React components. Features drag-and-drop editing, A/B testing frameworks, and seamless Stripe integration for billing emails.',
      stripeMrr: 1890,
      githubCommits: 89,
      githubReleases: 7,
      lastCommitDate: '2024-03-12',
      createdAt: '2023-09-05',
      healthScore: 78,
      trend: 'stable'
    },
    {
      id: '4',
      name: 'CodeSnap',
      description: 'Beautiful code screenshot tool with syntax highlighting for 50+ languages. Supports custom themes, watermarks, and direct sharing to Twitter and Slack with optimized image generation.',
      stripeMrr: 920,
      githubCommits: 45,
      githubReleases: 4,
      lastCommitDate: '2024-03-10',
      createdAt: '2024-01-15',
      healthScore: 65,
      trend: 'up'
    },
    {
      id: '5',
      name: 'FinanceKit',
      description: 'Personal finance API for developers to build budgeting apps. Connects to 12,000+ banks, categorizes transactions using machine learning, and provides real-time webhook notifications.',
      stripeMrr: 3450,
      githubCommits: 312,
      githubReleases: 24,
      lastCommitDate: '2024-03-15',
      createdAt: '2023-04-22',
      healthScore: 94,
      trend: 'up'
    },
    {
      id: '6',
      name: 'TaskMaster',
      description: 'Minimalist task management application for remote teams with async communication features. Includes time tracking, Pomodoro timers, and weekly productivity reports with team insights.',
      stripeMrr: 780,
      githubCommits: 67,
      githubReleases: 5,
      lastCommitDate: '2024-03-08',
      createdAt: '2023-11-30',
      healthScore: 71,
      trend: 'down'
    },
    {
      id: '7',
      name: 'APIMonitor',
      description: 'Uptime monitoring service specifically for REST and GraphQL APIs. Provides detailed latency metrics, failure analysis, and status page generation with custom domain support.',
      stripeMrr: 2100,
      githubCommits: 178,
      githubReleases: 15,
      lastCommitDate: '2024-03-13',
      createdAt: '2023-07-18',
      healthScore: 88,
      trend: 'up'
    },
    {
      id: '8',
      name: 'DocuGen',
      description: 'Automated documentation generator that parses code comments and generates beautiful static sites. Supports OpenAPI specs, Markdown, and custom themes with full-text search capabilities.',
      stripeMrr: 1340,
      githubCommits: 123,
      githubReleases: 9,
      lastCommitDate: '2024-03-11',
      createdAt: '2023-10-08',
      healthScore: 82,
      trend: 'stable'
    },
    {
      id: '9',
      name: 'DesignHub',
      description: 'Asset management platform for design teams with version control for Figma files. Includes approval workflows, asset library organization, and developer handoff tools with CSS generation.',
      stripeMrr: 5600,
      githubCommits: 267,
      githubReleases: 21,
      lastCommitDate: '2024-03-15',
      createdAt: '2023-05-14',
      healthScore: 98,
      trend: 'up'
    },
    {
      id: '10',
      name: 'DevPortfolio',
      description: 'Portfolio builder for software developers with GitHub integration. Automatically imports repositories, displays contribution graphs, and generates PDF resumes from LinkedIn data.',
      stripeMrr: 650,
      githubCommits: 34,
      githubReleases: 3,
      lastCommitDate: '2024-03-05',
      createdAt: '2024-02-01',
      healthScore: 58,
      trend: 'stable'
    },
    {
      id: '11',
      name: 'StripeSync',
      description: 'Data synchronization tool that replicates Stripe data to PostgreSQL warehouses in real-time. Enables SQL analytics on billing data without hitting Stripe API rate limits.',
      stripeMrr: 3200,
      githubCommits: 198,
      githubReleases: 16,
      lastCommitDate: '2024-03-14',
      createdAt: '2023-08-02',
      healthScore: 91,
      trend: 'up'
    },
    {
      id: '12',
      name: 'GitMetrics',
      description: 'GitHub analytics platform for open source maintainers. Tracks contributor growth, issue resolution times, and community health scores with automated reporting for stakeholders.',
      stripeMrr: 1100,
      githubCommits: 76,
      githubReleases: 6,
      lastCommitDate: '2024-03-09',
      createdAt: '2023-12-20',
      healthScore: 74,
      trend: 'down'
    }
  ]

  useEffect(() => {
    const saved = localStorage.getItem('makermetrics-projects')
    const savedDark = localStorage.getItem('makermetrics-darkmode')
    const savedName = localStorage.getItem('makermetrics-username')
    
    if (saved) {
      try {
        setProjects(JSON.parse(saved))
      } catch {
        setProjects(initialProjects)
      }
    } else {
      setProjects(initialProjects)
    }
    
    if (savedDark) setDarkMode(JSON.parse(savedDark))
    if (savedName) setUserName(savedName)
    
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    localStorage.setItem('makermetrics-projects', JSON.stringify(projects))
  }, [projects])

  useEffect(() => {
    localStorage.setItem('makermetrics-darkmode', JSON.stringify(darkMode))
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  useEffect(() => {
    localStorage.setItem('makermetrics-username', userName)
  }, [userName])

  const validateForm = () => {
    const errors: {[key: string]: string} = {}
    if (!formData.name.trim()) errors.name = 'Project name is required'
    if (!formData.description.trim()) errors.description = 'Description is required'
    if (!formData.mrr.trim()) {
      errors.mrr = 'MRR is required'
    } else if (isNaN(parseInt(formData.mrr)) || parseInt(formData.mrr) < 0) {
      errors.mrr = 'MRR must be a positive number'
    }
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    
    setIsSubmitting(true)
    
    setTimeout(() => {
      const newProject: Project = {
        id: Date.now().toString(),
        name: formData.name,
        description: formData.description,
        stripeMrr: parseInt(formData.mrr),
        githubCommits: Math.floor(Math.random() * 150) + 20,
        githubReleases: Math.floor(Math.random() * 15) + 1,
        lastCommitDate: new Date().toISOString().split('T')[0],
        createdAt: new Date().toISOString().split('T')[0],
        healthScore: Math.floor(Math.random() * 25) + 70,
        trend: Math.random() > 0.6 ? 'up' : Math.random() > 0.5 ? 'stable' : 'down'
      }
      
      setProjects(prev => [newProject, ...prev])
      setFormData({ name: '', description: '', mrr: '' })
      setFormErrors({})
      setIsSubmitting(false)
      setShowAddForm(false)
      setToast({ message: 'Project added successfully', type: 'success' })
      setTimeout(() => setToast(null), 3000)
    }, 600)
  }

  const handleDelete = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id))
    setToast({ message: 'Project removed successfully', type: 'success' })
    setTimeout(() => setToast(null), 3000)
  }

  const handleExport = async () => {
    const data = JSON.stringify(projects, null, 2)
    await navigator.clipboard.writeText(data)
    setToast({ message: 'Data exported to clipboard', type: 'success' })
    setTimeout(() => setToast(null), 3000)
  }

  const generateInsights = async () => {
    setAiLoading(true)
    try {
      const prompt = `Analyze these indie hacker projects and provide 3 specific recommendations to improve MRR based on the correlation between GitHub activity and revenue: ${JSON.stringify(projects.slice(0, 5))}`
      await askAI(prompt, 'You are a business analyst specializing in SaaS metrics and developer productivity.')
      setToast({ message: 'AI insights generated', type: 'success' })
    } catch {
      setToast({ message: 'Failed to generate insights', type: 'error' })
    } finally {
      setAiLoading(false)
      setTimeout(() => setToast(null), 3000)
    }
  }

  const filteredProjects = projects
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                 p.description.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'mrr') return b.stripeMrr - a.stripeMrr
      if (sortBy === 'health') return b.healthScore - a.healthScore
      return new Date(b.lastCommitDate).getTime() - new Date(a.lastCommitDate).getTime()
    })

  const totalMrr = projects.reduce((sum, p) => sum + p.stripeMrr, 0)
  const avgHealth = projects.length ? Math.round(projects.reduce((sum, p) => sum + p.healthScore, 0) / projects.length) : 0
  const velocityScore = Math.min(100, Math.round(projects.reduce((sum, p) => sum + p.githubCommits, 0) / 20))

  if (loading) return <Skeleton />

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#0F0F0F]">
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-[#1A1A1A]/80 backdrop-blur-md border-b border-gray-200 dark:border-[#404040] h-14">
        <div className="max-w-6xl mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">MakerMetrics</h1>
            <div className="hidden sm:flex items-center gap-1">
              <button
                onClick={() => setActiveTab('home')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'home' 
                    ? 'bg-orange-50 text-[#f97316] dark:bg-orange-900/20' 
                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-[#262626]'
                }`}
              >
                <Home className="w-4 h-4" />
                Projects
              </button>
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'dashboard' 
                    ? 'bg-orange-50 text-[#f97316] dark:bg-orange-900/20' 
                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-[#262626]'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'settings' 
                    ? 'bg-orange-50 text-[#f97316] dark:bg-orange-900/20' 
                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-[#262626]'
                }`}
              >
                <Settings className="w-4 h-4" />
                Settings
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={generateInsights}
              disabled={aiLoading}
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-400 to-rose-400 hover:from-orange-500 hover:to-rose-500 text-white text-sm font-medium rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Sparkles className="w-4 h-4" />
              {aiLoading ? 'Analyzing...' : 'AI Insights'}
            </button>
            <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-rose-400 rounded-full flex items-center justify-center text-white text-sm font-medium">
              {userName.charAt(0)}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {activeTab === 'home' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="relative w-full sm:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search projects by name or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 h-9 bg-white dark:bg-[#1A1A1A] border border-gray-200 dark:border-[#404040] rounded-lg text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-900/30 transition-all"
                />
              </div>
              <div className="flex items-center gap-3">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'date' | 'mrr' | 'health')}
                  className="h-9 px-3 bg-white dark:bg-[#1A1A1A] border border-gray-200 dark:border-[#404040] rounded-lg text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:border-[#f97316]"
                >
                  <option value="date">Sort by Date</option>
                  <option value="mrr">Sort by MRR</option>
                  <option value="health">Sort by Health</option>
                </select>
                <button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="flex items-center gap-2 px-4 h-9 bg-gradient-to-r from-orange-400 to-rose-400 hover:from-orange-500 hover:to-rose-500 text-white text-sm font-medium rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  Add Project
                </button>
              </div>
            </div>

            {showAddForm && (
              <div className="bg-white dark:bg-[#1A1A1A] rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,.06)] border border-gray-100 dark:border-[#404040] p-6 animate-in fade-in slide-in-from-top-2 duration-200">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Add New Project</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Project Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="e.g., TaskMaster Pro"
                      className={`w-full px-3 h-9 rounded-lg border text-sm transition-colors ${
                        formErrors.name 
                          ? 'border-[var(--color-error)] focus:border-[var(--color-error)] focus:ring-2 focus:ring-red-100' 
                          : 'border-gray-200 dark:border-[#404040] focus:border-[#f97316] focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-900/30'
                      } bg-transparent text-gray-900 dark:text-white focus:outline-none`}
                    />
                    {formErrors.name && <p className="mt-1.5 text-sm text-[var(--color-error)]">{formErrors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      placeholder="e.g., A productivity tool for remote teams with time tracking and async standups"
                      rows={3}
                      className={`w-full px-3 py-2 rounded-lg border text-sm resize-none transition-colors ${
                        formErrors.description 
                          ? 'border-[var(--color-error)] focus:border-[var(--color-error)]' 
                          : 'border-gray-200 dark:border-[#404040] focus:border-[#f97316]'
                      } bg-transparent text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-900/30`}
                    />
                    {formErrors.description && <p className="mt-1.5 text-sm text-[var(--color-error)]">{formErrors.description}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Monthly Recurring Revenue (USD)</label>
                    <input
                      type="number"
                      value={formData.mrr}
                      onChange={(e) => setFormData({...formData, mrr: e.target.value})}
                      placeholder="e.g., 2500"
                      className={`w-full px-3 h-9 rounded-lg border text-sm transition-colors ${
                        formErrors.mrr 
                          ? 'border-[var(--color-error)] focus:border-[var(--color-error)]' 
                          : 'border-gray-200 dark:border-[#404040] focus:border-[#f97316]'
                      } bg-transparent text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-900/30`}
                    />
                    {formErrors.mrr && <p className="mt-1.5 text-sm text-[var(--color-error)]">{formErrors.mrr}</p>}
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 h-9 bg-gradient-to-r from-orange-400 to-rose-400 hover:from-orange-500 hover:to-rose-500 text-white text-sm font-medium rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    >
                      {isSubmitting ? 'Saving...' : 'Save Project'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddForm(false)
                        setFormData({ name: '', description: '', mrr: '' })
                        setFormErrors({})
                      }}
                      className="px-4 h-9 text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {filteredProjects.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-[#262626] rounded-2xl flex items-center justify-center">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No projects found</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-sm mx-auto">Get started by adding your first project to track metrics and correlations.</p>
                <button
                  onClick={() => setShowAddForm(true)}
                  className="inline-flex items-center gap-2 px-6 h-10 bg-gradient-to-r from-orange-400 to-rose-400 hover:from-orange-500 hover:to-rose-500 text-white text-sm font-medium rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  Add your first project
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project, index) => (
                  <div 
                    key={project.id} 
                    style={{ animationDelay: `${index * 50}ms` }}
                    className="animate-in fade-in slide-in-from-bottom-2 duration-300"
                  >
                    <ProjectCard project={project} onDelete={handleDelete} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <DashboardStats 
            stats={{ 
              totalMrr, 
              avgHealth, 
              projectCount: projects.length, 
              velocityScore 
            }} 
          />
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl space-y-6">
            <div className="bg-white dark:bg-[#1A1A1A] rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,.06)] border border-gray-100 dark:border-[#404040] p-8">
              <div className="flex items-center gap-3 mb-6">
                <User className="w-5 h-5 text-[#f97316]" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Profile Settings</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Display Name</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="e.g., Sarah Chen"
                    className="w-full px-3 h-9 rounded-lg border border-gray-200 dark:border-[#404040] bg-transparent text-gray-900 dark:text-white focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-900/30 transition-all"
                  />
                </div>
                
                <div className="flex items-center justify-between py-4 border-t border-gray-100 dark:border-[#404040]">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 dark:text-white">Dark Mode</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Toggle between light and dark themes</p>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      darkMode ? 'bg-[#f97316]' : 'bg-gray-200 dark:bg-[#404040]'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        darkMode ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-[#1A1A1A] rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,.06)] border border-gray-100 dark:border-[#404040] p-8">
              <div className="flex items-center gap-3 mb-6">
                <Download className="w-5 h-5 text-[#f97316]" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Data Export</h2>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Download all your project data including metrics, revenue history, and correlation analysis as a JSON file.
              </p>
              <button
                onClick={handleExport}
                className="flex items-center gap-2 px-6 h-10 bg-gradient-to-r from-orange-400 to-rose-400 hover:from-orange-500 hover:to-rose-500 text-white text-sm font-medium rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <Download className="w-4 h-4" />
                Export to Clipboard
              </button>
            </div>
          </div>
        )}
      </main>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}