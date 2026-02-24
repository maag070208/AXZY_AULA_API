import { Request, Response } from "express";
import { createTResult } from "../../core/mappers/tresult.mapper";
import {
  addLocation,
  deleteLocation,
  getLocationById,
  getLocations,
  updateLocation,
} from "./location.service";

export const getAllLocations = async (req: Request, res: Response) => {
  try {
    const locations = await getLocations();
    return res.status(200).json(createTResult(locations));
  } catch (error: any) {
    return res.status(500).json(createTResult(null, error.message));
  }
};

export const createLocation = async (req: Request, res: Response) => {
  try {
    const location = await addLocation(req.body);
    return res.status(201).json(createTResult(location));
  } catch (error: any) {
    return res.status(500).json(createTResult(null, error.message));
  }
};

export const updateLocationById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const location = await updateLocation(Number(id), req.body);
    return res.status(200).json(createTResult(location));
  } catch (error: any) {
    return res.status(500).json(createTResult(null, error.message));
  }
};

export const deleteLocationById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const location = await deleteLocation(Number(id));
    return res.status(200).json(createTResult(location));
  } catch (error: any) {
    return res.status(500).json(createTResult(null, error.message));
  }
};
