import { Hono } from 'hono'
import { handle } from 'hono/vercel'

export const config = {
  runtime: 'edge',
}

const app = new Hono().basePath('/api')

app.get('/', (c) => c.text('Hello Hono on Vercel!'))

app.get('/users/:id', (c) => {
  const id = c.req.param('id')
  return c.json({ userId: id, name: 'Ankit' })
})

app.post('/users', async (c) => {
  const body = await c.req.json()
  return c.json({ created: body }, 201)
})

export default handle(app)
