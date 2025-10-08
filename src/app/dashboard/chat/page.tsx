'use client'

import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import ChatBot from '@/components/chat/ChatBot'

export default function ChatPage() {
  const { user, loading } = useAuth()
  const router = useRouter()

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
          <p className="text-gray-600">Loading chat...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <DashboardLayout>
      <div className="h-[calc(100vh-8rem)]">
        <ChatBot />
      </div>
    </DashboardLayout>
  )
}

