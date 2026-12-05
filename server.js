import 'dotenv/config'
import express from 'express'
import userRoutes from './src/routes/userRoutes.js'
import authRoutes from './src/routes/authRoutes.js'

const port = process.env.SERVER_PORT

const app = express()

app.use(express.json())

app.use('/users', userRoutes)
app.use('/auth', authRoutes)
app.listen(port, () => {
    console.log("servidor rodando na porta " + port)
})