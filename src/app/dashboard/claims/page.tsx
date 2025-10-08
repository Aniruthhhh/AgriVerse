'use client'

import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import ClaimsList from '@/components/claims/ClaimsList'
import ClaimForm from '@/components/claims/ClaimForm'

export default function ClaimsPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'list' | 'new'>('list')

  useEffect(() => {
    if (!loading && !user) {
      const allowLocal = process.env.NEXT_PUBLIC_LOCAL_PROFILE_FALLBACK === 'true'
      const hasDemo = typeof window !== 'undefined' && !!window.localStorage.getItem('agriverse_profile_demo-user-id')
      if (!allowLocal && !hasDemo) {
        router.push('/')
      }
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading claims...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('list')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'list'
                  ? 'border-green-500 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              All Claims
            </button>
            <button
              onClick={() => setActiveTab('new')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'new'
                  ? 'border-green-500 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              File New Claim
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'list' ? <ClaimsList /> : <ClaimForm />}
      </div>
    </DashboardLayout>
  )
}

