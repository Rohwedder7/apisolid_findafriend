import { randomUUID } from 'node:crypto'
import type { CreateOrgData, Org, OrgsRepository } from '../orgs-repository.js'

export class InMemoryOrgsRepository implements OrgsRepository {
  public items: Org[] = []

  async create(data: CreateOrgData): Promise<Org> {
    const org: Org = { id: randomUUID(), ...data }
    this.items.push(org)
    return org
  }

  async findByEmail(email: string): Promise<Org | null> {
    return this.items.find((org) => org.email === email) ?? null
  }

  async findById(id: string): Promise<Org | null> {
    return this.items.find((org) => org.id === id) ?? null
  }
}
