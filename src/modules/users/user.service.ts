import { prismaClient } from "@src/core/config/database";

export const getUsers = async () => {
  return prismaClient.user.findMany();
};

export const getUserByUsername = async (username: string) => {
  return prismaClient.user.findFirst({
    where: {
      username,
    },
  });
};

export const addUser = async (data: any) => {
  return prismaClient.user.create({
    data,
  });
};

export const updateUser = async (id: number, data: any) => {
  return prismaClient.user.update({
    where: {
      id,
    },
    data,
  });
};
