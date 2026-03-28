import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import { authService } from '../services/api'

interface AuthContextData {
  isAuthenticated: boolean
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => void
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(
    () => localStorage.getItem('@findafriend:token')
  )

  async function signIn(email: string, password: string) {
    const { data } = await authService.login(email, password)
    localStorage.setItem('@findafriend:token', data.token)
    setToken(data.token)
  }

  function signOut() {
    localStorage.removeItem('@findafriend:token')
    setToken(null)
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated: !!token, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext)
