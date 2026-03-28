import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest'
import request from 'supertest'
import { app } from '../../../app.js'
import { clearDatabase } from '../../../test/setup-e2e.js'

beforeAll(async () => { await app.ready() })
afterAll(async () => { await app.close() })
beforeEach(async () => { await clearDatabase() })

describe('GET /pets/:petId (e2e)', () => {
  it('deve retornar detalhes do pet com whatsapp da ORG', async () => {
    const email = 'org-details-e2e@example.com'
    await request(app.server).post('/orgs').send({
      name: 'Org Details', email, password: '123456',
      whatsapp: '+5511777777777', address: 'Rua B, 2',
      city: 'Manaus', state: 'AM', zip_code: '69000-000',
      latitude: -3.10, longitude: -60.02,
    })
    const { body: authBody } = await request(app.server)
      .post('/sessions').send({ email, password: '123456' })
    const token = authBody.token as string

    const createRes = await request(app.server)
      .post('/orgs/pets')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Bolinha', description: 'Tranquilo', age: 'adulto',
        size: 'pequeno', energy_level: 'baixo', independence: 'alto',
        environment: 'pequeno',
      })
    const petId = createRes.body.pet.id

    const response = await request(app.server).get(`/pets/${petId}`)
    expect(response.status).toBe(200)
    expect(response.body.pet.name).toBe('Bolinha')
    expect(response.body.org.whatsapp).toBe('+5511777777777')
  })

  it('deve retornar 404 para pet inexistente', async () => {
    const response = await request(app.server).get('/pets/pet-inexistente')
    expect(response.status).toBe(404)
  })
})
