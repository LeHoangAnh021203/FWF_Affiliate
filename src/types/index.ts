// Common types for the application

export type UserTier = "Đồng" | "Bạc" | "Vàng"

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  createdAt: string
  tier?: UserTier
  isAdmin?: boolean
}

export interface AuthSession {
  token: string
  user: User
}

export interface LoginPayload {
  email: string
  password: string
}

export interface SignupPayload {
  name: string
  email: string
  password: string
  socialMediaLinks: string[]
  emailVerificationToken?: string
}

export interface PendingUser extends User {
  password: string
  socialMediaLinks: string[]
  status: "pending" | "approved" | "rejected" | "banned"
  rejectionReason?: string
  emailVerified?: boolean
}

export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}
