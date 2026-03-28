import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogOut, Plus, X } from 'lucide-react'
import { Sidebar } from '../components/layout/Sidebar'
import { Input } from '../components/ui/Input'
import { Select } from '../components/ui/Select'
import { Button } from '../components/ui/Button'
import { petsService } from '../services/api'
import { useAuth } from '../contexts/AuthContext'

const ageOptions = [
  { value: 'filhote', label: 'Filhote' },
  { value: 'adulto', label: 'Adulto' },
  { value: 'idoso', label: 'Idoso' },
]
const sizeOptions = [
  { value: 'pequenino', label: 'Pequenino' },
  { value: 'pequeno', label: 'Pequeno' },
  { value: 'médio', label: 'Médio' },
  { value: 'grande', label: 'Grande' },
]
const energyOptions = [
  { value: 'baixo', label: 'Baixo' },
  { value: 'médio', label: 'Médio' },
  { value: 'alto', label: 'Alto' },
  { value: 'muita energia', label: 'Muita energia' },
]
const independenceOptions = [
  { value: 'baixo', label: 'Baixo (precisa de companhia sempre)' },
  { value: 'médio', label: 'Médio' },
  { value: 'alto', label: 'Alto (independente)' },
]
const environmentOptions = [
  { value: 'pequeno', label: 'Ambiente pequeno' },
  { value: 'médio', label: 'Ambiente médio' },
  { value: 'amplo', label: 'Ambiente amplo' },
]

export function AddPet() {
  const navigate = useNavigate()
  const { signOut } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [requirements, setRequirements] = useState<string[]>([''])
  const [form, setForm] = useState({
    name: '', description: '',
    age: 'filhote', size: 'pequenino',
    energy_level: 'baixo', independence: 'baixo',
    environment: 'pequeno',
  })

  function set(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function addRequirement() {
    setRequirements((prev) => [...prev, ''])
  }

  function updateRequirement(i: number, value: string) {
    setRequirements((prev) => prev.map((r, idx) => (idx === i ? value : r)))
  }

  function removeRequirement(i: number) {
    setRequirements((prev) => prev.filter((_, idx) => idx !== i))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { data } = await petsService.create(form)
      navigate(`/pets/${data.pet.id}`)
    } catch (err) {
      const error = err as { response?: { data?: { message?: string }; status?: number } }
      const msg = error?.response?.data?.message
      setError(msg === 'Unauthorized.' ? 'Sessão expirada. Faça login novamente.' : 'Erro ao cadastrar pet.')
      if (error?.response?.status === 401) {
        setTimeout(() => navigate('/login'), 2000)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-[#fdeced]">
      <Sidebar showBack />

      <main className="flex-1 pl-24 py-10 flex flex-col items-center px-8">
        {/* Org header card */}
        <div className="w-full max-w-[708px] mb-8">
          <div className="bg-[#0d3b66] rounded-[20px] px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-[15px] bg-[#f27006] flex items-center justify-center flex-shrink-0">
                <svg viewBox="0 0 32 32" className="w-7 h-7" fill="white">
                  <ellipse cx="16" cy="20" rx="10" ry="8"/>
                  <circle cx="16" cy="10" r="7"/>
                  <ellipse cx="9" cy="7" rx="3" ry="5" transform="rotate(-20 9 7)"/>
                  <ellipse cx="23" cy="7" rx="3" ry="5" transform="rotate(20 23 7)"/>
                </svg>
              </div>
              <div>
                <p className="text-white font-bold text-2xl">Seu Cãopanheiro</p>
                <p className="text-white/70 font-semibold text-sm">Rua do meio, 123, Boa viagem, Recife - PE</p>
              </div>
            </div>
            <button
              onClick={() => { signOut(); navigate('/login') }}
              className="w-10 h-10 rounded-xl bg-[#114a80] flex items-center justify-center hover:bg-[#0a3060] transition-colors"
              title="Sair"
            >
              <LogOut size={18} className="text-white" />
            </button>
          </div>
        </div>

        {/* Form card */}
        <div className="w-full max-w-[708px] bg-white rounded-[20px] px-10 py-8">
          <h1 className="text-[#0d3b66] font-extrabold mb-6" style={{ fontSize: 40, fontFamily: 'Nunito', fontWeight: 800 }}>
            Adicione um pet
          </h1>

          <hr className="border-[#ebf2f5] mb-8" />

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <Input
              label="Nome"
              placeholder="Nome do pet"
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              required
            />

            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-[#0d3b66]" style={{ fontSize: 16 }}>Sobre</label>
              <div className="relative">
                <textarea
                  placeholder="Máximo de 300 caracteres"
                  value={form.description}
                  maxLength={300}
                  onChange={(e) => set('description', e.target.value)}
                  required
                  className="w-full h-32 px-4 py-3 rounded-xl bg-[#f5f8fa] text-[#0d3b66] font-semibold text-lg
                    border-2 border-transparent focus:outline-none focus:border-[#0d3b66] resize-none
                    placeholder:text-[#8fa7b2]"
                />
                <span className="absolute bottom-3 right-4 text-[#8fa7b2] text-xs font-normal">
                  {form.description.length}/300
                </span>
              </div>
            </div>

            <Select label="Idade" options={ageOptions} value={form.age} onChange={(e) => set('age', e.target.value)} />
            <Select label="Porte" options={sizeOptions} value={form.size} onChange={(e) => set('size', e.target.value)} />
            <Select label="Nível de energia" options={energyOptions} value={form.energy_level} onChange={(e) => set('energy_level', e.target.value)} />
            <Select label="Nível de independência" options={independenceOptions} value={form.independence} onChange={(e) => set('independence', e.target.value)} />
            <Select label="Ambiente" options={environmentOptions} value={form.environment} onChange={(e) => set('environment', e.target.value)} />

            {/* Photos (visual only — API doesn't support yet) */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-[#0d3b66]" style={{ fontSize: 16 }}>Fotos</label>
              <div className="w-full h-[152px] rounded-xl bg-[#f5f8fa] border-2 border-dashed border-[#8fa7b2] flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-[#eef3f7] transition-colors">
                <svg viewBox="0 0 32 32" className="w-8 h-8 text-[#8fa7b2]" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="16" cy="16" r="5"/>
                  <path d="M12 4H8a4 4 0 00-4 4v16a4 4 0 004 4h16a4 4 0 004-4V20"/>
                  <path d="M20 4l4 4-4 4"/>
                  <path d="M24 8H14"/>
                </svg>
                <p className="text-[#8fa7b2] font-semibold text-sm">Arraste e solte o arquivo</p>
              </div>

              {/* Add more button */}
              <button
                type="button"
                className="flex items-center justify-center w-full h-16 rounded-xl border-2 border-dashed border-[#fc8686] bg-white hover:bg-red-50 transition-colors"
              >
                <Plus size={18} className="text-[#e44449]" />
              </button>
            </div>

            <hr className="border-[#ebf2f5] my-2" />

            {/* Requirements */}
            <h2 className="text-[#0d3b66] font-extrabold" style={{ fontSize: 32, fontFamily: 'Nunito', fontWeight: 800 }}>
              Requesitos para adoção
            </h2>

            {requirements.map((req, i) => (
              <div key={i} className="flex items-center gap-2">
                <Input
                  label={i === 0 ? 'Requisito' : undefined}
                  placeholder="Defina um requisito"
                  value={req}
                  onChange={(e) => updateRequirement(i, e.target.value)}
                />
                {requirements.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeRequirement(i)}
                    className="mt-1 text-[#8fa7b2] hover:text-[#f15156] transition-colors flex-shrink-0"
                  >
                    <X size={20} />
                  </button>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={addRequirement}
              className="flex items-center justify-center w-full h-16 rounded-xl border-2 border-dashed border-[#fc8686] bg-white hover:bg-red-50 transition-colors"
            >
              <Plus size={18} className="text-[#e44449]" />
            </button>

            {error && <p className="text-red-500 text-sm font-semibold">{error}</p>}

            <Button
              type="submit"
              variant="yellow"
              size="lg"
              loading={loading}
              className="w-full mt-4 font-bold"
              style={{ fontFamily: 'Nunito', fontWeight: 800 }}
            >
              Confirmar
            </Button>
          </form>
        </div>
      </main>
    </div>
  )
}
