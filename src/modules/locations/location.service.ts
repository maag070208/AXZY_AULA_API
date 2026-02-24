import { Location, Prisma } from "@prisma/client";
import { prismaClient } from "@src/core/config/database";

export const getLocations = async () => {
  return prismaClient.location.findMany({
    orderBy: {
      name: "asc",
    },
  });
};

export const getLocationById = async (id: number) => {
  return prismaClient.location.findUnique({
    where: {
      id,
    },
  });
};

export const addLocation = async (data: Prisma.LocationCreateInput) => {
  return prismaClient.location.create({
    data,
  });
};

export const updateLocation = async (
  id: number,
  data: Prisma.LocationUpdateInput
) => {
  return prismaClient.location.update({
    where: {
      id,
    },
    data,
  });
};

export const deleteLocation = async (id: number) => {
  return prismaClient.location.delete({
    where: {
      id,
    },
  });
};
