import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, ChevronDown } from 'lucide-react'
import { Logo } from '../components/ui/Logo'
import { PetsIllustration } from '../components/pets/PetsIllustration'

const STATES = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS',
  'MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO']

export function Home() {
  const [state, setState] = useState('PE')
  const [city, setCity] = useState('Recife')
  const navigate = useNavigate()

  function handleSearch() {
    if (city.trim()) {
      navigate(`/pets?city=${encodeURIComponent(city)}&state=${state}`)
    }
  }

  return (
    <div className="min-h-screen bg-[#f15156]">
      {/* Hero Section */}
      <section className="relative w-full min-h-screen flex flex-col">
        {/* Navbar */}
        <nav className="flex items-center justify-between px-16 pt-10">
          <Logo color="white" size="lg" />
        </nav>

        {/* Hero content */}
        <div className="flex flex-1 items-center px-16 gap-12 py-12">
          {/* Left: text + search */}
          <div className="flex-1 max-w-lg">
            <h1
              className="text-white font-extrabold leading-[.9] mb-6"
              style={{ fontSize: 72, fontFamily: 'Nunito', fontWeight: 800, lineHeight: '65px' }}
            >
              Leve a felicidade para o seu lar
            </h1>
            <p
              className="text-white font-semibold mb-10"
              style={{ fontSize: 24, fontFamily: 'Nunito', fontWeight: 600, lineHeight: '34px' }}
            >
              Encontre o animal de estimação ideal para seu estilo de vida!
            </p>

            {/* Search row */}
            <div className="flex items-center gap-3">
              <span className="text-white font-normal text-base whitespace-nowrap" style={{ fontSize: 16 }}>
                Busque um amigo:
              </span>

              {/* State dropdown */}
              <div className="relative">
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="h-[72px] pl-4 pr-8 rounded-[20px] bg-[#e44449] text-white font-bold text-xl
                    border-none focus:outline-none appearance-none cursor-pointer"
                  style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='8' viewBox='0 0 16 8'%3E%3Cpath d='M0 0l8 8 8-8z' fill='white'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center', backgroundSize: '12px' }}
                >
                  {STATES.map((s) => <option key={s} value={s} style={{ background: '#e44449' }}>{s}</option>)}
                </select>
              </div>

              {/* City input */}
              <div className="relative flex-1">
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="Digite a cidade"
                  className="w-full h-[72px] pl-5 pr-4 rounded-[20px] bg-[#e44449] text-white font-bold text-xl
                    border-none focus:outline-none placeholder:text-white/60"
                />
                <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
              </div>

              {/* Search button */}
              <button
                onClick={handleSearch}
                className="w-[72px] h-[72px] rounded-[20px] bg-[#f4d35e] hover:bg-[#e8c84a] flex items-center justify-center flex-shrink-0 transition-colors"
              >
                <Search size={22} className="text-[#0d3b66]" strokeWidth={2.5} />
              </button>
            </div>
          </div>

          {/* Right: illustrations */}
          <div className="flex-1 flex items-end justify-center">
            <div className="w-full max-w-[592px]">
              <PetsIllustration />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
