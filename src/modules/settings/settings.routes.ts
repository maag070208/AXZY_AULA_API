import { Router } from "express";
import { fetchSettings, updateSettings } from "./settings.controller";

export const settingsRoutes = Router();

settingsRoutes.get("/", fetchSettings);
settingsRoutes.put("/:id", updateSettings);
