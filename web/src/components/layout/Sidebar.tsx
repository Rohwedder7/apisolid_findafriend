import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
interface SidebarProps {
  showBack?: boolean
}

export function Sidebar({ showBack = true }: SidebarProps) {
  const navigate = useNavigate()

  return (
    <aside className="fixed left-0 top-0 h-full w-24 bg-[#f15156] flex flex-col items-center justify-between py-8 z-40">
      {/* Logo */}
      <Link to="/" className="flex flex-col items-center gap-1">
        <div className="w-10 h-10">
          <svg viewBox="0 0 54 49" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <ellipse cx="27" cy="30" rx="10" ry="8" fill="white"/>
            <ellipse cx="15" cy="22" rx="5" ry="4" fill="white"/>
            <ellipse cx="22" cy="16" rx="5" ry="4" fill="white"/>
            <ellipse cx="32" cy="16" rx="5" ry="4" fill="white"/>
            <ellipse cx="39" cy="22" rx="5" ry="4" fill="white"/>
            <polygon points="27,3 23,10 31,10" fill="white"/>
          </svg>
        </div>
      </Link>

      {/* Back button */}
      {showBack && (
        <button
          onClick={() => navigate(-1)}
          className="w-12 h-12 bg-[#f4d35e] rounded-[15px] flex items-center justify-center hover:bg-[#e8c84a] transition-colors"
        >
          <ArrowLeft size={20} className="text-[#0d3b66]" />
        </button>
      )}
    </aside>
  )
}
