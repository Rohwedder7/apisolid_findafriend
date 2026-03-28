import { Link } from 'react-router-dom'
import { type Pet } from '../../services/api'

const ageBadgeColor: Record<string, string> = {
  filhote: '#f4d35e',
  adulto: '#f15156',
  idoso: '#8fa7b2',
}

interface PetCardProps {
  pet: Pet
}

export function PetCard({ pet }: PetCardProps) {
  const badgeColor = ageBadgeColor[pet.age] ?? '#f15156'

  return (
    <Link
      to={`/pets/${pet.id}`}
      className="block rounded-[20px] overflow-hidden bg-white shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 group"
    >
      {/* Photo area */}
      <div className="relative h-[175px] bg-[#d9d9d9]">
        <div className="w-full h-full bg-gradient-to-br from-[#f4d35e] to-[#fa9700] flex items-center justify-center">
          <svg viewBox="0 0 80 80" className="w-16 h-16 opacity-40" fill="white">
            <ellipse cx="40" cy="50" rx="25" ry="20"/>
            <circle cx="40" cy="28" r="16"/>
            <ellipse cx="24" cy="20" rx="7" ry="11" transform="rotate(-20 24 20)"/>
            <ellipse cx="56" cy="20" rx="7" ry="11" transform="rotate(20 56 20)"/>
          </svg>
        </div>

        {/* Age badge */}
        <div
          className="absolute bottom-3 left-3 w-9 h-9 rounded-[10px] flex items-center justify-center shadow"
          style={{ backgroundColor: badgeColor }}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
            <ellipse cx="12" cy="16" rx="7" ry="5"/>
            <circle cx="12" cy="9" r="5"/>
            <ellipse cx="6" cy="6" rx="3" ry="5" transform="rotate(-20 6 6)"/>
            <ellipse cx="18" cy="6" rx="3" ry="5" transform="rotate(20 18 6)"/>
          </svg>
        </div>
      </div>

      {/* Name */}
      <div className="px-4 py-3">
        <p className="text-[#0d3b66] font-bold text-lg leading-tight group-hover:text-[#f15156] transition-colors">
          {pet.name}
        </p>
        <p className="text-[#8fa7b2] text-sm font-semibold capitalize mt-0.5">{pet.age}</p>
      </div>
    </Link>
  )
}
