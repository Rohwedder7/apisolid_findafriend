import fastify from 'fastify'
import fastifyJwt from '@fastify/jwt'
import { ZodError } from 'zod'
import { orgsRoutes } from './http/routes/orgs.routes.js'
import { petsRoutes } from './http/routes/pets.routes.js'

export const app = fastify()

app.register(fastifyJwt, {
  secret: process.env.JWT_SECRET ?? 'findafriend-secret-key',
})

app.register(orgsRoutes)
app.register(petsRoutes)

app.setErrorHandler((error, _request, reply) => {
  if (error instanceof ZodError) {
    return reply.status(400).send({
      message: 'Validation error.',
      issues: error.flatten().fieldErrors,
    })
  }

  if (process.env.NODE_ENV !== 'production') {
    console.error(error)
  }

  return reply.status(500).send({ message: 'Internal server error.' })
})
