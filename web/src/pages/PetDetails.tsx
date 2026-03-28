import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { MapPin, AlertCircle, Maximize2, Ruler } from 'lucide-react'
import { Sidebar } from '../components/layout/Sidebar'
import { petsService, type PetDetails as IPetDetails } from '../services/api'

function CharCard({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2 px-5 py-4 rounded-[20px] border-2 border-[#ebf2f5] bg-white">
      <div className="text-[#0d3b66]">{icon}</div>
      <span className="text-[#0d3b66] font-semibold text-lg text-center">{label}</span>
    </div>
  )
}

function RequirementItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 px-4 py-4 rounded-[10px] border-2 border-[#fc8686] bg-white">
      <AlertCircle size={22} className="text-[#f15156] flex-shrink-0" />
      <span className="text-[#f15156] font-semibold text-lg">{text}</span>
    </div>
  )
}

const energyIcons = (level: string) => {
  const map: Record<string, string> = {
    'baixo': '⚡',
    'médio': '⚡⚡',
    'alto': '⚡⚡⚡',
    'muita energia': '⚡⚡⚡⚡',
  }
  return map[level] ?? level
}

export function PetDetails() {
  const { id } = useParams<{ id: string }>()
  const [data, setData] = useState<IPetDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!id) return
    petsService.getDetails(id)
      .then(({ data }) => setData(data))
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return (
    <div className="flex min-h-screen bg-[#fdeced]">
      <Sidebar />
      <div className="flex-1 flex items-center justify-center pl-24">
        <div className="w-12 h-12 border-4 border-[#f15156] border-t-transparent rounded-full animate-spin" />
      </div>
    </div>
  )

  if (error || !data) return (
    <div className="flex min-h-screen bg-[#fdeced]">
      <Sidebar />
      <div className="flex-1 flex items-center justify-center pl-24">
        <p className="text-[#0d3b66] font-bold text-xl">Pet não encontrado.</p>
      </div>
    </div>
  )

  const { pet, org } = data
  const whatsappUrl = `https://wa.me/${org.whatsapp.replace(/\D/g, '')}`

  return (
    <div className="flex min-h-screen bg-[#fdeced]">
      <Sidebar />

      <main className="flex-1 pl-24 py-10 flex flex-col items-center">
        <p className="text-[#8fa7b2] font-semibold text-lg mb-4">Seu novo amigo</p>

        {/* Card */}
        <div className="bg-white rounded-[20px] w-full max-w-[704px] overflow-hidden shadow-sm">
          {/* Photo */}
          <div className="h-[336px] bg-gradient-to-br from-[#f4d35e] to-[#fa9700] relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <svg viewBox="0 0 80 80" className="w-32 h-32 opacity-20" fill="white">
                <ellipse cx="40" cy="50" rx="25" ry="20"/>
                <circle cx="40" cy="28" r="16"/>
                <ellipse cx="24" cy="20" rx="7" ry="11" transform="rotate(-20 24 20)"/>
                <ellipse cx="56" cy="20" rx="7" ry="11" transform="rotate(20 56 20)"/>
              </svg>
            </div>
          </div>

          {/* Photo thumbnails row */}
          <div className="flex gap-2 px-6 py-4 border-b border-[#ebf2f5]">
            {[0,1,2,3,4,5].map((i) => (
              <div
                key={i}
                className={`w-20 h-20 rounded-[15px] flex-shrink-0 ${i === 0
                  ? 'bg-[#f27006] border-2 border-[#0d3b66]'
                  : 'bg-[#ebf2f5]'
                }`}
              />
            ))}
          </div>

          <div className="px-10 py-8">
            {/* Name + description */}
            <h1
              className="text-[#0d3b66] font-extrabold mb-3"
              style={{ fontSize: 54, fontFamily: 'Nunito', fontWeight: 800 }}
            >
              {pet.name}
            </h1>
            <p className="text-[#0d3b66] font-semibold text-lg leading-7 mb-8">
              {pet.description}
            </p>

            {/* Characteristic cards */}
            <div className="flex gap-4 mb-8 flex-wrap">
              <CharCard icon={<span className="text-2xl">{energyIcons(pet.energy_level)}</span>} label={pet.energy_level} />
              <CharCard icon={<Maximize2 size={24} />} label={`Ambiente ${pet.environment}`} />
              <CharCard icon={<Ruler size={24} />} label={pet.size} />
            </div>

            {/* Map placeholder */}
            <div className="rounded-[20px] overflow-hidden mb-6 bg-[#0d3b66]" style={{ height: 227 }}>
              <div className="h-full flex flex-col items-center justify-center gap-3">
                <MapPin size={32} className="text-[#f4d35e]" />
                <span className="text-white font-semibold text-lg text-center px-4">
                  {org.address}, {org.city} - {org.state}
                </span>
                <button
                  onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(org.address + ', ' + org.city)}`, '_blank')}
                  className="text-[#f4d35e] font-bold text-lg hover:underline"
                >
                  Ver rotas no Google Maps
                </button>
              </div>
            </div>

            {/* Org card */}
            <div className="flex items-center justify-between py-6 border-t border-b border-[#ebf2f5] mb-6">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-[15px] bg-[#f27006] flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 32 32" className="w-7 h-7" fill="white">
                    <ellipse cx="16" cy="20" rx="10" ry="8"/>
                    <circle cx="16" cy="10" r="7"/>
                    <ellipse cx="9" cy="7" rx="3" ry="5" transform="rotate(-20 9 7)"/>
                    <ellipse cx="23" cy="7" rx="3" ry="5" transform="rotate(20 23 7)"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[#0d3b66] font-bold text-2xl">{org.name}</p>
                  <p className="text-[#0d3b66] font-semibold text-base">{org.address}, {org.city} - {org.state}</p>
                </div>
              </div>
            </div>

            {/* WhatsApp contact */}
            <div className="flex items-center gap-3 mb-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#0d3b66] text-white font-bold text-lg hover:bg-[#0a2f52] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.554 4.12 1.523 5.85L.057 23.857l6.167-1.616A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.65-.515-5.163-1.408l-.369-.22-3.825 1.003 1.02-3.728-.24-.384A9.95 9.95 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                </svg>
                {org.whatsapp}
              </a>
            </div>

            {/* Requirements */}
            <h2 className="text-[#0d3b66] font-bold mb-5" style={{ fontSize: 30, fontFamily: 'Nunito', fontWeight: 700 }}>
              Requesitos para adoção
            </h2>
            <div className="flex flex-col gap-3 mb-10">
              <RequirementItem text={`Ambiente ${pet.environment} para o animal.`} />
              <RequirementItem text={`Nível de independência: ${pet.independence}.`} />
            </div>

            {/* CTA */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 w-full py-5 rounded-[20px] bg-[#3cdc8c] hover:bg-[#2ec97e] text-white font-extrabold text-lg transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.554 4.12 1.523 5.85L.057 23.857l6.167-1.616A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.65-.515-5.163-1.408l-.369-.22-3.825 1.003 1.02-3.728-.24-.384A9.95 9.95 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
              </svg>
              Entrar em contato
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}
