import type { Pet, PetsRepository } from '../repositories/pets-repository.js'
import type { OrgsRepository } from '../repositories/orgs-repository.js'
import { ResourceNotFoundError } from './errors/resource-not-found-error.js'

interface CreatePetRequest {
  name: string
  description: string
  age: string
  size: string
  energy_level: string
  independence: string
  environment: string
  org_id: string
}

interface CreatePetResponse {
  pet: Pet
}

export class CreatePetUseCase {
  constructor(
    private petsRepository: PetsRepository,
    private orgsRepository: OrgsRepository,
  ) {}

  async execute(data: CreatePetRequest): Promise<CreatePetResponse> {
    const org = await this.orgsRepository.findById(data.org_id)
    if (!org) throw new ResourceNotFoundError()

    const pet = await this.petsRepository.create(data)

    return { pet }
  }
}
