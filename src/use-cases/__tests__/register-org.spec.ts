import { describe, it, expect, beforeEach } from 'vitest'
import { compare } from 'bcryptjs'
import { RegisterOrgUseCase } from '../register-org.js'
import { InMemoryOrgsRepository } from '../../repositories/in-memory/in-memory-orgs-repository.js'
import { OrgAlreadyExistsError } from '../errors/org-already-exists-error.js'

let orgsRepository: InMemoryOrgsRepository
let sut: RegisterOrgUseCase

const defaultOrg = {
  name: 'Patinhas Felizes',
  email: 'org@example.com',
  password: '123456',
  whatsapp: '+5511999999999',
  address: 'Rua das Flores, 100',
  city: 'São Paulo',
  state: 'SP',
  zip_code: '01310-100',
  latitude: -23.55052,
  longitude: -46.633308,
}

beforeEach(() => {
  orgsRepository = new InMemoryOrgsRepository()
  sut = new RegisterOrgUseCase(orgsRepository)
})

describe('RegisterOrgUseCase', () => {
  it('deve cadastrar uma ORG com sucesso', async () => {
    const { org } = await sut.execute(defaultOrg)
    expect(org.id).toEqual(expect.any(String))
    expect(org.email).toBe('org@example.com')
  })

  it('deve fazer hash da senha ao cadastrar', async () => {
    const { org } = await sut.execute(defaultOrg)
    const isHashed = await compare('123456', org.password_hash)
    expect(isHashed).toBe(true)
  })

  it('deve exigir endereço obrigatório', async () => {
    const { org } = await sut.execute({ ...defaultOrg, address: 'Rua Qualquer, 1' })
    expect(org.address).toBe('Rua Qualquer, 1')
  })

  it('deve exigir whatsapp obrigatório', async () => {
    const { org } = await sut.execute({ ...defaultOrg, whatsapp: '+5511888888888' })
    expect(org.whatsapp).toBe('+5511888888888')
  })

  it('deve lançar erro ao cadastrar ORG com e-mail já existente', async () => {
    await sut.execute(defaultOrg)
    await expect(sut.execute(defaultOrg)).rejects.toBeInstanceOf(OrgAlreadyExistsError)
  })
})
