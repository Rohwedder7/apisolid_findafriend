import { compare } from 'bcryptjs'
import type { Org, OrgsRepository } from '../repositories/orgs-repository.js'
import { InvalidCredentialsError } from './errors/invalid-credentials-error.js'

interface AuthenticateOrgRequest {
  email: string
  password: string
}

interface AuthenticateOrgResponse {
  org: Org
}

export class AuthenticateOrgUseCase {
  constructor(private orgsRepository: OrgsRepository) {}

  async execute({ email, password }: AuthenticateOrgRequest): Promise<AuthenticateOrgResponse> {
    const org = await this.orgsRepository.findByEmail(email)
    if (!org) throw new InvalidCredentialsError()

    const passwordMatches = await compare(password, org.password_hash)
    if (!passwordMatches) throw new InvalidCredentialsError()

    return { org }
  }
}
