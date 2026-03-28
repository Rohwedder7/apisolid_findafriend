import type { FastifyInstance } from 'fastify'
import { registerOrgController } from '../controllers/orgs/register.js'
import { authenticateOrgController } from '../controllers/orgs/authenticate.js'

export async function orgsRoutes(app: FastifyInstance) {
  app.post('/orgs', registerOrgController)
  app.post('/sessions', authenticateOrgController)
}
