import express from 'express'
import { routesOfUsers } from './routes/user.routes.js'
import { sequelize } from './db/mysql.db.js'
import cookieParser from 'cookie-parser'
import { routesOfCms } from './routes/cms.routes.js'

const app = express()
const PORT = process.env.PORT ?? 3000

try {
  await sequelize.sync({ force: false })
} catch (error) {
  console.error('error en la base de datos', error.message)
}

app.use(express.json())
app.use(cookieParser())

app.use('/auth', routesOfUsers)
app.use('/api', routesOfCms)

app.get('/', (req, res) => {
  res.send('hola mundo')
})

app.listen(PORT, () => {
  console.log('Your server is running')
})
