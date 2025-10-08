'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { 
  ExclamationTriangleIcon,
  ExclamationCircleIcon,
  InformationCircleIcon,
  CheckCircleIcon,
  XMarkIcon
} from '@heroicons/react/24/outline'

interface Alert {
  id: string
  type: 'warning' | 'error' | 'info' | 'success'
  title: string
  message: string
  timestamp: string
  farm: string
  isRead: boolean
}

const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'warning',
    title: 'Low Soil Moisture',
    message: 'Soil moisture levels are below optimal in North Field. Consider irrigation.',
    timestamp: '2 hours ago',
    farm: 'North Field',
    isRead: false
  },
  {
    id: '2',
    type: 'error',
    title: 'Pest Detection',
    message: 'Potential pest activity detected in South Field. Immediate action required.',
    timestamp: '4 hours ago',
    farm: 'South Field',
    isRead: false
  },
  {
    id: '3',
    type: 'info',
    title: 'Weather Alert',
    message: 'Heavy rainfall expected in the next 24 hours. Prepare drainage systems.',
    timestamp: '6 hours ago',
    farm: 'All Farms',
    isRead: true
  },
  {
    id: '4',
    type: 'success',
    title: 'Irrigation Complete',
    message: 'Automated irrigation system has completed watering cycle in East Field.',
    timestamp: '8 hours ago',
    farm: 'East Field',
    isRead: true
  }
]

export default function AlertsPanel() {
  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'warning':
        return <ExclamationTriangleIcon className="h-5 w-5 text-orange-500" />
      case 'error':
        return <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
      case 'info':
        return <InformationCircleIcon className="h-5 w-5 text-blue-500" />
      case 'success':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />
    }
  }

  const getAlertBgColor = (type: Alert['type']) => {
    switch (type) {
      case 'warning':
        return 'bg-orange-50 border-orange-200'
      case 'error':
        return 'bg-red-50 border-red-200'
      case 'info':
        return 'bg-blue-50 border-blue-200'
      case 'success':
        return 'bg-green-50 border-green-200'
    }
  }

  const unreadCount = mockAlerts.filter(alert => !alert.isRead).length

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="bg-white rounded-xl shadow-sm p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Alerts & Notifications</h3>
        {unreadCount > 0 && (
          <span className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
            {unreadCount}
          </span>
        )}
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {mockAlerts.map((alert, index) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`border rounded-lg p-3 ${getAlertBgColor(alert.type)} ${
              !alert.isRead ? 'ring-2 ring-opacity-50 ring-current' : ''
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-0.5">
                {getAlertIcon(alert.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className={`text-sm font-semibold ${
                    !alert.isRead ? 'text-gray-900' : 'text-gray-700'
                  }`}>
                    {alert.title}
                  </p>
                  {!alert.isRead && (
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  )}
                </div>
                <p className="text-sm text-gray-600 mt-1">{alert.message}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-gray-500">{alert.farm}</span>
                  <span className="text-xs text-gray-500">{alert.timestamp}</span>
                </div>
              </div>
              <button className="flex-shrink-0 text-gray-400 hover:text-gray-600">
                <XMarkIcon className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {mockAlerts.length === 0 && (
        <div className="text-center py-8">
          <CheckCircleIcon className="h-12 w-12 text-green-500 mx-auto mb-4" />
          <p className="text-gray-600">No alerts at the moment</p>
          <p className="text-sm text-gray-500">All systems are running smoothly</p>
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-gray-200">
        <button className="w-full text-center text-sm text-green-600 hover:text-green-700 font-medium">
          View All Alerts
        </button>
      </div>
    </motion.div>
  )
}

