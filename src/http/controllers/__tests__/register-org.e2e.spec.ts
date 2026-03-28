import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest'
import request from 'supertest'
import { app } from '../../../app.js'
import { clearDatabase } from '../../../test/setup-e2e.js'

beforeAll(async () => { await app.ready() })
afterAll(async () => { await app.close() })
beforeEach(async () => { await clearDatabase() })

const orgPayload = {
  name: 'Patinhas Felizes',
  email: 'org-e2e@example.com',
  password: '123456',
  whatsapp: '+5511999999999',
  address: 'Rua das Flores, 100',
  city: 'São Paulo',
  state: 'SP',
  zip_code: '01310-100',
  latitude: -23.55052,
  longitude: -46.633308,
}

describe('POST /orgs (e2e)', () => {
  it('deve cadastrar uma ORG com sucesso', async () => {
    const response = await request(app.server).post('/orgs').send(orgPayload)
    expect(response.status).toBe(201)
  })

  it('deve retornar 409 ao cadastrar ORG com e-mail duplicado', async () => {
    await request(app.server).post('/orgs').send(orgPayload)
    const response = await request(app.server).post('/orgs').send(orgPayload)
    expect(response.status).toBe(409)
  })

  it('deve retornar 400 ao omitir campos obrigatórios', async () => {
    const response = await request(app.server).post('/orgs').send({
      name: 'Sem WhatsApp',
      email: 'sem@example.com',
      password: '123456',
    })
    expect(response.status).toBe(400)
  })
})
