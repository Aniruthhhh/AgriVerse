'use client'

import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import FarmOverview from '@/components/dashboard/FarmOverview'
import FarmHealthScore from '@/components/dashboard/FarmHealthScore'
import SensorData from '@/components/dashboard/SensorData'
import AlertsPanel from '@/components/dashboard/AlertsPanel'
import QuickActions from '@/components/dashboard/QuickActions'

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      // If local fallback is enabled or demo creds used earlier, allow staying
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
          <p className="text-gray-600">Loading dashboard...</p>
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
        {/* Welcome Header */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome back, {user.name}!
          </h1>
          <p className="text-gray-600">
            Here&apos;s what&apos;s happening with your farms today.
          </p>
        </div>

        {/* Farm Health Score */}
        <FarmHealthScore />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Farm Overview */}
          <div className="lg:col-span-2">
            <FarmOverview />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <AlertsPanel />
            <QuickActions />
          </div>
        </div>

        {/* Sensor Data */}
        <SensorData />
      </div>
    </DashboardLayout>
  )
}

