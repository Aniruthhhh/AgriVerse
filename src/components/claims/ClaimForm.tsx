'use client'

import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { 
  CameraIcon,
  DocumentIcon,
  MapPinIcon,
  CalendarIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline'
import { toast } from 'react-hot-toast'

const claimSchema = z.object({
  farmId: z.string().min(1, 'Please select a farm'),
  claimType: z.enum(['crop_damage', 'weather_damage', 'pest_damage', 'disease_damage']),
  damageDate: z.string().min(1, 'Please select damage date'),
  damageDescription: z.string().min(10, 'Description must be at least 10 characters'),
  estimatedLoss: z.number().min(0, 'Loss amount must be positive'),
  location: z.string().min(1, 'Please provide location details'),
  contactNumber: z.string().min(10, 'Please provide valid contact number'),
})

type ClaimFormData = z.infer<typeof claimSchema>

const claimTypes = [
  { value: 'crop_damage', label: 'Crop Damage', description: 'Physical damage to crops' },
  { value: 'weather_damage', label: 'Weather Damage', description: 'Damage due to weather conditions' },
  { value: 'pest_damage', label: 'Pest Damage', description: 'Damage caused by pests' },
  { value: 'disease_damage', label: 'Disease Damage', description: 'Damage due to plant diseases' },
]

const mockFarms = [
  { id: '1', name: 'North Field', location: 'Tamil Nadu, India' },
  { id: '2', name: 'South Field', location: 'Tamil Nadu, India' },
  { id: '3', name: 'East Field', location: 'Tamil Nadu, India' },
]

export default function ClaimForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue
  } = useForm<ClaimFormData>({
    resolver: zodResolver(claimSchema),
  })

  const selectedClaimType = watch('claimType')

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setUploadedFiles(prev => [...prev, ...files])
    toast.success(`${files.length} file(s) uploaded successfully`)
  }

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const onSubmit = async (data: ClaimFormData) => {
    setIsSubmitting(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Generate claim ID
      const claimId = `CLM-${Date.now()}`
      
      toast.success(`Claim submitted successfully! Claim ID: ${claimId}`)
      
      // Reset form
      setValue('farmId', '')
      setValue('claimType', 'crop_damage')
      setValue('damageDate', '')
      setValue('damageDescription', '')
      setValue('estimatedLoss', 0)
      setValue('location', '')
      setValue('contactNumber', '')
      setUploadedFiles([])
      
    } catch (error) {
      toast.error('Failed to submit claim. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto"
    >
      <div className="bg-white rounded-xl shadow-sm p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">File Insurance Claim</h1>
          <p className="text-gray-600">
            Submit your claim with detailed information and supporting documents for faster processing.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Farm Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Farm *
            </label>
            <select
              {...register('farmId')}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">Choose a farm</option>
              {mockFarms.map(farm => (
                <option key={farm.id} value={farm.id}>
                  {farm.name} - {farm.location}
                </option>
              ))}
            </select>
            {errors.farmId && (
              <p className="mt-1 text-sm text-red-600">{errors.farmId.message}</p>
            )}
          </div>

          {/* Claim Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Type of Damage *
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {claimTypes.map((type) => (
                <label
                  key={type.value}
                  className={`relative flex items-start p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                    selectedClaimType === type.value
                      ? 'border-green-500 bg-green-50 ring-2 ring-green-200'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <input
                    type="radio"
                    value={type.value}
                    {...register('claimType')}
                    className="sr-only"
                  />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900">{type.label}</div>
                    <div className="text-sm text-gray-500">{type.description}</div>
                  </div>
                  {selectedClaimType === type.value && (
                    <div className="absolute top-2 right-2">
                      <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    </div>
                  )}
                </label>
              ))}
            </div>
            {errors.claimType && (
              <p className="mt-1 text-sm text-red-600">{errors.claimType.message}</p>
            )}
          </div>

          {/* Damage Date and Location */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date of Damage *
              </label>
              <div className="relative">
                <CalendarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="date"
                  {...register('damageDate')}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              {errors.damageDate && (
                <p className="mt-1 text-sm text-red-600">{errors.damageDate.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Estimated Loss (₹) *
              </label>
              <input
                type="number"
                {...register('estimatedLoss', { valueAsNumber: true })}
                placeholder="Enter estimated loss amount"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              {errors.estimatedLoss && (
                <p className="mt-1 text-sm text-red-600">{errors.estimatedLoss.message}</p>
              )}
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Damage Location *
            </label>
            <div className="relative">
              <MapPinIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                {...register('location')}
                placeholder="Enter specific location of damage"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            {errors.location && (
              <p className="mt-1 text-sm text-red-600">{errors.location.message}</p>
            )}
          </div>

          {/* Contact Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Contact Number *
            </label>
            <input
              type="tel"
              {...register('contactNumber')}
              placeholder="Enter your contact number"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            {errors.contactNumber && (
              <p className="mt-1 text-sm text-red-600">{errors.contactNumber.message}</p>
            )}
          </div>

          {/* Damage Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Detailed Description *
            </label>
            <textarea
              {...register('damageDescription')}
              rows={4}
              placeholder="Provide detailed description of the damage, including extent, cause, and impact on crops..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
            />
            {errors.damageDescription && (
              <p className="mt-1 text-sm text-red-600">{errors.damageDescription.message}</p>
            )}
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Supporting Documents
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors duration-200">
              <CameraIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <div className="space-y-2">
                <label htmlFor="file-upload" className="cursor-pointer">
                  <span className="text-green-600 hover:text-green-700 font-medium">
                    Upload photos and documents
                  </span>
                  <input
                    id="file-upload"
                    type="file"
                    multiple
                    accept="image/*,.pdf,.doc,.docx"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
                <p className="text-sm text-gray-500">
                  PNG, JPG, PDF, DOC up to 10MB each
                </p>
              </div>
            </div>

            {/* Uploaded Files */}
            {uploadedFiles.length > 0 && (
              <div className="mt-4 space-y-2">
                {uploadedFiles.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <DocumentIcon className="h-5 w-5 text-gray-400" />
                      <span className="text-sm text-gray-900">{file.name}</span>
                      <span className="text-xs text-gray-500">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Important Notice */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500 mt-0.5" />
              <div className="text-sm text-yellow-800">
                <p className="font-medium mb-1">Important Notice:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Claims are typically processed within 7-10 business days</li>
                  <li>Provide accurate information to avoid delays</li>
                  <li>Keep all supporting documents for verification</li>
                  <li>You will receive updates via SMS and email</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              Save as Draft
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-8 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Submitting...</span>
                </>
              ) : (
                <span>Submit Claim</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  )
}

