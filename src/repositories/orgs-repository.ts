export interface CreateOrgData {
  name: string
  email: string
  password_hash: string
  whatsapp: string
  address: string
  city: string
  state: string
  zip_code: string
  latitude: number
  longitude: number
}

export interface Org {
  id: string
  name: string
  email: string
  password_hash: string
  whatsapp: string
  address: string
  city: string
  state: string
  zip_code: string
  latitude: number
  longitude: number
}

export interface OrgsRepository {
  create(data: CreateOrgData): Promise<Org>
  findByEmail(email: string): Promise<Org | null>
  findById(id: string): Promise<Org | null>
}
