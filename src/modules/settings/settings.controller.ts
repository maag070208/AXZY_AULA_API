import { Request, Response } from "express";
import { createTResult } from "../../core/mappers/tresult.mapper";
import { getSystemSettings, updateSystemSettings } from "./settings.service";

export const fetchSettings = async (req: Request, res: Response) => {
  try {
    const settings = await getSystemSettings();
    return res.status(200).json(createTResult(settings));
  } catch (error: any) {
    return res.status(500).json(createTResult(null, error.message));
  }
};

export const updateSettings = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const settings = await updateSystemSettings(Number(id), req.body);
    return res.status(200).json(createTResult(settings));
  } catch (error: any) {
    return res.status(500).json(createTResult(null, error.message));
  }
};
