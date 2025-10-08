'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline'

interface FarmHealthScoreProps {
  score?: number
  trend?: 'up' | 'down' | 'stable'
  alerts?: number
}

export default function FarmHealthScore({ 
  score = 87, 
  trend = 'up', 
  alerts = 2 
}: FarmHealthScoreProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500'
    if (score >= 60) return 'text-yellow-500'
    return 'text-red-500'
  }

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-500'
    if (score >= 60) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const getScoreDescription = (score: number) => {
    if (score >= 80) return 'Excellent'
    if (score >= 60) return 'Good'
    if (score >= 40) return 'Fair'
    return 'Poor'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-xl shadow-sm p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Farm Health Score</h2>
        <div className="flex items-center space-x-2">
          {alerts > 0 && (
            <div className="flex items-center text-orange-600 bg-orange-50 px-3 py-1 rounded-full text-sm">
              <ExclamationTriangleIcon className="h-4 w-4 mr-1" />
              {alerts} Alert{alerts > 1 ? 's' : ''}
            </div>
          )}
          {alerts === 0 && (
            <div className="flex items-center text-green-600 bg-green-50 px-3 py-1 rounded-full text-sm">
              <CheckCircleIcon className="h-4 w-4 mr-1" />
              All Good
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          {/* Circular Progress */}
          <div className="relative">
            <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-gray-200"
              />
              {/* Progress circle */}
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 40}`}
                strokeDashoffset={`${2 * Math.PI * 40 * (1 - score / 100)}`}
                className={`${getScoreColor(score)} transition-all duration-1000 ease-out`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-2xl font-bold ${getScoreColor(score)}`}>
                {score}
              </span>
            </div>
          </div>

          {/* Score Details */}
          <div className="space-y-2">
            <div>
              <p className="text-sm text-gray-600">Overall Health</p>
              <p className={`text-lg font-semibold ${getScoreColor(score)}`}>
                {getScoreDescription(score)}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              {trend === 'up' && (
                <>
                  <ArrowTrendingUpIcon className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-green-600">+5% from last week</span>
                </>
              )}
              {trend === 'down' && (
                <>
                  <ArrowTrendingDownIcon className="h-4 w-4 text-red-500" />
                  <span className="text-sm text-red-600">-2% from last week</span>
                </>
              )}
              {trend === 'stable' && (
                <span className="text-sm text-gray-600">No change from last week</span>
              )}
            </div>
          </div>
        </div>

        {/* Health Indicators */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className={`w-3 h-3 rounded-full mx-auto mb-2 ${getScoreBgColor(85)}`}></div>
            <p className="text-xs text-gray-600">Soil Quality</p>
            <p className="text-sm font-semibold text-gray-900">85%</p>
          </div>
          <div className="text-center">
            <div className={`w-3 h-3 rounded-full mx-auto mb-2 ${getScoreBgColor(92)}`}></div>
            <p className="text-xs text-gray-600">Crop Health</p>
            <p className="text-sm font-semibold text-gray-900">92%</p>
          </div>
          <div className="text-center">
            <div className={`w-3 h-3 rounded-full mx-auto mb-2 ${getScoreBgColor(78)}`}></div>
            <p className="text-xs text-gray-600">Moisture</p>
            <p className="text-sm font-semibold text-gray-900">78%</p>
          </div>
          <div className="text-center">
            <div className={`w-3 h-3 rounded-full mx-auto mb-2 ${getScoreBgColor(88)}`}></div>
            <p className="text-xs text-gray-600">Pest Control</p>
            <p className="text-sm font-semibold text-gray-900">88%</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
