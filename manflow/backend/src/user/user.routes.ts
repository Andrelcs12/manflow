import { Router } from "express";
import { createFirstUser, createUser } from "./user.contoller";
import { authMiddleware } from "../middleware/auth.middleware";
import { requireRole } from "../middleware/role.middleware"

const router = Router();

router.post("/create-first-user", createFirstUser);

router.post(
  "/create-user",
  authMiddleware,
  requireRole(["ADMIN"]),
  createUser
);


export default router;
