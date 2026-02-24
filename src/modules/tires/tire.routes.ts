import { Router } from "express";
import {
  bulkCreateTires,
  createTire,
  deleteTireById,
  getAllTires,
  getSingleTire,
  updateTireById,
} from "./tire.controller";

export const tireRoutes = Router();

tireRoutes.get("/", getAllTires);
tireRoutes.post("/bulk", bulkCreateTires);
tireRoutes.get("/:id", getSingleTire);
tireRoutes.post("/", createTire);
tireRoutes.put("/:id", updateTireById);
tireRoutes.delete("/:id", deleteTireById);
