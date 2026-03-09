import fs from 'fs'

export function authHook(fastify) {
  const tokenPath = process.env.EMPIRE_TOKEN_PATH
  const validToken = tokenPath && fs.existsSync(tokenPath)
    ? fs.readFileSync(tokenPath, 'utf-8').trim()
    : null

  fastify.addHook('onRequest', async (req, reply) => {
    if (!validToken) return
    const auth = req.headers['authorization']
    if (!auth || !auth.startsWith('Bearer ')) {
      reply.code(401).send({ error: 'Missing or invalid token' })
      return
    }
    const provided = auth.slice(7)
    if (provided !== validToken) {
      reply.code(403).send({ error: 'Forbidden' })
    }
  })
}
