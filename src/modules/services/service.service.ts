import { Prisma, Service } from "@prisma/client";
import { prismaClient } from "@src/core/config/database";

export const getServices = async () => {
  return prismaClient.service.findMany({
    orderBy: {
      name: "asc",
    },
  });
};

export const getServiceById = async (id: number) => {
  return prismaClient.service.findUnique({
    where: {
      id,
    },
  });
};

export const addService = async (data: Prisma.ServiceCreateInput) => {
  return prismaClient.service.create({
    data,
  });
};

export const updateService = async (id: number, data: Prisma.ServiceUpdateInput) => {
  return prismaClient.service.update({
    where: {
      id,
    },
    data,
  });
};

export const deleteService = async (id: number) => {
  return prismaClient.service.delete({
    where: {
      id,
    },
  });
};
