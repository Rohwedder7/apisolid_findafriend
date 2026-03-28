import type { SelectHTMLAttributes } from 'react'
import { ChevronDown } from 'lucide-react'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  options: { value: string; label: string }[]
  placeholder?: string
  error?: string
}

export function Select({ label, options, placeholder, error, className = '', ...props }: SelectProps) {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label className="text-sm font-semibold text-[#0d3b66]" style={{ fontSize: 16 }}>
          {label}
        </label>
      )}
      <div className="relative">
        <select
          className={`
            w-full h-16 px-4 pr-10 rounded-xl bg-[#f5f8fa]
            text-[#0d3b66] font-semibold text-lg
            border-2 border-transparent
            focus:outline-none focus:border-[#0d3b66]
            appearance-none cursor-pointer
            ${error ? 'border-red-400' : ''}
            ${className}
          `}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <ChevronDown
          size={20}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#0d3b66] pointer-events-none"
        />
      </div>
      {error && <span className="text-red-500 text-sm">{error}</span>}
    </div>
  )
}
