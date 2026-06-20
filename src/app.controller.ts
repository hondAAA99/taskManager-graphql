import { config } from 'dotenv'
config()

import express, {
  type Application,
  type NextFunction,
  type Request,
  type Response,
} from 'express'
import { createHandler } from 'graphql-http/lib/use/express'
import schema from './module/graphql/graphql.schema.js'
import mongoose from 'mongoose'

const app: Application = express()
const port = 3000

async function bootstrab() {
  app.use(express.json())
  await mongoose
    .connect(process.env.mongo_uri!)
    .then(() => {
      console.log('connected to database successfully ')
    })
    .catch(err => {
      console.log('error when connecting to database')
    })
  app.post('/graphql', createHandler({ schema }))

  app.all('/', (req, res) => {
    res.json({ hello: 'hello from server' })
  })

  app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    if (err) {
      console.log(err)
      res.status(500).json(err)
    }
  })
  app.listen(port, () => {
    console.log(`app listening on port ${port}`)
  })
}

export default bootstrab
