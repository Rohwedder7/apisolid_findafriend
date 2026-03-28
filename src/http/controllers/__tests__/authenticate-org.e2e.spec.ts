import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest'
import request from 'supertest'
import { app } from '../../../app.js'
import { clearDatabase } from '../../../test/setup-e2e.js'

beforeAll(async () => { await app.ready() })
afterAll(async () => { await app.close() })
beforeEach(async () => { await clearDatabase() })

const orgPayload = {
  name: 'Patinhas Felizes',
  email: 'org-auth-e2e@example.com',
  password: '123456',
  whatsapp: '+5511999999999',
  address: 'Rua das Flores, 100',
  city: 'São Paulo',
  state: 'SP',
  zip_code: '01310-100',
  latitude: -23.55052,
  longitude: -46.633308,
}

describe('POST /sessions (e2e)', () => {
  it('deve autenticar ORG e retornar token', async () => {
    await request(app.server).post('/orgs').send(orgPayload)

    const response = await request(app.server).post('/sessions').send({
      email: orgPayload.email,
      password: orgPayload.password,
    })

    expect(response.status).toBe(200)
    expect(response.body).toHaveProperty('token')
  })

  it('deve retornar 401 com credenciais inválidas', async () => {
    const response = await request(app.server).post('/sessions').send({
      email: 'nao-existe@example.com',
      password: '123456',
    })
    expect(response.status).toBe(401)
  })
})
