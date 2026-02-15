'use client'

import { TrendingUp, Activity, GitCommit, DollarSign } from 'lucide-react'

interface Stats {
  totalMrr: number
  avgHealth: number
  projectCount: number
  velocityScore: number
}

interface DashboardStatsProps {
  stats: Stats
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-[#1A1A1A] rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,.06)] border border-gray-100 dark:border-[#404040] p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Total MRR</span>
            <DollarSign className="w-5 h-5 text-[#f97316]" />
          </div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{formatCurrency(stats.totalMrr)}</div>
          <div className="text-sm text-[var(--color-success)] font-medium">+12% from last month</div>
        </div>
        
        <div className="bg-white dark:bg-[#1A1A1A] rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,.06)] border border-gray-100 dark:border-[#404040] p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Health Score</span>
            <Activity className="w-5 h-5 text-[#f97316]" />
          </div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stats.avgHealth}%</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Average across {stats.projectCount} projects</div>
        </div>
        
        <div className="bg-white dark:bg-[#1A1A1A] rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,.06)] border border-gray-100 dark:border-[#404040] p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Velocity</span>
            <GitCommit className="w-5 h-5 text-[#f97316]" />
          </div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stats.velocityScore}</div>
          <div className="text-sm text-[var(--color-success)] font-medium">High activity</div>
        </div>
        
        <div className="bg-white dark:bg-[#1A1A1A] rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,.06)] border border-gray-100 dark:border-[#404040] p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Projects</span>
            <TrendingUp className="w-5 h-5 text-[#f97316]" />
          </div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stats.projectCount}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Active repositories</div>
        </div>
      </div>
      
      <div className="bg-white dark:bg-[#1A1A1A] rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,.06)] border border-gray-100 dark:border-[#404040] p-8">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Correlation Insights</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
          Your shipping velocity strongly correlates with revenue growth. Projects with 10+ commits per week show 23% higher MRR growth rates. Consider increasing release frequency for underperforming repositories.
        </p>
        <div className="flex items-center gap-2 text-sm text-[#f97316] font-medium">
          <span>View detailed analysis</span>
          <span>→</span>
        </div>
      </div>
    </div>
  )
}