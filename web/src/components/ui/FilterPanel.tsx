export interface Filters {
  age: string
  size: string
  energy_level: string
  independence: string
  environment: string
}

interface FilterPanelProps {
  filters: Filters
  onChange: (key: keyof Filters, value: string) => void
}

const ageOptions = [
  { value: '', label: 'Todos' },
  { value: 'filhote', label: 'Filhote' },
  { value: 'adulto', label: 'Adulto' },
  { value: 'idoso', label: 'Idoso' },
]

const sizeOptions = [
  { value: '', label: 'Todos' },
  { value: 'pequenino', label: 'Pequenino' },
  { value: 'pequeno', label: 'Pequeno' },
  { value: 'médio', label: 'Médio' },
  { value: 'grande', label: 'Grande' },
]

const energyOptions = [
  { value: '', label: 'Todos' },
  { value: 'baixo', label: 'Baixo' },
  { value: 'médio', label: 'Médio' },
  { value: 'alto', label: 'Alto' },
  { value: 'muita energia', label: 'Muita energia' },
]

const independenceOptions = [
  { value: '', label: 'Todos' },
  { value: 'baixo', label: 'Baixo (precisa de companhia sempre)' },
  { value: 'médio', label: 'Médio' },
  { value: 'alto', label: 'Alto (independente)' },
]

const environmentOptions = [
  { value: '', label: 'Todos' },
  { value: 'pequeno', label: 'Ambiente pequeno' },
  { value: 'médio', label: 'Ambiente médio' },
  { value: 'amplo', label: 'Ambiente amplo' },
]

export function FilterPanel({ filters, onChange }: FilterPanelProps) {
  return (
    <div className="flex flex-col gap-5">
      <p className="text-white font-bold text-xl mb-1">Filtros</p>

      <div>
        <p className="text-white text-sm font-semibold mb-2">Idade</p>
        <select
          value={filters.age}
          onChange={(e) => onChange('age', e.target.value)}
          className="w-full h-12 px-3 pr-8 rounded-xl bg-[#e44449] text-white font-semibold text-sm
            border border-white/30 focus:outline-none focus:border-white appearance-none cursor-pointer"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center', backgroundSize: '20px' }}
        >
          {ageOptions.map((o) => <option key={o.value} value={o.value} style={{ background: '#e44449' }}>{o.label}</option>)}
        </select>
      </div>

      <div>
        <p className="text-white text-sm font-semibold mb-2">Nível de energia</p>
        <select
          value={filters.energy_level}
          onChange={(e) => onChange('energy_level', e.target.value)}
          className="w-full h-12 px-3 pr-8 rounded-xl bg-[#e44449] text-white font-semibold text-sm
            border border-white/30 focus:outline-none focus:border-white appearance-none cursor-pointer"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center', backgroundSize: '20px' }}
        >
          {energyOptions.map((o) => <option key={o.value} value={o.value} style={{ background: '#e44449' }}>{o.label}</option>)}
        </select>
      </div>

      <div>
        <p className="text-white text-sm font-semibold mb-2">Porte do animal</p>
        <select
          value={filters.size}
          onChange={(e) => onChange('size', e.target.value)}
          className="w-full h-12 px-3 pr-8 rounded-xl bg-[#e44449] text-white font-semibold text-sm
            border border-white/30 focus:outline-none focus:border-white appearance-none cursor-pointer"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center', backgroundSize: '20px' }}
        >
          {sizeOptions.map((o) => <option key={o.value} value={o.value} style={{ background: '#e44449' }}>{o.label}</option>)}
        </select>
      </div>

      <div>
        <p className="text-white text-sm font-semibold mb-2">Nível de independência</p>
        <select
          value={filters.independence}
          onChange={(e) => onChange('independence', e.target.value)}
          className="w-full h-12 px-3 pr-8 rounded-xl bg-[#e44449] text-white font-semibold text-sm
            border border-white/30 focus:outline-none focus:border-white appearance-none cursor-pointer"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center', backgroundSize: '20px' }}
        >
          {independenceOptions.map((o) => <option key={o.value} value={o.value} style={{ background: '#e44449' }}>{o.label}</option>)}
        </select>
      </div>

      <div>
        <p className="text-white text-sm font-semibold mb-2">Ambiente</p>
        <select
          value={filters.environment}
          onChange={(e) => onChange('environment', e.target.value)}
          className="w-full h-12 px-3 pr-8 rounded-xl bg-[#e44449] text-white font-semibold text-sm
            border border-white/30 focus:outline-none focus:border-white appearance-none cursor-pointer"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center', backgroundSize: '20px' }}
        >
          {environmentOptions.map((o) => <option key={o.value} value={o.value} style={{ background: '#e44449' }}>{o.label}</option>)}
        </select>
      </div>
    </div>
  )
}
