import type { FastifyRequest, FastifyReply } from 'fastify'
import { z } from 'zod'
import { ResourceNotFoundError } from '../../../use-cases/errors/resource-not-found-error.js'
import { makeCreatePetUseCase } from '../../../use-cases/factories/make-create-pet-use-case.js'

const bodySchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  age: z.string().min(1),
  size: z.string().min(1),
  energy_level: z.string().min(1),
  independence: z.string().min(1),
  environment: z.string().min(1),
})

export async function createPetController(request: FastifyRequest, reply: FastifyReply) {
  const body = bodySchema.parse(request.body)
  const orgId = request.user.sub

  try {
    const useCase = makeCreatePetUseCase()
    const { pet } = await useCase.execute({ ...body, org_id: orgId })
    return reply.status(201).send({ pet })
  } catch (err) {
    if (err instanceof ResourceNotFoundError) {
      return reply.status(404).send({ message: err.message })
    }
    throw err
  }
}
