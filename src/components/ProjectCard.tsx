'use client'

import { useState } from 'react'
import { TrendingUp, TrendingDown, Minus, GitCommit, GitTag, DollarSign, Trash2 } from 'lucide-react'

interface Project {
  id: string
  name: string
  description: string
  stripeMrr: number
  githubCommits: number
  githubReleases: number
  lastCommitDate: string
  healthScore: number
  trend: 'up' | 'down' | 'stable'
}

interface ProjectCardProps {
  project: Project
  onDelete: (id: string) => void
}

export function ProjectCard({ project, onDelete }: ProjectCardProps) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = () => {
    setIsDeleting(true)
    setTimeout(() => {
      onDelete(project.id)
    }, 200)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const TrendIcon = project.trend === 'up' ? TrendingUp : project.trend === 'down' ? TrendingDown : Minus
  const trendColor = project.trend === 'up' ? 'text-[var(--color-success)]' : project.trend === 'down' ? 'text-[var(--color-error)]' : 'text-[var(--text-tertiary)]'

  return (
    <div 
      className={`bg-white dark:bg-[#1A1A1A] rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,.06)] border border-gray-100 dark:border-[#404040] p-6 transition-all duration-200 hover:shadow-[0_8px_30px_rgba(0,0,0,.1)] hover:-translate-y-0.5 ${
        isDeleting ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{project.name}</h3>
          <div className="flex items-center gap-2">
            <TrendIcon className={`w-4 h-4 ${trendColor}`} />
            <span className={`text-sm font-medium ${trendColor}`}>
              {project.trend === 'up' ? 'Growing' : project.trend === 'down' ? 'Declining' : 'Stable'}
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(project.stripeMrr)}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">MRR</div>
        </div>
      </div>
      
      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6 line-clamp-2">{project.description}</p>
      
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="flex items-center gap-2">
          <GitCommit className="w-4 h-4 text-[var(--text-tertiary)]" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{project.githubCommits}</span>
        </div>
        <div className="flex items-center gap-2">
          <GitTag className="w-4 h-4 text-[var(--text-tertiary)]" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{project.githubReleases}</span>
        </div>
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-[var(--text-tertiary)]" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{project.healthScore}%</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-[#404040]">
        <span className="text-xs text-gray-500 dark:text-gray-400">Last commit: {project.lastCommitDate}</span>
        <button
          onClick={handleDelete}
          className="p-2 text-gray-400 hover:text-[var(--color-error)] hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
          aria-label="Delete project"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}