export interface User {
  email: string
  name: string
  id?: string
}

/**
 * Get current authenticated user from localStorage
 */
export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null

  const email = localStorage.getItem("userEmail")
  const name = localStorage.getItem("userName")
  const token = localStorage.getItem("authToken")

  if (!token || !email) return null

  return { email, name: name || "User" }
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false
  return !!localStorage.getItem("authToken")
}

/**
 * Set user after authentication
 */
export function setUser(user: User, token: string) {
  if (typeof window === "undefined") return

  localStorage.setItem("authToken", token)
  localStorage.setItem("userEmail", user.email)
  localStorage.setItem("userName", user.name)
}

/**
 * Logout user
 */
export function logout() {
  if (typeof window === "undefined") return

  localStorage.removeItem("authToken")
  localStorage.removeItem("userEmail")
  localStorage.removeItem("userName")
}

/**
 * Get auth token
 */
export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem("authToken")
}
