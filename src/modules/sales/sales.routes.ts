import { Router } from "express";
import { createSale, fetchSales } from "./sales.controller";

export const saleRoutes = Router();

saleRoutes.post("/", createSale);
saleRoutes.get("/", fetchSales);
