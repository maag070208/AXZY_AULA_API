import { Request, Response } from "express";
import { createTResult } from "../../core/mappers/tresult.mapper";
import {
  addService,
  deleteService,
  getServiceById,
  getServices,
  updateService,
} from "./service.service";

export const getAllServices = async (req: Request, res: Response) => {
  try {
    const services = await getServices();
    return res.status(200).json(createTResult(services));
  } catch (error: any) {
    return res.status(500).json(createTResult(null, error.message));
  }
};

export const getSingleService = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const service = await getServiceById(Number(id));
    if (!service) {
      return res.status(404).json(createTResult(null, "Servicio no encontrado"));
    }
    return res.status(200).json(createTResult(service));
  } catch (error: any) {
    return res.status(500).json(createTResult(null, error.message));
  }
};

export const createService = async (req: Request, res: Response) => {
  try {
    const service = await addService(req.body);
    return res.status(201).json(createTResult(service));
  } catch (error: any) {
    return res.status(500).json(createTResult(null, error.message));
  }
};

export const updateServiceById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const service = await updateService(Number(id), req.body);
    return res.status(200).json(createTResult(service));
  } catch (error: any) {
    return res.status(500).json(createTResult(null, error.message));
  }
};

export const deleteServiceById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const service = await deleteService(Number(id));
    return res.status(200).json(createTResult(service));
  } catch (error: any) {
    return res.status(500).json(createTResult(null, error.message));
  }
};
