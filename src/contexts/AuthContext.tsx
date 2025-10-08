'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { User as SupabaseUser } from '@supabase/supabase-js'
import { getSupabase, User } from '@/lib/supabase'

interface AuthContextType {
  user: User | null
  supabaseUser: SupabaseUser | null
  loading: boolean
  signUp: (email: string, password: string, name: string, role: 'farmer' | 'enterprise' | 'insurer') => Promise<void>
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
  updateProfile: (updates: Partial<User>) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [supabaseUser, setSupabaseUser] = useState<SupabaseUser | null>(null)
  const [loading, setLoading] = useState(true)
  const allowLocalFallback = process.env.NEXT_PUBLIC_LOCAL_PROFILE_FALLBACK === 'true'

  useEffect(() => {
    // Get initial session
    const supabase = getSupabase()
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSupabaseUser(session?.user ?? null)
      if (session?.user) {
        fetchUserProfile(session.user.id, session.user.email || undefined)
      } else {
        setLoading(false)
      }
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSupabaseUser(session?.user ?? null)
        if (session?.user) {
          await fetchUserProfile(session.user.id, session.user.email || undefined)
        } else {
          setUser(null)
          setLoading(false)
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const fetchUserProfile = async (userId: string, emailFallback?: string) => {
    try {
      const supabase = getSupabase()
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single()

      if (error || !data) {
        if (allowLocalFallback) {
          const local = typeof window !== 'undefined' 
            ? window.localStorage.getItem(`agriverse_profile_${userId}`)
            : null
          if (local) {
            setUser(JSON.parse(local))
          } else {
            setUser({
              id: userId,
              email: emailFallback || 'user@example.com',
              role: 'farmer',
              name: 'User',
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            })
          }
          setLoading(false)
          return
        }
        throw error || new Error('User profile not found')
      }

      setUser(data)
    } catch (error) {
      console.error('Error fetching user profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const signUp = async (email: string, password: string, name: string, role: 'farmer' | 'enterprise' | 'insurer') => {
    const supabase = getSupabase()
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) throw error

    if (data.user) {
      // Try to create user profile
      const { error: profileError } = await supabase
        .from('users')
        .insert({
          id: data.user.id,
          email,
          name,
          role,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })

      if (profileError) {
        if (allowLocalFallback) {
          const localProfile: User = {
            id: data.user.id,
            email,
            name,
            role,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          }
          if (typeof window !== 'undefined') {
            window.localStorage.setItem(`agriverse_profile_${data.user.id}`, JSON.stringify(localProfile))
          }
          console.warn('Profile insert failed; using local fallback.', profileError)
          setUser(localProfile)
        } else {
          throw profileError
        }
      }
    }
  }

  const signIn = async (email: string, password: string) => {
    // Demo bypass: allow fixed credentials to log in without confirmation/DB
    const demoEmail = process.env.NEXT_PUBLIC_DEMO_EMAIL
    const demoPassword = process.env.NEXT_PUBLIC_DEMO_PASSWORD
    if (demoEmail && demoPassword && email === demoEmail && password === demoPassword) {
      const demoUser: User = {
        id: 'demo-user-id',
        email: demoEmail,
        role: 'farmer',
        name: 'Demo User',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }
      setUser(demoUser)
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(`agriverse_profile_${demoUser.id}`, JSON.stringify(demoUser))
      }
      return
    }

    const supabase = getSupabase()
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) throw error
  }

  const signOut = async () => {
    const supabase = getSupabase()
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  }

  const updateProfile = async (updates: Partial<User>) => {
    if (!user) return

    const supabase = getSupabase()
    const { error } = await supabase
      .from('users')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', user.id)

    if (error) throw error

    setUser({ ...user, ...updates })
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(`agriverse_profile_${user.id}`, JSON.stringify({ ...user, ...updates }))
    }
  }

  const value = {
    user,
    supabaseUser,
    loading,
    signUp,
    signIn,
    signOut,
    updateProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

