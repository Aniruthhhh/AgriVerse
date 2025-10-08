'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { 
  PlusIcon,
  ChatBubbleLeftRightIcon,
  DocumentTextIcon,
  MapIcon,
  CameraIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline'

interface QuickAction {
  id: string
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  color: string
  bgColor: string
  href: string
}

const quickActions: QuickAction[] = [
  {
    id: '1',
    title: 'Add New Farm',
    description: 'Register a new farm location',
    icon: PlusIcon,
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    href: '/dashboard/farms/new'
  },
  {
    id: '2',
    title: 'AI Assistant',
    description: 'Get farming advice',
    icon: ChatBubbleLeftRightIcon,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    href: '/dashboard/chat'
  },
  {
    id: '3',
    title: 'File Claim',
    description: 'Submit insurance claim',
    icon: DocumentTextIcon,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
    href: '/dashboard/claims/new'
  },
  {
    id: '4',
    title: 'Farm Map',
    description: 'View farm locations',
    icon: MapIcon,
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
    href: '/dashboard/map'
  },
  {
    id: '5',
    title: 'Take Photo',
    description: 'Document farm conditions',
    icon: CameraIcon,
    color: 'text-pink-600',
    bgColor: 'bg-pink-100',
    href: '/dashboard/camera'
  },
  {
    id: '6',
    title: 'Analytics',
    description: 'View detailed reports',
    icon: ChartBarIcon,
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-100',
    href: '/dashboard/analytics'
  }
]

export default function QuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="bg-white rounded-xl shadow-sm p-6"
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
      
      <div className="grid grid-cols-2 gap-3">
        {quickActions.map((action, index) => (
          <motion.a
            key={action.id}
            href={action.href}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`${action.bgColor} rounded-lg p-4 hover:shadow-md transition-all duration-200 group cursor-pointer`}
          >
            <div className="flex flex-col items-center text-center space-y-2">
              <div className={`p-2 rounded-lg ${action.bgColor} group-hover:scale-110 transition-transform duration-200`}>
                <action.icon className={`h-6 w-6 ${action.color}`} />
              </div>
              <div>
                <h4 className={`text-sm font-semibold ${action.color} group-hover:text-opacity-80`}>
                  {action.title}
                </h4>
                <p className="text-xs text-gray-600 mt-1">
                  {action.description}
                </p>
              </div>
            </div>
          </motion.a>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <h4 className="text-sm font-semibold text-gray-900 mb-3">Recent Activity</h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-3 text-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-gray-600">Irrigation completed in North Field</span>
            <span className="text-gray-400 text-xs">2h ago</span>
          </div>
          <div className="flex items-center space-x-3 text-sm">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-gray-600">New sensor data received</span>
            <span className="text-gray-400 text-xs">4h ago</span>
          </div>
          <div className="flex items-center space-x-3 text-sm">
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
            <span className="text-gray-600">Claim #1234 approved</span>
            <span className="text-gray-400 text-xs">1d ago</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

