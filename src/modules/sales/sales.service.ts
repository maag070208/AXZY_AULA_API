import { PaymentType, SaleStatus } from "@prisma/client";
import { prismaClient } from "@src/core/config/database";
import { addSaleToSession } from "../cash-register/cash-register.service";

interface ServiceItem {
  serviceId: number;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

interface TireItem {
  tireId: number;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface SaleCreateBody {
  userId: number;
  sessionId: number; // Mandatory, ensures sale falls under a cash cut
  subtotal: number;
  discount: number;
  taxes: number;
  total: number;
  paymentMethod: PaymentType;
  tires?: TireItem[];
  services?: ServiceItem[];
}

export const processSale = async (data: SaleCreateBody) => {
  return prismaClient.$transaction(async (tx) => {
    // 1. Validar el turno de caja por SessionId
    const session = await tx.cashRegisterSession.findUnique({
      where: { id: data.sessionId },
    });

    if (!session || session.status === "CERRADA") {
      throw new Error("El turno de caja provisto no es válido o está cerrado.");
    }

    // 2. Crear la venta principal
    const sale = await tx.sale.create({
      data: {
        userId: data.userId,
        subtotal: data.subtotal,
        discount: data.discount,
        taxes: data.taxes,
        total: data.total,
        paymentMethod: data.paymentMethod,
        status: SaleStatus.COMPLETADA,
      },
    });

    // 3. Registrar Llantas (Tires) y descontar Inventario
    if (data.tires && data.tires.length > 0) {
      for (const item of data.tires) {
        // Consultar stock y disponibilidad
        const tireStock = await tx.tire.findUnique({ where: { id: item.tireId } });
        if (!tireStock || tireStock.currentStock < item.quantity) {
          throw new Error(`Inventario insuficiente para el SKU: ${tireStock?.sku || item.tireId}. Stock actual: ${tireStock?.currentStock || 0}`);
        }

        // Crear registro en SaleItemTire
        await tx.saleItemTire.create({
          data: {
            saleId: sale.id,
            tireId: item.tireId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            subtotal: item.subtotal,
          },
        });

        // Descontar inventario
        await tx.tire.update({
          where: { id: item.tireId },
          data: {
            currentStock: tireStock.currentStock - item.quantity,
          },
        });

        // Registrar Movement History (Kardex Inventario)
        await tx.inventoryMovement.create({
             data: {
                 tireId: item.tireId,
                 userId: data.userId,
                 type: "SALIDA",
                 source: "VENTA",
                 quantity: item.quantity,
                 notes: `Venta POS #${sale.id}`
             }
        });
      }
    }

    // 4. Registrar Servicios
    if (data.services && data.services.length > 0) {
      for (const item of data.services) {
        // Crear registro en SaleItemService
        await tx.saleItemService.create({
          data: {
            saleId: sale.id,
            serviceId: item.serviceId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            subtotal: item.subtotal,
          },
        });
      }
    }

    // 5. Acumular el valor al totalSales del Turno (Session) a través del internal service.
    // Increment only if paid in EFECTIVO (or dynamically handle it). Currently, typical cash registers increment overall.
    if (data.paymentMethod === "EFECTIVO") {
        await tx.cashRegisterSession.update({
            where: { id: data.sessionId },
            data: {
                totalSales: {
                    increment: data.total
                }
            }
        });
    }

    return sale;
  });
};

export const getSales = async (options: { startDate?: Date, endDate?: Date, userId?: number }) => {
  const whereClause: any = {};

  if (options.startDate || options.endDate) {
    whereClause.date = {};
    if (options.startDate) {
      whereClause.date.gte = options.startDate;
    }
    if (options.endDate) {
      whereClause.date.lte = options.endDate;
    }
  }

  if (options.userId) {
    whereClause.userId = options.userId;
  }

  return prismaClient.sale.findMany({
    where: whereClause,
    orderBy: {
      createdAt: 'desc',
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          lastName: true,
          username: true,
        },
      },
      tireItems: {
        include: {
          tire: {
            select: {
              id: true,
              sku: true,
              brand: true,
              model: true,
              size: true,
            },
          },
        },
      },
      serviceItems: {
        include: {
          service: {
            select: {
              id: true,
              name: true,
              category: true,
            },
          },
        },
      },
    },
  });
};
