import { Prisma, SystemSetting } from "@prisma/client";
import { prismaClient } from "@src/core/config/database";

export const getSystemSettings = async () => {
  let settings = await prismaClient.systemSetting.findFirst();
  if (!settings) {
    settings = await prismaClient.systemSetting.create({
      data: {
        businessName: "Llantera",
        cashRegisterLimit: 5000,
      },
    });
  }
  return settings;
};

export const updateSystemSettings = async (id: number, data: Prisma.SystemSettingUpdateInput) => {
  return prismaClient.systemSetting.update({
    where: {
      id,
    },
    data,
  });
};
