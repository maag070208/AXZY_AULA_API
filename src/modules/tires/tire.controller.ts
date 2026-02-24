import { Request, Response } from "express";
import { createTResult } from "../../core/mappers/tresult.mapper";
import {
  addBulkTires,
  addTire,
  deleteTire,
  getTireById,
  getTires,
  updateTire,
} from "./tire.service";

export const getAllTires = async (req: Request, res: Response) => {
  try {
    const tires = await getTires();
    return res.status(200).json(createTResult(tires));
  } catch (error: any) {
    return res.status(500).json(createTResult(null, error.message));
  }
};

export const getSingleTire = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const tire = await getTireById(Number(id));
    if (!tire) {
      return res.status(404).json(createTResult(null, "Llanta no encontrada"));
    }
    return res.status(200).json(createTResult(tire));
  } catch (error: any) {
    return res.status(500).json(createTResult(null, error.message));
  }
};

export const createTire = async (req: Request, res: Response) => {
  try {
    const tire = await addTire(req.body);
    return res.status(201).json(createTResult(tire));
  } catch (error: any) {
    return res.status(500).json(createTResult(null, error.message));
  }
};

export const bulkCreateTires = async (req: Request, res: Response) => {
  try {
    const { tires } = req.body;
    if (!tires || !Array.isArray(tires)) {
       return res.status(400).json(createTResult(null, "Estructura inválida. Se espera un arreglo de llantas."));
    }
    const result = await addBulkTires(tires);
    return res.status(201).json(createTResult(result, "Carga masiva exitosa"));
  } catch (error: any) {
    return res.status(500).json(createTResult(null, error.message));
  }
};

export const updateTireById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const tire = await updateTire(Number(id), req.body);
    return res.status(200).json(createTResult(tire));
  } catch (error: any) {
    return res.status(500).json(createTResult(null, error.message));
  }
};

export const deleteTireById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const tire = await deleteTire(Number(id));
    return res.status(200).json(createTResult(tire));
  } catch (error: any) {
    return res.status(500).json(createTResult(null, error.message));
  }
};
