import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest'
import request from 'supertest'
import { app } from '../../../app.js'
import { clearDatabase } from '../../../test/setup-e2e.js'

beforeAll(async () => { await app.ready() })
afterAll(async () => { await app.close() })
beforeEach(async () => { await clearDatabase() })

async function createOrgAndPet(city: string, suffix: string, petOverride = {}) {
  const email = `org-fetch-${suffix}@example.com`
  await request(app.server).post('/orgs').send({
    name: 'Org Test', email, password: '123456',
    whatsapp: '+5511999999999', address: 'Rua A, 1',
    city, state: 'SP', zip_code: '00000-000',
    latitude: -23.55, longitude: -46.63,
  })
  const { body } = await request(app.server).post('/sessions').send({ email, password: '123456' })
  const token = body.token as string

  await request(app.server)
    .post('/orgs/pets')
    .set('Authorization', `Bearer ${token}`)
    .send({
      name: 'Rex', description: 'Brincalhão', age: 'filhote',
      size: 'médio', energy_level: 'alto', independence: 'baixo',
      environment: 'amplo', ...petOverride,
    })

  return token
}

describe('GET /pets (e2e)', () => {
  it('deve listar pets da cidade informada', async () => {
    await createOrgAndPet('Recife', 'fetch-1')
    const response = await request(app.server).get('/pets').query({ city: 'Recife' })
    expect(response.status).toBe(200)
    expect(response.body.pets.length).toBeGreaterThanOrEqual(1)
  })

  it('deve retornar 400 quando a cidade não é informada', async () => {
    const response = await request(app.server).get('/pets')
    expect(response.status).toBe(400)
  })

  it('deve filtrar pets por idade', async () => {
    await createOrgAndPet('Fortaleza', 'fetch-age', { age: 'adulto' })
    const response = await request(app.server)
      .get('/pets')
      .query({ city: 'Fortaleza', age: 'adulto' })
    expect(response.status).toBe(200)
    expect(response.body.pets.every((p: { age: string }) => p.age === 'adulto')).toBe(true)
  })
})
