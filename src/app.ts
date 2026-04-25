import { Hono } from 'hono'

export type User = {
  id: string
  name: string
  email: string
  createdAt: string
}

const users = new Map<string, User>()

export function createApp() {
  const app = new Hono()

  app.get('/', (c) => c.json({ message: 'Users API', endpoints: '/users' }))

  // LIST
  app.get('/users', (c) => {
    return c.json({ data: Array.from(users.values()), count: users.size })
  })

  // READ
  app.get('/users/:id', (c) => {
    const user = users.get(c.req.param('id'))
    if (!user) return c.json({ error: 'User not found' }, 404)
    return c.json(user)
  })

  // CREATE
  app.post('/users', async (c) => {
    const body = await c.req.json().catch(() => null)
    if (!body?.name || !body?.email) {
      return c.json({ error: 'name and email are required' }, 400)
    }

    const user: User = {
      id: crypto.randomUUID(),
      name: String(body.name),
      email: String(body.email),
      createdAt: new Date().toISOString(),
    }
    users.set(user.id, user)
    return c.json(user, 201)
  })

  // UPDATE (full replace)
  app.put('/users/:id', async (c) => {
    const id = c.req.param('id')
    const existing = users.get(id)
    if (!existing) return c.json({ error: 'User not found' }, 404)

    const body = await c.req.json().catch(() => null)
    if (!body?.name || !body?.email) {
      return c.json({ error: 'name and email are required' }, 400)
    }

    const updated: User = {
      ...existing,
      name: String(body.name),
      email: String(body.email),
    }
    users.set(id, updated)
    return c.json(updated)
  })

  // PATCH (partial update)
  app.patch('/users/:id', async (c) => {
    const id = c.req.param('id')
    const existing = users.get(id)
    if (!existing) return c.json({ error: 'User not found' }, 404)

    const body = await c.req.json().catch(() => ({}))
    const updated: User = {
      ...existing,
      ...(body.name && { name: String(body.name) }),
      ...(body.email && { email: String(body.email) }),
    }
    users.set(id, updated)
    return c.json(updated)
  })

  // DELETE
  app.delete('/users/:id', (c) => {
    const id = c.req.param('id')
    if (!users.has(id)) return c.json({ error: 'User not found' }, 404)
    users.delete(id)
    return c.body(null, 204)
  })

  return app
}
