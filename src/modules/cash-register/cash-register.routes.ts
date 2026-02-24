import { Router } from "express";
import {
  createOpenSession,
  fetchActiveSession,
  handleCloseSession,
} from "./cash-register.controller";

export const cashRegisterRoutes = Router();

// Notice: Get active session using query or body parameter `userId`.
cashRegisterRoutes.get("/active", fetchActiveSession);
cashRegisterRoutes.post("/open", createOpenSession);
cashRegisterRoutes.post("/close/:id", handleCloseSession);
