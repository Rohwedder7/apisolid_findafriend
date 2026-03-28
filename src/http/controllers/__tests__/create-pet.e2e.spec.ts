import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest'
import request from 'supertest'
import { app } from '../../../app.js'
import { clearDatabase } from '../../../test/setup-e2e.js'

beforeAll(async () => { await app.ready() })
afterAll(async () => { await app.close() })
beforeEach(async () => { await clearDatabase() })

async function createAndAuthOrg(suffix: string) {
  const email = `org-pet-e2e-${suffix}@example.com`
  await request(app.server).post('/orgs').send({
    name: 'Patinhas Felizes',
    email,
    password: '123456',
    whatsapp: '+5511999999999',
    address: 'Rua das Flores, 100',
    city: 'São Paulo',
    state: 'SP',
    zip_code: '01310-100',
    latitude: -23.55052,
    longitude: -46.633308,
  })
  const authResponse = await request(app.server).post('/sessions').send({ email, password: '123456' })
  return authResponse.body.token as string
}

const petPayload = {
  name: 'Rex',
  description: 'Cachorro brincalhão',
  age: 'filhote',
  size: 'médio',
  energy_level: 'alto',
  independence: 'baixo',
  environment: 'amplo',
}

describe('POST /orgs/pets (e2e)', () => {
  it('deve cadastrar pet quando autenticado', async () => {
    const token = await createAndAuthOrg('create-1')
    const response = await request(app.server)
      .post('/orgs/pets')
      .set('Authorization', `Bearer ${token}`)
      .send(petPayload)
    expect(response.status).toBe(201)
    expect(response.body.pet).toHaveProperty('id')
  })

  it('deve retornar 401 ao tentar cadastrar pet sem autenticação', async () => {
    const response = await request(app.server).post('/orgs/pets').send(petPayload)
    expect(response.status).toBe(401)
  })
})
