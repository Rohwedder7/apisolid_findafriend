import { prisma } from '../lib/prisma.js'

export async function clearDatabase() {
  await prisma.pet.deleteMany()
  await prisma.org.deleteMany()
}
