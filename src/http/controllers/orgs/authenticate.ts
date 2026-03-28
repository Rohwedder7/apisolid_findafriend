import type { FastifyRequest, FastifyReply } from 'fastify'
import { z } from 'zod'
import { InvalidCredentialsError } from '../../../use-cases/errors/invalid-credentials-error.js'
import { makeAuthenticateOrgUseCase } from '../../../use-cases/factories/make-authenticate-org-use-case.js'

const bodySchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

export async function authenticateOrgController(request: FastifyRequest, reply: FastifyReply) {
  const { email, password } = bodySchema.parse(request.body)

  try {
    const useCase = makeAuthenticateOrgUseCase()
    const { org } = await useCase.execute({ email, password })

    const token = await reply.jwtSign(
      { sub: org.id },
      { sign: { expiresIn: '7d' } },
    )

    return reply.status(200).send({ token })
  } catch (err) {
    if (err instanceof InvalidCredentialsError) {
      return reply.status(401).send({ message: err.message })
    }
    throw err
  }
}
