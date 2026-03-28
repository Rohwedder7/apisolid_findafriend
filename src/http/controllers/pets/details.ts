import type { FastifyRequest, FastifyReply } from 'fastify'
import { z } from 'zod'
import { ResourceNotFoundError } from '../../../use-cases/errors/resource-not-found-error.js'
import { makeGetPetDetailsUseCase } from '../../../use-cases/factories/make-get-pet-details-use-case.js'

const paramsSchema = z.object({
  petId: z.string(),
})

export async function getPetDetailsController(request: FastifyRequest, reply: FastifyReply) {
  const { petId } = paramsSchema.parse(request.params)

  try {
    const useCase = makeGetPetDetailsUseCase()
    const { pet, org } = await useCase.execute({ petId })

    return reply.status(200).send({
      pet,
      org: {
        id: org.id,
        name: org.name,
        whatsapp: org.whatsapp,
        address: org.address,
        city: org.city,
        state: org.state,
      },
    })
  } catch (err) {
    if (err instanceof ResourceNotFoundError) {
      return reply.status(404).send({ message: err.message })
    }
    throw err
  }
}
