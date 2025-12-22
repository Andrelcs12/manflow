import { Router } from "express";
import { criarUser } from "./project.controller";


const router = Router()

router.post("/", criarUser)


export default router;