import { Router } from "express";
import {
  createService,
  deleteServiceById,
  getAllServices,
  getSingleService,
  updateServiceById,
} from "./service.controller";

export const serviceRoutes = Router();

serviceRoutes.get("/", getAllServices);
serviceRoutes.post("/", createService);
serviceRoutes.get("/:id", getSingleService);
serviceRoutes.put("/:id", updateServiceById);
serviceRoutes.delete("/:id", deleteServiceById);
