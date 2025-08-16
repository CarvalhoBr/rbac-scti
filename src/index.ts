import dotenv from 'dotenv'
import express from 'express'
import userRoutes from './controllers/userController'

dotenv.config({ quiet: true })

const app = express()

app.use(express.json())

app.use('/users', userRoutes)

app.listen(Number(process.env.APP_PORT || 3000), () => {
  console.log(`Server is running on port ${process.env.APP_PORT || 3000}`)
})