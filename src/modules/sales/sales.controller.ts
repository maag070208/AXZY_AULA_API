import { Request, Response } from "express";
import { createTResult } from "../../core/mappers/tresult.mapper";
import { processSale, SaleCreateBody, getSales } from "./sales.service";

export const createSale = async (req: Request, res: Response) => {
  try {
    const data: SaleCreateBody = req.body;
    
    // Basic validations
    if (!data.sessionId || !data.userId || !data.paymentMethod) {
         return res.status(400).json(createTResult(null, "Faltan parámetros obligatorios: Session, Cajero o Método de Pago."));
    }
    
    if (data.total === undefined || data.total < 0) {
        return res.status(400).json(createTResult(null, "Total de la venta inválido."));
    }

    const saleResult = await processSale(data);
    return res.status(201).json(createTResult(saleResult));
  } catch (error: any) {
    return res.status(400).json(createTResult(null, error.message)); // Internal processSale handles logic business throws natively
  }
};

export const fetchSales = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate, userId } = req.query;
    
    const options: any = {};
    if (startDate) options.startDate = new Date(startDate as string);
    if (endDate) {
       const end = new Date(endDate as string);
       end.setHours(23, 59, 59, 999);
       options.endDate = end;
    }
    if (userId) options.userId = Number(userId);

    const sales = await getSales(options);
    return res.status(200).json(createTResult(sales));
  } catch (error: any) {
    return res.status(500).json(createTResult(null, "Error al obtener historial de ventas: " + error.message));
  }
};
