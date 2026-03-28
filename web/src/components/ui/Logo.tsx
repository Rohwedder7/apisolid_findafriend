interface LogoProps {
  color?: 'white' | 'dark'
  size?: 'sm' | 'md' | 'lg'
}

const sizes = { sm: 'text-sm', md: 'text-lg', lg: 'text-xl' }

export function Logo({ color = 'white', size = 'md' }: LogoProps) {
  const textColor = color === 'white' ? 'text-white' : 'text-[#0d3b66]'

  return (
    <div className={`flex items-center gap-2 ${sizes[size]}`}>
      {/* Paw icon approximation */}
      <div className={`relative w-9 h-9 flex-shrink-0`}>
        <svg viewBox="0 0 54 49" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Outer shape */}
          <path
            d="M27 48C14 48 4 38 4 26C4 14 14 4 27 4C40 4 50 14 50 26C50 38 40 48 27 48Z"
            fill={color === 'white' ? 'white' : '#0d3b66'}
            fillOpacity="0.15"
          />
          {/* Paw - main pad */}
          <ellipse cx="27" cy="30" rx="10" ry="8"
            fill={color === 'white' ? 'white' : '#0d3b66'} />
          {/* Toe pads */}
          <ellipse cx="15" cy="22" rx="5" ry="4"
            fill={color === 'white' ? 'white' : '#0d3b66'} />
          <ellipse cx="22" cy="16" rx="5" ry="4"
            fill={color === 'white' ? 'white' : '#0d3b66'} />
          <ellipse cx="32" cy="16" rx="5" ry="4"
            fill={color === 'white' ? 'white' : '#0d3b66'} />
          <ellipse cx="39" cy="22" rx="5" ry="4"
            fill={color === 'white' ? 'white' : '#0d3b66'} />
          {/* Polygon drop accent */}
          <polygon points="27,3 23,10 31,10"
            fill={color === 'white' ? 'white' : '#0d3b66'} />
        </svg>
      </div>
      <span
        className={`font-bold leading-none ${textColor}`}
        style={{ fontFamily: 'Nunito', fontWeight: 700 }}
      >
        FindAFriend
      </span>
    </div>
  )
}
