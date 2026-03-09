import Fastify from 'fastify'
import { authHook } from './auth.js'
import dotenv from 'dotenv'
dotenv.config()

const fastify = Fastify({ logger: true })
authHook(fastify)

fastify.get('/api/health', async () => ({ status: 'ok' }))

const port = process.env.PORT || 3000
fastify.listen({ port, host: '0.0.0.0' })
  .then(() => console.log(`API running on port ${port}`))
  .catch(err => { console.error(err); process.exit(1) })
