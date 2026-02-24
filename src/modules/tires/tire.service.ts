import { Prisma, Tire } from "@prisma/client";
import { prismaClient } from "@src/core/config/database";

export const getTires = async () => {
  return prismaClient.tire.findMany({
    include: {
      provider: true,
      location: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getTireById = async (id: number) => {
  return prismaClient.tire.findUnique({
    where: {
      id,
    },
    include: {
      provider: true,
      location: true,
      movements: true
    },
  });
};

export const addTire = async (data: Prisma.TireCreateInput) => {
  return prismaClient.tire.create({
    data,
    include: {
      provider: true,
      location: true,
    },
  });
};

export const addBulkTires = async (tires: any[]) => {
  // First, get all locations to map names to IDs
  const locations = await prismaClient.location.findMany();
  
  const processedTires = tires.map((tire) => {
    let locationId = null;
    
    // Attempt to map the location name to an existing location ID
    if (tire.locationName) {
      const match = locations.find(
        (loc) => loc.name.toLowerCase() === tire.locationName.toLowerCase()
      );
      if (match) {
        locationId = match.id;
      }
    }
    
    // We remove locationName from the payload as it's not in the DB schema
    const { locationName, ...restTire } = tire;
    
    return {
      ...restTire,
      locationId
    };
  });

  return prismaClient.tire.createMany({
    data: processedTires,
    skipDuplicates: true, // skip if SKU violates unique constraint
  });
};

export const updateTire = async (id: number, data: Prisma.TireUpdateInput) => {
  return prismaClient.tire.update({
    where: {
      id,
    },
    data,
    include: {
      provider: true,
      location: true,
    },
  });
};

export const deleteTire = async (id: number) => {
  return prismaClient.tire.delete({
    where: {
      id,
    },
  });
};
