'use client'

import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import { 
  BellIcon,
  EnvelopeIcon,
  PhoneIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline'
import { trackEvent } from '@/lib/analytics'

interface Notification {
  id: string
  type: 'sms' | 'email' | 'push'
  category: 'alert' | 'info' | 'success' | 'warning'
  title: string
  message: string
  timestamp: string
  isRead: boolean
  farmName?: string
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'sms',
    category: 'alert',
    title: 'Low Soil Moisture Alert',
    message: 'Soil moisture levels in North Field are below 40%. Consider irrigation immediately.',
    timestamp: '2024-01-27T10:30:00Z',
    isRead: false,
    farmName: 'North Field'
  },
  {
    id: '2',
    type: 'email',
    category: 'success',
    title: 'Claim Approved',
    message: 'Your insurance claim CLM-2024-001 has been approved. Settlement amount: ₹45,000',
    timestamp: '2024-01-27T09:15:00Z',
    isRead: false
  },
  {
    id: '3',
    type: 'push',
    category: 'warning',
    title: 'Pest Detection',
    message: 'Potential pest activity detected in South Field. Please check your crops.',
    timestamp: '2024-01-27T08:45:00Z',
    isRead: true,
    farmName: 'South Field'
  },
  {
    id: '4',
    type: 'email',
    category: 'info',
    title: 'Weather Update',
    message: 'Heavy rainfall expected in your area in the next 24 hours. Prepare drainage systems.',
    timestamp: '2024-01-26T18:20:00Z',
    isRead: true
  },
  {
    id: '5',
    type: 'sms',
    category: 'success',
    title: 'Irrigation Complete',
    message: 'Automated irrigation system has completed watering cycle in East Field.',
    timestamp: '2024-01-26T16:30:00Z',
    isRead: true,
    farmName: 'East Field'
  }
]

const categoryConfig = {
  alert: {
    color: 'text-red-600',
    bgColor: 'bg-red-100',
    icon: ExclamationTriangleIcon
  },
  info: {
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    icon: InformationCircleIcon
  },
  success: {
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    icon: CheckCircleIcon
  },
  warning: {
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100',
    icon: ExclamationTriangleIcon
  }
}

const typeConfig = {
  sms: {
    icon: PhoneIcon,
    color: 'text-green-600',
    label: 'SMS'
  },
  email: {
    icon: EnvelopeIcon,
    color: 'text-blue-600',
    label: 'Email'
  },
  push: {
    icon: BellIcon,
    color: 'text-purple-600',
    label: 'Push'
  }
}

export default function NotificationsPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [selectedFilter, setSelectedFilter] = useState<string>('all')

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
          <p className="text-gray-600">Loading notifications...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const filteredNotifications = selectedFilter === 'all' 
    ? notifications 
    : notifications.filter(notification => notification.category === selectedFilter)

  const unreadCount = notifications.filter(n => !n.isRead).length

  const markAsRead = (id: string) => {
    trackEvent('notification_mark_read', { id })
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, isRead: true }
          : notification
      )
    )
  }

  const markAllAsRead = () => {
    trackEvent('notification_mark_all_read', { count: notifications.length })
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, isRead: true }))
    )
  }

  const deleteNotification = (id: string) => {
    trackEvent('notification_delete', { id })
    setNotifications(prev => prev.filter(notification => notification.id !== id))
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    if (diffInHours < 48) return 'Yesterday'
    return date.toLocaleDateString()
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
            <p className="text-gray-600">Stay updated with your farm activities and alerts</p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors duration-200"
            >
              Mark All as Read
            </button>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total</p>
                <p className="text-2xl font-bold text-gray-900">{notifications.length}</p>
              </div>
              <BellIcon className="h-8 w-8 text-gray-400" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Unread</p>
                <p className="text-2xl font-bold text-red-600">{unreadCount}</p>
              </div>
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">SMS</p>
                <p className="text-2xl font-bold text-green-600">
                  {notifications.filter(n => n.type === 'sms').length}
                </p>
              </div>
              <PhoneIcon className="h-8 w-8 text-green-400" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="text-2xl font-bold text-blue-600">
                  {notifications.filter(n => n.type === 'email').length}
                </p>
              </div>
              <EnvelopeIcon className="h-8 w-8 text-blue-400" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-700">Filter by category:</span>
            <div className="flex space-x-2">
              <button
                onClick={() => setSelectedFilter('all')}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors duration-200 ${
                  selectedFilter === 'all'
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              {Object.entries(categoryConfig).map(([category, config]) => (
                <button
                  key={category}
                  onClick={() => setSelectedFilter(category)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors duration-200 ${
                    selectedFilter === category
                      ? `${config.bgColor} ${config.color}`
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {filteredNotifications.map((notification, index) => {
            const categoryCfg = categoryConfig[notification.category as keyof typeof categoryConfig]
            const typeCfg = typeConfig[notification.type as keyof typeof typeConfig]
            const Icon = categoryCfg.icon
            const TypeIcon = typeCfg.icon

            return (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`bg-white rounded-lg shadow-sm p-4 border-l-4 ${
                  notification.isRead ? 'border-gray-200' : 'border-green-500'
                } ${!notification.isRead ? 'ring-2 ring-green-100' : ''}`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${categoryCfg.bgColor}`}>
                    <Icon className={`h-5 w-5 ${categoryCfg.color}`} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className={`text-sm font-semibold ${
                        notification.isRead ? 'text-gray-900' : 'text-gray-900'
                      }`}>
                        {notification.title}
                      </h3>
                      <div className="flex items-center space-x-2">
                        <div className={`flex items-center space-x-1 text-xs ${typeCfg.color}`}>
                          <TypeIcon className="h-3 w-3" />
                          <span>{typeCfg.label}</span>
                        </div>
                        {!notification.isRead && (
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        )}
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span>{formatTimestamp(notification.timestamp)}</span>
                        {notification.farmName && (
                          <span>• {notification.farmName}</span>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {!notification.isRead && (
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="text-green-600 hover:text-green-700 text-xs font-medium"
                          >
                            Mark as read
                          </button>
                        )}
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="text-red-500 hover:text-red-700 text-xs font-medium"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {filteredNotifications.length === 0 && (
          <div className="text-center py-12">
            <BellIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications found</h3>
            <p className="text-gray-500">
              {selectedFilter === 'all' 
                ? 'You don\'t have any notifications yet.' 
                : `No ${selectedFilter} notifications found.`
              }
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

