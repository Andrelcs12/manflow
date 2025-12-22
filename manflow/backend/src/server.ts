import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import projectRoutes from './project/project.routes'
import authRoutes from "./auth/auth.routes";
import userRoutes from "./user/user.routes";

const app = express()

app.use(cors({
origin: '[http://localhost:3000](http://localhost:3000/)',
credentials: true
}))
app.use(cookieParser())
app.use(express.json())

app.use('/api/user', projectRoutes)
app.use("/auth", authRoutes);
app.use("/users", userRoutes);



app.get('/', (req, res) => {
res.json({ message: 'API Manflow rodando – 2025' })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
console.log(`Server rodando na porta ${PORT}`)
})