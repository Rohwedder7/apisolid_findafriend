import { describe, it, expect, beforeEach } from 'vitest'
import { CreatePetUseCase } from '../create-pet.js'
import { InMemoryPetsRepository } from '../../repositories/in-memory/in-memory-pets-repository.js'
import { InMemoryOrgsRepository } from '../../repositories/in-memory/in-memory-orgs-repository.js'
import { ResourceNotFoundError } from '../errors/resource-not-found-error.js'

let petsRepository: InMemoryPetsRepository
let orgsRepository: InMemoryOrgsRepository
let sut: CreatePetUseCase

const petData = {
  name: 'Rex',
  description: 'Cachorro brincalhão',
  age: 'filhote',
  size: 'médio',
  energy_level: 'alto',
  independence: 'baixo',
  environment: 'amplo',
}

beforeEach(() => {
  petsRepository = new InMemoryPetsRepository()
  orgsRepository = new InMemoryOrgsRepository()
  sut = new CreatePetUseCase(petsRepository, orgsRepository)
})

describe('CreatePetUseCase', () => {
  it('deve cadastrar um pet vinculado a uma ORG existente', async () => {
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

    const { pet } = await sut.execute({ ...petData, org_id: org.id })
    expect(pet.id).toEqual(expect.any(String))
    expect(pet.org_id).toBe(org.id)
  })

  it('deve lançar erro ao cadastrar pet sem ORG existente', async () => {
    await expect(
      sut.execute({ ...petData, org_id: 'org-inexistente' }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })
})
