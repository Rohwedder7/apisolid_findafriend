import { describe, it, expect, beforeEach } from 'vitest'
import { FetchPetsByCityUseCase } from '../fetch-pets-by-city.js'
import { InMemoryPetsRepository } from '../../repositories/in-memory/in-memory-pets-repository.js'

let petsRepository: InMemoryPetsRepository
let sut: FetchPetsByCityUseCase

beforeEach(() => {
  petsRepository = new InMemoryPetsRepository()
  sut = new FetchPetsByCityUseCase(petsRepository)

  petsRepository.orgs = [
    { id: 'org-sp', city: 'São Paulo' },
    { id: 'org-rj', city: 'Rio de Janeiro' },
  ]
})

describe('FetchPetsByCityUseCase', () => {
  it('deve listar apenas pets da cidade informada', async () => {
    await petsRepository.create({
      name: 'Rex', description: 'Brincalhão', age: 'filhote',
      size: 'médio', energy_level: 'alto', independence: 'baixo',
      environment: 'amplo', org_id: 'org-sp',
    })
    await petsRepository.create({
      name: 'Mel', description: 'Calma', age: 'adulto',
      size: 'pequeno', energy_level: 'baixo', independence: 'alto',
      environment: 'pequeno', org_id: 'org-rj',
    })

    const { pets } = await sut.execute({ city: 'São Paulo' })
    expect(pets).toHaveLength(1)
    expect(pets[0].name).toBe('Rex')
  })

  it('deve retornar lista vazia quando não há pets na cidade', async () => {
    const { pets } = await sut.execute({ city: 'Curitiba' })
    expect(pets).toHaveLength(0)
  })

  it('deve filtrar pets por idade quando informada', async () => {
    await petsRepository.create({
      name: 'Rex', description: 'Brincalhão', age: 'filhote',
      size: 'médio', energy_level: 'alto', independence: 'baixo',
      environment: 'amplo', org_id: 'org-sp',
    })
    await petsRepository.create({
      name: 'Bob', description: 'Calmo', age: 'adulto',
      size: 'médio', energy_level: 'baixo', independence: 'médio',
      environment: 'médio', org_id: 'org-sp',
    })

    const { pets } = await sut.execute({ city: 'São Paulo', age: 'filhote' })
    expect(pets).toHaveLength(1)
    expect(pets[0].name).toBe('Rex')
  })

  it('deve filtrar pets por porte quando informado', async () => {
    await petsRepository.create({
      name: 'Rex', description: 'Brincalhão', age: 'filhote',
      size: 'grande', energy_level: 'alto', independence: 'baixo',
      environment: 'amplo', org_id: 'org-sp',
    })
    await petsRepository.create({
      name: 'Fifi', description: 'Pequenina', age: 'adulto',
      size: 'pequeno', energy_level: 'baixo', independence: 'alto',
      environment: 'pequeno', org_id: 'org-sp',
    })

    const { pets } = await sut.execute({ city: 'São Paulo', size: 'pequeno' })
    expect(pets).toHaveLength(1)
    expect(pets[0].name).toBe('Fifi')
  })

  it('deve retornar todos os pets sem filtros opcionais', async () => {
    await petsRepository.create({
      name: 'Rex', description: 'A', age: 'filhote',
      size: 'grande', energy_level: 'alto', independence: 'baixo',
      environment: 'amplo', org_id: 'org-sp',
    })
    await petsRepository.create({
      name: 'Bob', description: 'B', age: 'adulto',
      size: 'médio', energy_level: 'médio', independence: 'médio',
      environment: 'médio', org_id: 'org-sp',
    })

    const { pets } = await sut.execute({ city: 'São Paulo' })
    expect(pets).toHaveLength(2)
  })
})
