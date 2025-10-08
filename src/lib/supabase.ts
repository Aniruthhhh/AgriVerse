import { createClient, type SupabaseClient } from '@supabase/supabase-js'

let cachedClient: SupabaseClient | null = null

export function getSupabase(): SupabaseClient {
  if (cachedClient) return cachedClient

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  // During SSR/build, env may be absent. Avoid constructing the client until runtime.
  if (!supabaseUrl || !supabaseAnonKey) {
    if (typeof window === 'undefined') {
      // On the server (including prerender), return a thrower that fails only when used.
      // Consumers in this app call Supabase inside effects/handlers, so SSR won't execute them.
      throw new Error('Supabase environment variables are not set on the server.')
    }
    throw new Error('Supabase environment variables are missing. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY')
  }

  cachedClient = createClient(supabaseUrl, supabaseAnonKey)
  return cachedClient
}

// Database types
export interface User {
  id: string
  email: string
  role: 'farmer' | 'enterprise' | 'insurer'
  name: string
  phone?: string
  created_at: string
  updated_at: string
}

export interface Farm {
  id: string
  user_id: string
  name: string
  location: {
    lat: number
    lng: number
    address: string
  }
  size_acres: number
  crop_type: string
  planting_date: string
  health_score: number
  created_at: string
  updated_at: string
}

export interface SensorData {
  id: string
  farm_id: string
  sensor_type: 'soil_moisture' | 'temperature' | 'humidity' | 'ph' | 'ndvi'
  value: number
  unit: string
  timestamp: string
  location?: {
    lat: number
    lng: number
  }
}

export interface Alert {
  id: string
  farm_id: string
  type: 'moisture_low' | 'pest_detected' | 'disease_risk' | 'weather_warning'
  severity: 'low' | 'medium' | 'high' | 'critical'
  message: string
  is_read: boolean
  created_at: string
}

export interface InsuranceClaim {
  id: string
  farm_id: string
  user_id: string
  claim_type: 'crop_damage' | 'weather_damage' | 'pest_damage' | 'disease_damage'
  status: 'pending' | 'approved' | 'rejected' | 'under_review'
  damage_percentage: number
  estimated_loss: number
  description: string
  evidence_files: string[]
  created_at: string
  updated_at: string
}

