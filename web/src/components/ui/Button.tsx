import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'yellow' | 'green' | 'ghost'
  size?: 'sm' | 'md' | 'lg' | 'icon'
  children: ReactNode
  loading?: boolean
}

const variants = {
  primary: 'bg-[#e44449] hover:bg-[#d03d42] text-white',
  secondary: 'bg-[#0d3b66] hover:bg-[#0a2f52] text-white',
  yellow: 'bg-[#f4d35e] hover:bg-[#e8c84a] text-[#0d3b66]',
  green: 'bg-[#3cdc8c] hover:bg-[#2ec97e] text-white',
  ghost: 'bg-transparent border-2 border-white text-white hover:bg-white/10',
}

const sizes = {
  sm: 'px-4 py-2 text-sm rounded-xl',
  md: 'px-6 py-3 text-base rounded-xl',
  lg: 'px-8 py-4 text-lg rounded-[20px]',
  icon: 'w-[72px] h-[72px] rounded-[20px] flex items-center justify-center',
}

export function Button({
  variant = 'primary',
  size = 'lg',
  children,
  loading,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        font-bold cursor-pointer transition-all duration-150
        disabled:opacity-60 disabled:cursor-not-allowed
        ${variants[variant]} ${sizes[size]} ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2 justify-center">
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
          </svg>
          Carregando...
        </span>
      ) : children}
    </button>
  )
}
