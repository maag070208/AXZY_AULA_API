import { Router } from "express";
import {
  createLocation,
  deleteLocationById,
  getAllLocations,
  updateLocationById,
} from "./location.controller";

export const locationRoutes = Router();

locationRoutes.get("/", getAllLocations);
locationRoutes.post("/", createLocation);
locationRoutes.put("/:id", updateLocationById);
locationRoutes.delete("/:id", deleteLocationById);
