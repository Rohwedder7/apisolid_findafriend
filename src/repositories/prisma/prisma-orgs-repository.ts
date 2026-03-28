import { prisma } from '../../lib/prisma.js'
import type { CreateOrgData, Org, OrgsRepository } from '../orgs-repository.js'

export class PrismaOrgsRepository implements OrgsRepository {
  async create(data: CreateOrgData): Promise<Org> {
    const org = await prisma.org.create({
      data: {
        name: data.name,
        email: data.email,
        password_hash: data.password_hash,
        whatsapp: data.whatsapp,
        address: data.address,
        city: data.city,
        state: data.state,
        zip_code: data.zip_code,
        latitude: data.latitude,
        longitude: data.longitude,
      },
    })

    return { ...org, latitude: Number(org.latitude), longitude: Number(org.longitude) }
  }

  async findByEmail(email: string): Promise<Org | null> {
    const org = await prisma.org.findUnique({ where: { email } })
    if (!org) return null
    return { ...org, latitude: Number(org.latitude), longitude: Number(org.longitude) }
  }

  async findById(id: string): Promise<Org | null> {
    const org = await prisma.org.findUnique({ where: { id } })
    if (!org) return null
    return { ...org, latitude: Number(org.latitude), longitude: Number(org.longitude) }
  }
}
