'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
  MapIcon,
  CalendarIcon,
  ChartBarIcon,
  CloudIcon,
  SunIcon,
  BeakerIcon
} from '@heroicons/react/24/outline'

interface FarmData {
  id: string
  name: string
  location: string
  size: number
  cropType: string
  plantingDate: string
  healthScore: number
  weather: {
    temperature: number
    humidity: number
    rainfall: number
  }
}

const mockFarms: FarmData[] = [
  {
    id: '1',
    name: 'North Field',
    location: 'Tamil Nadu, India',
    size: 12.5,
    cropType: 'Rice',
    plantingDate: '2024-01-15',
    healthScore: 87,
    weather: {
      temperature: 28,
      humidity: 65,
      rainfall: 15
    }
  },
  {
    id: '2',
    name: 'South Field',
    location: 'Tamil Nadu, India',
    size: 8.3,
    cropType: 'Wheat',
    plantingDate: '2024-02-01',
    healthScore: 92,
    weather: {
      temperature: 26,
      humidity: 70,
      rainfall: 8
    }
  },
  {
    id: '3',
    name: 'East Field',
    location: 'Tamil Nadu, India',
    size: 15.2,
    cropType: 'Corn',
    plantingDate: '2024-01-20',
    healthScore: 78,
    weather: {
      temperature: 30,
      humidity: 60,
      rainfall: 22
    }
  }
]

export default function FarmOverview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="bg-white rounded-xl shadow-sm p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Farm Overview</h2>
        <button className="text-green-600 hover:text-green-700 text-sm font-medium">
          View All Farms
        </button>
      </div>

      <div className="space-y-4">
        {mockFarms.map((farm, index) => (
          <motion.div
            key={farm.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{farm.name}</h3>
                  <div className="flex items-center space-x-1">
                    <MapIcon className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{farm.location}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Crop Type</p>
                    <p className="font-semibold text-gray-900">{farm.cropType}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Size</p>
                    <p className="font-semibold text-gray-900">{farm.size} acres</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Health Score</p>
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${
                        farm.healthScore >= 80 ? 'bg-green-500' : 
                        farm.healthScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}></div>
                      <span className="font-semibold text-gray-900">{farm.healthScore}%</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-600">Planted</p>
                    <p className="font-semibold text-gray-900">
                      {new Date(farm.plantingDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Weather Info */}
              <div className="ml-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <SunIcon className="h-4 w-4 text-yellow-500" />
                    <span className="text-gray-900">{farm.weather.temperature}°C</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <BeakerIcon className="h-4 w-4 text-blue-500" />
                    <span className="text-gray-900">{farm.weather.humidity}%</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <CloudIcon className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-900">{farm.weather.rainfall}mm</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                <span>Growth Progress</span>
                <span>65% Complete</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full transition-all duration-1000"
                  style={{ width: '65%' }}
                ></div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-gray-200">
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600">3</div>
          <div className="text-sm text-gray-600">Active Farms</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">36</div>
          <div className="text-sm text-gray-600">Total Acres</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-600">85.7%</div>
          <div className="text-sm text-gray-600">Avg Health</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-orange-600">₹2.4L</div>
          <div className="text-sm text-gray-600">Est. Revenue</div>
        </div>
      </div>
    </motion.div>
  )
}
