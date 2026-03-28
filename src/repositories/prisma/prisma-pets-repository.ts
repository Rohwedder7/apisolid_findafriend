import { prisma } from '../../lib/prisma.js'
import type {
  CreatePetData,
  FetchPetsFilters,
  Pet,
  PetsRepository,
} from '../pets-repository.js'

export class PrismaPetsRepository implements PetsRepository {
  async create(data: CreatePetData): Promise<Pet> {
    return prisma.pet.create({ data })
  }

  async findById(id: string): Promise<Pet | null> {
    return prisma.pet.findUnique({ where: { id } })
  }

  async fetchByCity(filters: FetchPetsFilters): Promise<Pet[]> {
    return prisma.pet.findMany({
      where: {
        org: { city: { equals: filters.city } },
        ...(filters.age ? { age: filters.age } : {}),
        ...(filters.size ? { size: filters.size } : {}),
        ...(filters.energy_level ? { energy_level: filters.energy_level } : {}),
        ...(filters.independence ? { independence: filters.independence } : {}),
        ...(filters.environment ? { environment: filters.environment } : {}),
      },
    })
  }
}
