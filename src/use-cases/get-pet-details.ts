import type { PetsRepository } from '../repositories/pets-repository.js'
import type { OrgsRepository } from '../repositories/orgs-repository.js'
import { ResourceNotFoundError } from './errors/resource-not-found-error.js'

interface GetPetDetailsRequest {
  petId: string
}

export class GetPetDetailsUseCase {
  constructor(
    private petsRepository: PetsRepository,
    private orgsRepository: OrgsRepository,
  ) {}

  async execute({ petId }: GetPetDetailsRequest) {
    const pet = await this.petsRepository.findById(petId)
    if (!pet) throw new ResourceNotFoundError()

    const org = await this.orgsRepository.findById(pet.org_id)
    if (!org) throw new ResourceNotFoundError()

    return { pet, org }
  }
}
