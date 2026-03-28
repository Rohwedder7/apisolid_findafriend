import { randomUUID } from 'node:crypto'
import type {
  CreatePetData,
  FetchPetsFilters,
  Pet,
  PetsRepository,
} from '../pets-repository.js'

export class InMemoryPetsRepository implements PetsRepository {
  public items: Pet[] = []
  public orgs: Array<{ id: string; city: string }> = []

  async create(data: CreatePetData): Promise<Pet> {
    const pet: Pet = { id: randomUUID(), ...data }
    this.items.push(pet)
    return pet
  }

  async findById(id: string): Promise<Pet | null> {
    return this.items.find((pet) => pet.id === id) ?? null
  }

  async fetchByCity(filters: FetchPetsFilters): Promise<Pet[]> {
    const orgIdsInCity = this.orgs
      .filter((org) => org.city.toLowerCase() === filters.city.toLowerCase())
      .map((org) => org.id)

    return this.items.filter((pet) => {
      if (!orgIdsInCity.includes(pet.org_id)) return false
      if (filters.age && pet.age !== filters.age) return false
      if (filters.size && pet.size !== filters.size) return false
      if (filters.energy_level && pet.energy_level !== filters.energy_level) return false
      if (filters.independence && pet.independence !== filters.independence) return false
      if (filters.environment && pet.environment !== filters.environment) return false
      return true
    })
  }
}
