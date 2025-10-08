'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { 
  MapPinIcon,
  EyeIcon,
  Cog6ToothIcon,
  PlusIcon,
  MinusIcon
} from '@heroicons/react/24/outline'

// Mock farm data with coordinates
const mockFarms = [
  {
    id: '1',
    name: 'North Field',
    location: 'Tamil Nadu, India',
    coordinates: [11.1271, 78.6569], // Salem, Tamil Nadu
    size: 12.5,
    cropType: 'Rice',
    healthScore: 87,
    status: 'healthy',
    lastUpdate: '2 hours ago'
  },
  {
    id: '2',
    name: 'South Field',
    location: 'Tamil Nadu, India',
    coordinates: [10.7905, 78.7047], // Trichy, Tamil Nadu
    size: 8.3,
    cropType: 'Wheat',
    healthScore: 92,
    status: 'healthy',
    lastUpdate: '1 hour ago'
  },
  {
    id: '3',
    name: 'East Field',
    location: 'Tamil Nadu, India',
    coordinates: [12.9716, 79.1580], // Chennai, Tamil Nadu
    size: 15.2,
    cropType: 'Corn',
    healthScore: 78,
    status: 'warning',
    lastUpdate: '30 minutes ago'
  }
]

const statusColors = {
  healthy: 'bg-green-500',
  warning: 'bg-yellow-500',
  critical: 'bg-red-500'
}

export default function FarmMap() {
  const mapRef = useRef<HTMLDivElement>(null)
  const [selectedFarm, setSelectedFarm] = useState<string | null>(null)
  const [mapLoaded, setMapLoaded] = useState(false)
  const [showNdvi, setShowNdvi] = useState(true)

  useEffect(() => {
    // Simulate map loading
    const timer = setTimeout(() => {
      setMapLoaded(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const getStatusColor = (status: string) => {
    return statusColors[status as keyof typeof statusColors] || 'bg-gray-500'
  }

  const getHealthScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="h-full flex flex-col">
      {/* Map Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Farm Locations</h2>
            <p className="text-sm text-gray-600">Monitor your farms across different locations</p>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200">
              <PlusIcon className="h-5 w-5" />
            </button>
            <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200">
              <MinusIcon className="h-5 w-5" />
            </button>
            <button className={`px-3 py-1 rounded-md text-sm ${showNdvi ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`} onClick={() => setShowNdvi(!showNdvi)}>
              NDVI Heatmap
            </button>
            <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200">
              <Cog6ToothIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex">
        {/* Map Area */}
        <div className="flex-1 relative">
          {!mapLoaded ? (
            <div className="h-full flex items-center justify-center bg-gray-100">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading map...</p>
              </div>
            </div>
          ) : (
            <div ref={mapRef} className="h-full bg-gradient-to-br from-green-100 to-green-200 relative overflow-hidden">
              {/* Mock Map Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-200 via-green-100 to-yellow-100 opacity-50"></div>
              {showNdvi && (
                <div className="absolute inset-0 pointer-events-none" style={{
                  background: 'radial-gradient(circle at 30% 40%, rgba(16,185,129,0.35), transparent 40%), radial-gradient(circle at 70% 60%, rgba(234,179,8,0.35), transparent 45%), radial-gradient(circle at 50% 80%, rgba(239,68,68,0.35), transparent 40%)'
                }} />
              )}
              
              {/* Farm Markers */}
              {mockFarms.map((farm, index) => (
                <motion.div
                  key={farm.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer ${
                    selectedFarm === farm.id ? 'z-20' : 'z-10'
                  }`}
                  style={{
                    left: `${20 + index * 25}%`,
                    top: `${30 + index * 15}%`
                  }}
                  onClick={() => setSelectedFarm(selectedFarm === farm.id ? null : farm.id)}
                >
                  <div className={`w-8 h-8 rounded-full ${getStatusColor(farm.status)} shadow-lg flex items-center justify-center text-white font-bold text-sm hover:scale-110 transition-transform duration-200`}>
                    {farm.name.charAt(0)}
                  </div>
                  
                  {/* Farm Info Popup */}
                  {selectedFarm === farm.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-xl p-4 min-w-64 z-30"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">{farm.name}</h3>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedFarm(null)
                          }}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          ×
                        </button>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center space-x-2">
                          <MapPinIcon className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600">{farm.location}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Size:</span>
                          <span className="font-medium">{farm.size} acres</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Crop:</span>
                          <span className="font-medium">{farm.cropType}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Health:</span>
                          <span className={`font-medium ${getHealthScoreColor(farm.healthScore)}`}>
                            {farm.healthScore}%
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Updated:</span>
                          <span className="text-gray-500">{farm.lastUpdate}</span>
                        </div>
                        <div className="pt-2 border-t border-gray-200">
                          <button className="w-full flex items-center justify-center space-x-2 text-green-600 hover:text-green-700 text-sm font-medium">
                            <EyeIcon className="h-4 w-4" />
                            <span>View Details</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}

              {/* Map Legend */}
              <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Legend</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                    <span className="text-gray-600">Healthy (80%+)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                    <span className="text-gray-600">Warning (60-79%)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                    <span className="text-gray-600">Critical (&lt;60%)</span>
                  </div>
                </div>
              </div>

              {/* Map Controls */}
              <div className="absolute top-4 right-4 space-y-2">
                <button className="bg-white rounded-lg shadow-lg p-2 hover:bg-gray-50 transition-colors duration-200">
                  <PlusIcon className="h-5 w-5 text-gray-600" />
                </button>
                <button className="bg-white rounded-lg shadow-lg p-2 hover:bg-gray-50 transition-colors duration-200">
                  <MinusIcon className="h-5 w-5 text-gray-600" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Farm List Sidebar */}
        <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Farm List</h3>
            <div className="space-y-3">
              {mockFarms.map((farm, index) => (
                <motion.div
                  key={farm.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                    selectedFarm === farm.id
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                  onClick={() => setSelectedFarm(selectedFarm === farm.id ? null : farm.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{farm.name}</h4>
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(farm.status)}`}></div>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div className="flex items-center space-x-2">
                      <MapPinIcon className="h-3 w-3" />
                      <span>{farm.location}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>{farm.cropType} • {farm.size} acres</span>
                      <span className={`font-medium ${getHealthScoreColor(farm.healthScore)}`}>
                        {farm.healthScore}%
                      </span>
                    </div>
                    <div className="text-xs text-gray-500">
                      Updated {farm.lastUpdate}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
