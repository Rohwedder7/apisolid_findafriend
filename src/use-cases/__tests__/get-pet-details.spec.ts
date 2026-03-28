import { describe, it, expect, beforeEach } from 'vitest'
import { GetPetDetailsUseCase } from '../get-pet-details.js'
import { InMemoryPetsRepository } from '../../repositories/in-memory/in-memory-pets-repository.js'
import { InMemoryOrgsRepository } from '../../repositories/in-memory/in-memory-orgs-repository.js'
import { ResourceNotFoundError } from '../errors/resource-not-found-error.js'

let petsRepository: InMemoryPetsRepository
let orgsRepository: InMemoryOrgsRepository
let sut: GetPetDetailsUseCase

beforeEach(() => {
  petsRepository = new InMemoryPetsRepository()
  orgsRepository = new InMemoryOrgsRepository()
  sut = new GetPetDetailsUseCase(petsRepository, orgsRepository)
})

describe('GetPetDetailsUseCase', () => {
  it('deve retornar os detalhes de um pet com a ORG responsável', async () => {
    const org = await orgsRepository.create({
      name: 'Patinhas Felizes',
      email: 'org@example.com',
      password_hash: 'hash',
      whatsapp: '+5511999999999',
      address: 'Rua das Flores, 100',
      city: 'São Paulo',
      state: 'SP',
      zip_code: '01310-100',
      latitude: -23.55052,
      longitude: -46.633308,
    })

    const createdPet = await petsRepository.create({
      name: 'Rex', description: 'Brincalhão', age: 'filhote',
      size: 'médio', energy_level: 'alto', independence: 'baixo',
      environment: 'amplo', org_id: org.id,
    })

    const { pet, org: petOrg } = await sut.execute({ petId: createdPet.id })

    expect(pet.id).toBe(createdPet.id)
    expect(petOrg.whatsapp).toBe('+5511999999999')
  })

  it('deve lançar erro ao buscar pet inexistente', async () => {
    await expect(
      sut.execute({ petId: 'pet-inexistente' }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })
})
