import type { FastifyRequest, FastifyReply } from 'fastify'
import { z } from 'zod'
import { makeFetchPetsByCityUseCase } from '../../../use-cases/factories/make-fetch-pets-by-city-use-case.js'

const querySchema = z.object({
  city: z.string().min(1),
  age: z.string().optional(),
  size: z.string().optional(),
  energy_level: z.string().optional(),
  independence: z.string().optional(),
  environment: z.string().optional(),
})

export async function fetchPetsController(request: FastifyRequest, reply: FastifyReply) {
  const filters = querySchema.parse(request.query)

  const useCase = makeFetchPetsByCityUseCase()
  const { pets } = await useCase.execute(filters)

  return reply.status(200).send({ pets })
}
