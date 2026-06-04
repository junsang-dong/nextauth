import { config } from 'dotenv'
config({ path: '.env.local' })

import express from 'express'
import type { VercelRequest, VercelResponse } from '@vercel/node'

import loginHandler from './api/auth/login.js'
import logoutHandler from './api/auth/logout.js'
import meHandler from './api/auth/me.js'
import registerHandler from './api/auth/register.js'
import googleHandler from './api/auth/google.js'
import googleCallbackHandler from './api/auth/callback/google.js'

const app = express()
app.use(express.json())

type Handler = (req: VercelRequest, res: VercelResponse) => void | Promise<void>

function wrap(handler: Handler) {
  return (req: express.Request, res: express.Response) => {
    return handler(req as unknown as VercelRequest, res as unknown as VercelResponse)
  }
}

app.post('/api/auth/register', wrap(registerHandler))
app.post('/api/auth/login', wrap(loginHandler))
app.post('/api/auth/logout', wrap(logoutHandler))
app.get('/api/auth/me', wrap(meHandler))
app.get('/api/auth/google', wrap(googleHandler))
app.get('/api/auth/callback/google', wrap(googleCallbackHandler))

const PORT = 5192
app.listen(PORT, () => {
  console.log(`[API] http://localhost:${PORT}`)
})
