import type { Pet, PetsRepository } from '../repositories/pets-repository.js'

interface FetchPetsByCityRequest {
  city: string
  age?: string
  size?: string
  energy_level?: string
  independence?: string
  environment?: string
}

interface FetchPetsByCityResponse {
  pets: Pet[]
}

export class FetchPetsByCityUseCase {
  constructor(private petsRepository: PetsRepository) {}

  async execute(filters: FetchPetsByCityRequest): Promise<FetchPetsByCityResponse> {
    const pets = await this.petsRepository.fetchByCity(filters)
    return { pets }
  }
}
