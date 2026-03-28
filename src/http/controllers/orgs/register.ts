import type { FastifyRequest, FastifyReply } from 'fastify'
import { z } from 'zod'
import { OrgAlreadyExistsError } from '../../../use-cases/errors/org-already-exists-error.js'
import { makeRegisterOrgUseCase } from '../../../use-cases/factories/make-register-org-use-case.js'

const bodySchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
  whatsapp: z.string().min(1),
  address: z.string().min(1),
  city: z.string().min(1),
  state: z.string().min(1),
  zip_code: z.string().min(1),
  latitude: z.number(),
  longitude: z.number(),
})

export async function registerOrgController(request: FastifyRequest, reply: FastifyReply) {
  const body = bodySchema.parse(request.body)

  try {
    const useCase = makeRegisterOrgUseCase()
    await useCase.execute(body)
    return reply.status(201).send()
  } catch (err) {
    if (err instanceof OrgAlreadyExistsError) {
      return reply.status(409).send({ message: err.message })
    }
    throw err
  }
}
