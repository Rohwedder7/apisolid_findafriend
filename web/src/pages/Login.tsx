import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Logo } from '../components/ui/Logo'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { PetsIllustration } from '../components/pets/PetsIllustration'
import { useAuth } from '../contexts/AuthContext'

export function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signIn(email, password)
      navigate('/org/pets/new')
    } catch {
      setError('E-mail ou senha inválidos.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="flex gap-16 items-center w-full max-w-4xl">
        {/* Left card — red */}
        <div className="w-[488px] flex-shrink-0 bg-[#f15156] rounded-[20px] p-10 flex flex-col items-center justify-between" style={{ height: 661 }}>
          <Logo color="white" size="lg" />
          <PetsIllustration className="w-full" />
        </div>

        {/* Right — form */}
        <div className="flex-1">
          <h1 className="text-[#0d3b66] font-extrabold mb-8" style={{ fontSize: 54, fontFamily: 'Nunito', fontWeight: 800 }}>
            Boas-vindas!
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <Input
              label="Email"
              type="email"
              placeholder="nome@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Senha"
              type="password"
              placeholder="••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && (
              <p className="text-red-500 text-sm font-semibold">{error}</p>
            )}

            <Button
              type="submit"
              variant="secondary"
              size="lg"
              loading={loading}
              className="w-full mt-2 font-bold"
              style={{ fontFamily: 'Nunito', fontWeight: 800 }}
            >
              Login
            </Button>

            <Link
              to="/register"
              className="text-center text-[#0d3b66] font-bold text-lg py-4 rounded-[20px] border-2 border-[#ebf2f5] hover:bg-[#f5f8fa] transition-colors"
            >
              Cadastrar minha organização
            </Link>
          </form>
        </div>
      </div>
    </div>
  )
}
