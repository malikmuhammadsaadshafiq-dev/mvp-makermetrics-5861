'use client'

export function Skeleton() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#0F0F0F] p-8">
      <div className="max-w-6xl mx-auto">
        <div className="h-8 w-48 bg-gray-200 dark:bg-[#262626] rounded-lg animate-pulse mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-[#1A1A1A] rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,.06)] border border-gray-100 dark:border-[#404040] p-6 h-64">
              <div className="h-6 w-3/4 bg-gray-200 dark:bg-[#262626] rounded-lg animate-pulse mb-4" />
              <div className="h-4 w-full bg-gray-100 dark:bg-[#333] rounded-lg animate-pulse mb-2" />
              <div className="h-4 w-2/3 bg-gray-100 dark:bg-[#333] rounded-lg animate-pulse mb-6" />
              <div className="flex gap-4 mb-4">
                <div className="h-8 w-16 bg-gray-100 dark:bg-[#333] rounded-lg animate-pulse" />
                <div className="h-8 w-16 bg-gray-100 dark:bg-[#333] rounded-lg animate-pulse" />
                <div className="h-8 w-16 bg-gray-100 dark:bg-[#333] rounded-lg animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}