import { CashRegisterSession, Prisma, SessionStatus } from "@prisma/client";
import { prismaClient } from "@src/core/config/database";

export const getActiveSession = async (userId: number) => {
  return prismaClient.cashRegisterSession.findFirst({
    where: {
      userId,
      status: SessionStatus.ABIERTA,
    },
    include: {
      user: true,
      expenses: true,
    }
  });
};

export const openSession = async (
  userId: number,
  initialAmount: number
) => {
  // Verificamos que no haya una sesión ya abierta
  const activeSession = await getActiveSession(userId);
  if (activeSession) {
    throw new Error("Ya existe un turno de caja abierto para este usuario.");
  }

  return prismaClient.cashRegisterSession.create({
    data: {
      userId,
      initialAmount,
      status: SessionStatus.ABIERTA,
    },
  });
};

export const closeSession = async (sessionId: number, finalAmountExpected: number, finalAmountReal: number) => {
  const session = await prismaClient.cashRegisterSession.findUnique({
    where: { id: sessionId },
  });

  if (!session) {
    throw new Error("El turno de caja no fue encontrado.");
  }
  if (session.status === SessionStatus.CERRADA) {
    throw new Error("El turno de caja ya se encuentra cerrado.");
  }

  // The difference calculates if there is money missing or extra
  const difference = finalAmountReal - finalAmountExpected;

  return prismaClient.cashRegisterSession.update({
    where: { id: sessionId },
    data: {
      closeDate: new Date(),
      status: SessionStatus.CERRADA,
      difference,
    },
  });
};

// Internal service function to increment totalSales when a sale is completed within an active session
export const addSaleToSession = async (sessionId: number, amount: number) => {
    return prismaClient.cashRegisterSession.update({
        where: { id: sessionId },
        data: {
            totalSales: {
                increment: amount
            }
        }
    });
};
