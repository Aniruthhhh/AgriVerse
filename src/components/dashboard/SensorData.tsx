'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts'
import {
  BeakerIcon,
  SunIcon,
  CloudIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline'
import { sampleSensorData } from '@/lib/sampleData'

// Using imported `sampleSensorData` directly

const sensorStats = [
  {
    name: 'Soil Moisture',
    value: '68%',
    change: '+3%',
    trend: 'up',
    icon: BeakerIcon,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100'
  },
  {
    name: 'Temperature',
    value: '26°C',
    change: '+2°C',
    trend: 'up',
    icon: SunIcon,
    color: 'text-orange-600',
    bgColor: 'bg-orange-100'
  },
  {
    name: 'Humidity',
    value: '62%',
    change: '-5%',
    trend: 'down',
    icon: CloudIcon,
    color: 'text-gray-600',
    bgColor: 'bg-gray-100'
  },
  {
    name: 'pH Level',
    value: '6.9',
    change: '+0.1',
    trend: 'up',
    icon: ChartBarIcon,
    color: 'text-green-600',
    bgColor: 'bg-green-100'
  }
]

export default function SensorData() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="bg-white rounded-xl shadow-sm p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Sensor Data</h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">Last updated: 2 minutes ago</span>
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        </div>
      </div>

      {/* Sensor Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {sensorStats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`${stat.bgColor} rounded-lg p-4`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.name}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                <p className={`text-xs ${
                  stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change} from yesterday
                </p>
              </div>
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Soil Moisture Chart */}
        <div>
          <h3 className="text-md font-semibold text-gray-900 mb-4">Soil Moisture Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sampleSensorData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip 
                  formatter={(value: number) => [`${value}%`, 'Soil Moisture']}
                  labelFormatter={(label) => `Time: ${label}`}
                />
                <Area 
                  type="monotone" 
                  dataKey="soilMoisture" 
                  stroke="#3B82F6" 
                  fill="#3B82F6" 
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Temperature & Humidity Chart */}
        <div>
          <h3 className="text-md font-semibold text-gray-900 mb-4">Temperature & Humidity</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sampleSensorData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip 
                  formatter={(value: number, name: string) => [
                    `${value}${name === 'temperature' ? '°C' : '%'}`, 
                    name === 'temperature' ? 'Temperature' : 'Humidity'
                  ]}
                  labelFormatter={(label) => `Time: ${label}`}
                />
                <Line 
                  yAxisId="left"
                  type="monotone" 
                  dataKey="temperature" 
                  stroke="#F59E0B" 
                  strokeWidth={2}
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="humidity" 
                  stroke="#6B7280" 
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Real-time Status */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">All sensors online</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Data sync active</span>
            </div>
          </div>
          <button className="text-sm text-green-600 hover:text-green-700 font-medium">
            View Detailed Analytics
          </button>
        </div>
      </div>
    </motion.div>
  )
}
