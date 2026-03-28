import axios from 'axios'

export const api = axios.create({
  baseURL: '/api',
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('@findafriend:token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export interface Org {
  id: string
  name: string
  whatsapp: string
  address: string
  city: string
  state: string
}

export interface Pet {
  id: string
  name: string
  description: string
  age: string
  size: string
  energy_level: string
  independence: string
  environment: string
  org_id: string
}

export interface PetDetails {
  pet: Pet
  org: Org
}

export const authService = {
  login: (email: string, password: string) =>
    api.post<{ token: string }>('/sessions', { email, password }),

  register: (data: {
    name: string
    email: string
    password: string
    whatsapp: string
    address: string
    city: string
    state: string
    zip_code: string
    latitude: number
    longitude: number
  }) => api.post('/orgs', data),
}

export const petsService = {
  fetchByCity: (filters: {
    city: string
    age?: string
    size?: string
    energy_level?: string
    independence?: string
    environment?: string
  }) => api.get<{ pets: Pet[] }>('/pets', { params: filters }),

  getDetails: (petId: string) =>
    api.get<PetDetails>(`/pets/${petId}`),

  create: (data: {
    name: string
    description: string
    age: string
    size: string
    energy_level: string
    independence: string
    environment: string
  }) => api.post<{ pet: Pet }>('/orgs/pets', data),
}
