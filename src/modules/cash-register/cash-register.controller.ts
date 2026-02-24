import { Request, Response } from "express";
import { createTResult } from "../../core/mappers/tresult.mapper";
import {
  closeSession,
  getActiveSession,
  openSession,
} from "./cash-register.service";

// Middleware should ideally inject user ID, for now we will expect it in body/query or params. Assuming req.body.userId or similar authentication payload.
export const fetchActiveSession = async (req: Request, res: Response) => {
  try {
    const userId = Number(req.query.userId || req.body.userId);
    if (!userId) {
        return res.status(400).json(createTResult(null, "ID de usuario requerido"));
    }
    const session = await getActiveSession(userId);
    return res.status(200).json(createTResult(session || null));
  } catch (error: any) {
    return res.status(500).json(createTResult(null, error.message));
  }
};

export const createOpenSession = async (req: Request, res: Response) => {
  try {
    const { userId, initialAmount } = req.body;
    if (!userId || initialAmount === undefined) {
         return res.status(400).json(createTResult(null, "Solicitud inválida. Faltan parámetros."));
    }
    const session = await openSession(Number(userId), Number(initialAmount));
    return res.status(201).json(createTResult(session));
  } catch (error: any) {
    return res.status(400).json(createTResult(null, error.message)); // Using 400 to propagate custom thrown errors like "Ya existe turno"
  }
};

export const handleCloseSession = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { finalAmountExpected, finalAmountReal } = req.body;
    
    if (finalAmountExpected === undefined || finalAmountReal === undefined) {
         return res.status(400).json(createTResult(null, "Faltan los montos final esperado o real para procesar el corte."));
    }

    const session = await closeSession(
        Number(id), 
        Number(finalAmountExpected), 
        Number(finalAmountReal)
    );
    return res.status(200).json(createTResult(session));
  } catch (error: any) {
    return res.status(400).json(createTResult(null, error.message));
  }
};
