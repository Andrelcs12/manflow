import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import projectRoutes from './project/project.routes'

const app = express()

app.use(cors({
origin: '[http://localhost:3000](http://localhost:3000/)',
credentials: true
}))
app.use(cookieParser())
app.use(express.json())

app.use('/api/user', projectRoutes)

app.get('/', (req, res) => {
res.json({ message: 'API Manflow rodando – 2025' })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
console.log(`Server rodando na porta ${PORT}`)
})