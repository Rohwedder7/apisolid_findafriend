import { hash } from 'bcryptjs'
import type { Org, OrgsRepository } from '../repositories/orgs-repository.js'
import { OrgAlreadyExistsError } from './errors/org-already-exists-error.js'

interface RegisterOrgRequest {
  name: string
  email: string
  password: string
  whatsapp: string
  address: string
  city: string
  state: string
  zip_code: string
  latitude: number
  longitude: number
}

interface RegisterOrgResponse {
  org: Org
}

export class RegisterOrgUseCase {
  constructor(private orgsRepository: OrgsRepository) {}

  async execute(data: RegisterOrgRequest): Promise<RegisterOrgResponse> {
    const existing = await this.orgsRepository.findByEmail(data.email)
    if (existing) throw new OrgAlreadyExistsError()

    const password_hash = await hash(data.password, 6)

    const org = await this.orgsRepository.create({
      name: data.name,
      email: data.email,
      password_hash,
      whatsapp: data.whatsapp,
      address: data.address,
      city: data.city,
      state: data.state,
      zip_code: data.zip_code,
      latitude: data.latitude,
      longitude: data.longitude,
    })

    return { org }
  }
}
