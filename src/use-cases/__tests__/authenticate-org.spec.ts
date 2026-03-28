import { describe, it, expect, beforeEach } from 'vitest'
import { hash } from 'bcryptjs'
import { AuthenticateOrgUseCase } from '../authenticate-org.js'
import { InMemoryOrgsRepository } from '../../repositories/in-memory/in-memory-orgs-repository.js'
import { InvalidCredentialsError } from '../errors/invalid-credentials-error.js'

let orgsRepository: InMemoryOrgsRepository
let sut: AuthenticateOrgUseCase

beforeEach(() => {
  orgsRepository = new InMemoryOrgsRepository()
  sut = new AuthenticateOrgUseCase(orgsRepository)
})

describe('AuthenticateOrgUseCase', () => {
  it('deve autenticar ORG com credenciais válidas', async () => {
    await orgsRepository.create({
      name: 'Patinhas Felizes',
      email: 'org@example.com',
      password_hash: await hash('123456', 6),
      whatsapp: '+5511999999999',
      address: 'Rua das Flores, 100',
      city: 'São Paulo',
      state: 'SP',
      zip_code: '01310-100',
      latitude: -23.55052,
      longitude: -46.633308,
    })

    const { org } = await sut.execute({ email: 'org@example.com', password: '123456' })
    expect(org.id).toEqual(expect.any(String))
  })

  it('deve lançar erro com e-mail inexistente', async () => {
    await expect(
      sut.execute({ email: 'inexistente@example.com', password: '123456' }),
    ).rejects.toBeInstanceOf(InvalidCredentialsError)
  })

  it('deve lançar erro com senha incorreta', async () => {
    await orgsRepository.create({
      name: 'Patinhas Felizes',
      email: 'org@example.com',
      password_hash: await hash('123456', 6),
      whatsapp: '+5511999999999',
      address: 'Rua das Flores, 100',
      city: 'São Paulo',
      state: 'SP',
      zip_code: '01310-100',
      latitude: -23.55052,
      longitude: -46.633308,
    })

    await expect(
      sut.execute({ email: 'org@example.com', password: 'senha-errada' }),
    ).rejects.toBeInstanceOf(InvalidCredentialsError)
  })
})
