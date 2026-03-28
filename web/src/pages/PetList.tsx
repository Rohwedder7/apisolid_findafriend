import { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { Logo } from '../components/ui/Logo'
import { PetCard } from '../components/ui/PetCard'
import { FilterPanel, type Filters } from '../components/ui/FilterPanel'
import { petsService, type Pet } from '../services/api'

export function PetList() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const cityParam = searchParams.get('city') ?? ''
  const stateParam = searchParams.get('state') ?? 'PE'

  const [city, setCity] = useState(cityParam)
  const [state, setState] = useState(stateParam)
  const [pets, setPets] = useState<Pet[]>([])
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState<Filters>({
    age: '', size: '', energy_level: '', independence: '', environment: '',
  })

  const STATES = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS',
    'MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO']

  async function loadPets(searchCity: string) {
    if (!searchCity.trim()) return
    setLoading(true)
    try {
      const { data } = await petsService.fetchByCity({
        city: searchCity,
        ...(filters.age && { age: filters.age }),
        ...(filters.size && { size: filters.size }),
        ...(filters.energy_level && { energy_level: filters.energy_level }),
        ...(filters.independence && { independence: filters.independence }),
        ...(filters.environment && { environment: filters.environment }),
      })
      setPets(data.pets)
    } catch {
      setPets([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPets(cityParam)
  }, [cityParam, filters])

  function handleSearch() {
    if (city.trim()) {
      navigate(`/pets?city=${encodeURIComponent(city)}&state=${state}`)
    }
  }

  function handleFilterChange(key: keyof Filters, value: string) {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="flex min-h-screen">
      {/* Left sidebar — red */}
      <aside className="w-[392px] flex-shrink-0 bg-[#f15156] flex flex-col">
        {/* Top: logo + search */}
        <div className="bg-[#e44449] px-8 py-6">
          <Logo color="white" size="sm" />

          <div className="flex items-center gap-2 mt-5">
            {/* State */}
            <select
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="h-10 px-3 pr-7 rounded-xl bg-[#f15156] text-white font-bold text-sm
                border-none focus:outline-none appearance-none cursor-pointer"
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='6' viewBox='0 0 12 6'%3E%3Cpath d='M0 0l6 6 6-6z' fill='white'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center', backgroundSize: '10px' }}
            >
              {STATES.map((s) => <option key={s} value={s} style={{ background: '#e44449' }}>{s}</option>)}
            </select>

            {/* City */}
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Cidade"
              className="flex-1 h-10 px-3 rounded-xl bg-[#f15156] text-white font-bold text-sm
                border-none focus:outline-none placeholder:text-white/60"
            />

            {/* Search btn */}
            <button
              onClick={handleSearch}
              className="w-10 h-10 rounded-xl bg-[#f4d35e] hover:bg-[#e8c84a] flex items-center justify-center flex-shrink-0 transition-colors"
            >
              <Search size={18} className="text-[#0d3b66]" strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex-1 px-8 py-6 overflow-y-auto">
          <FilterPanel filters={filters} onChange={handleFilterChange} />
        </div>
      </aside>

      {/* Right content — light pink */}
      <main className="flex-1 bg-[#fdeced] overflow-y-auto">
        <div className="px-10 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <p className="text-[#0d3b66] font-semibold text-xl">
              Encontre{' '}
              <span className="font-extrabold">{pets.length} amigos</span>
              {' '}na sua cidade
            </p>
            <div className="relative">
              <select
                className="h-10 pl-4 pr-10 rounded-xl bg-white text-[#0d3b66] font-bold text-sm
                  border-none focus:outline-none appearance-none cursor-pointer shadow-sm"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='6' viewBox='0 0 12 6'%3E%3Cpath d='M0 0l6 6 6-6z' fill='%230d3b66'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '10px' }}
              >
                <option>Gatos e Cachorros</option>
                <option>Cachorros</option>
                <option>Gatos</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-24">
              <div className="w-10 h-10 border-4 border-[#f15156] border-t-transparent rounded-full animate-spin" />
            </div>
          ) : pets.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center shadow">
                <svg viewBox="0 0 80 80" className="w-14 h-14 opacity-30" fill="#0d3b66">
                  <ellipse cx="40" cy="50" rx="25" ry="20"/>
                  <circle cx="40" cy="28" r="16"/>
                  <ellipse cx="24" cy="20" rx="7" ry="11" transform="rotate(-20 24 20)"/>
                  <ellipse cx="56" cy="20" rx="7" ry="11" transform="rotate(20 56 20)"/>
                </svg>
              </div>
              <p className="text-[#0d3b66] font-semibold text-lg">
                {cityParam ? 'Nenhum pet encontrado nesta cidade.' : 'Busque por uma cidade para ver os pets.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-6">
              {pets.map((pet) => (
                <PetCard key={pet.id} pet={pet} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
