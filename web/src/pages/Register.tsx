import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Logo } from '../components/ui/Logo'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { PetsIllustration } from '../components/pets/PetsIllustration'
import { authService } from '../services/api'

export function Register() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    name: '', email: '', zip_code: '', address: '',
    whatsapp: '', password: '', confirmPassword: '',
    city: '', state: 'PE',
  })

  function set(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirmPassword) {
      setError('As senhas não coincidem.')
      return
    }
    setLoading(true)
    try {
      await authService.register({
        name: form.name,
        email: form.email,
        password: form.password,
        whatsapp: form.whatsapp,
        address: form.address,
        city: form.city,
        state: form.state,
        zip_code: form.zip_code,
        latitude: -8.0476,
        longitude: -34.877,
      })
      navigate('/login')
    } catch (err) {
      const error = err as { response?: { data?: { message?: string } } }
      const msg = error?.response?.data?.message
      setError(msg === 'E-mail already registered.' ? 'E-mail já cadastrado.' : 'Erro ao cadastrar. Verifique os dados.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 py-12">
      <div className="flex gap-16 items-start w-full max-w-5xl">
        {/* Left card — red */}
        <div className="w-[488px] flex-shrink-0 bg-[#f15156] rounded-[20px] p-10 flex flex-col items-center justify-between sticky top-12" style={{ height: 661 }}>
          <Logo color="white" size="lg" />
          <PetsIllustration className="w-full" />
        </div>

        {/* Right — form */}
        <div className="flex-1">
          <h1 className="text-[#0d3b66] font-extrabold mb-8" style={{ fontSize: 54, fontFamily: 'Nunito', fontWeight: 800, lineHeight: '1.1' }}>
            Cadastre sua organização
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <Input
              label="Nome do responsável"
              placeholder="Antônio Bandeira"
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              required
            />
            <Input
              label="Email"
              type="email"
              placeholder="nome@email.com"
              value={form.email}
              onChange={(e) => set('email', e.target.value)}
              required
            />
            <Input
              label="CEP"
              placeholder="13254-000"
              value={form.zip_code}
              onChange={(e) => set('zip_code', e.target.value)}
              required
            />
            <div className="flex gap-4">
              <Input
                label="Cidade"
                placeholder="Recife"
                value={form.city}
                onChange={(e) => set('city', e.target.value)}
                required
              />
              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-[#0d3b66]" style={{ fontSize: 16 }}>Estado</label>
                <select
                  value={form.state}
                  onChange={(e) => set('state', e.target.value)}
                  className="h-16 px-4 rounded-xl bg-[#f5f8fa] text-[#0d3b66] font-semibold text-lg border-2 border-transparent focus:outline-none focus:border-[#0d3b66]"
                >
                  {['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <Input
              label="Endereço"
              placeholder="rua do meio"
              value={form.address}
              onChange={(e) => set('address', e.target.value)}
              required
            />

            {/* Map placeholder */}
            <div className="w-full h-[142px] rounded-xl bg-[#f5f8fa] flex items-center justify-center text-[#8fa7b2] font-semibold text-sm">
              Mapa da localização
            </div>

            <Input
              label="Whatsapp"
              placeholder="81 91234.5678"
              value={form.whatsapp}
              onChange={(e) => set('whatsapp', e.target.value)}
              required
            />
            <Input
              label="Senha"
              type="password"
              placeholder="••••••••••"
              value={form.password}
              onChange={(e) => set('password', e.target.value)}
              required
            />
            <Input
              label="Confirmar Senha"
              type="password"
              placeholder="••••••••••"
              value={form.confirmPassword}
              onChange={(e) => set('confirmPassword', e.target.value)}
              required
            />

            {error && <p className="text-red-500 text-sm font-semibold">{error}</p>}

            <Button
              type="submit"
              variant="secondary"
              size="lg"
              loading={loading}
              className="w-full mt-2 font-bold"
              style={{ fontFamily: 'Nunito', fontWeight: 800 }}
            >
              Cadastrar
            </Button>

            <Link
              to="/login"
              className="text-center text-[#0d3b66] font-bold text-lg hover:underline"
            >
              Já possui conta?
            </Link>
          </form>
        </div>
      </div>
    </div>
  )
}
