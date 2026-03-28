import type { FastifyInstance } from 'fastify'
import { verifyJwt } from '../middlewares/verify-jwt.js'
import { createPetController } from '../controllers/pets/create.js'
import { fetchPetsController } from '../controllers/pets/fetch.js'
import { getPetDetailsController } from '../controllers/pets/details.js'

export async function petsRoutes(app: FastifyInstance) {
  app.post('/orgs/pets', { preHandler: [verifyJwt] }, createPetController)
  app.get('/pets', fetchPetsController)
  app.get('/pets/:petId', getPetDetailsController)
}
