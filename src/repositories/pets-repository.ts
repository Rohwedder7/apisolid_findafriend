export interface CreatePetData {
  name: string
  description: string
  age: string
  size: string
  energy_level: string
  independence: string
  environment: string
  org_id: string
}

export interface Pet {
  id: string
  name: string
  description: string
  age: string
  size: string
  energy_level: string
  independence: string
  environment: string
  org_id: string
}

export interface FetchPetsFilters {
  city: string
  age?: string
  size?: string
  energy_level?: string
  independence?: string
  environment?: string
}

export interface PetsRepository {
  create(data: CreatePetData): Promise<Pet>
  findById(id: string): Promise<Pet | null>
  fetchByCity(filters: FetchPetsFilters): Promise<Pet[]>
}
