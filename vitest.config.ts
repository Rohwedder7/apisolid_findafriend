import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['src/**/*.spec.ts'],
    env: {
      DATABASE_URL: 'postgresql://docker:docker@localhost:5432/findafriend_test',
      JWT_SECRET: 'test-secret-key',
      NODE_ENV: 'test',
    },
    fileParallelism: false,
  },
})
