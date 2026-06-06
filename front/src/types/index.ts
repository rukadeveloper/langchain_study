// Shared TypeScript interfaces and types

export type ApiResponse<T> = {
  data: T
  error: string | null
  status: number
}

// Auth Types
export interface User {
  id: string
  email: string
  user_metadata?: Record<string, any>
}

export interface Session {
  access_token: string
  refresh_token: string
  expires_in: number
  expires_at: number
  token_type: string
  user: User
}

export interface AuthResponse {
  user: User | null
  session: Session | null
  error: string | null
}

export interface AuthContextType {
  user: User | null
  isLoading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signInWithSSO: (provider: 'google' | 'github') => Promise<void>
  signOut: () => Promise<void>
}

// Review Types
export interface Review {
  id: string
  user_id: string
  product_name: string
  title: string
  content: string
  rating: number
  source: string
  created_at: string
  updated_at: string
}

export interface CreateReviewInput {
  product_name: string
  title: string
  content: string
  rating: number
  source?: string
}
