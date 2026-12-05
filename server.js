import 'dotenv/config'
import express from 'express'
import userRoutes from './src/routes/userRoutes.js'

const port = process.env.SERVER_PORT

const app = express()

app.use(express.json())

app.use('/users', userRoutes)

app.listen(port, () => {
    console.log("servidor rodando na porta " + port)
})