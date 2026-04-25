import { Hono } from 'hono'
import { handle } from 'hono/vercel'
import { createApp } from '../src/app'

export const config = {
  runtime: 'edge',
}

const app = new Hono().basePath('/api')
app.route('/', createApp())

export default handle(app)
