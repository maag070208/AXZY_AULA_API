import { Request, Response } from "express";
import { createTResult } from "@src/core/mappers/tresult.mapper";
import { addUser, getUserByUsername, getUsers } from "./user.service";
import {
  comparePassword,
  generateJWT,
  hashPassword,
} from "@src/core/utils/security";

export const login = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    const user = await getUserByUsername(username);
    console.log(user);
    if (!user) {
      return res.status(401).json(createTResult("", "Usuario no encontrado", false));
    }

    const isPasswordValid = await comparePassword(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json(createTResult("", "Contras`eña incorrecta", false));
    }

    if (user.role !== "ADMIN" && user.role !== "CAJERO") {
      return res.status(403).json(createTResult("", "Acceso denegado. Tu rol no tiene permisos para ingresar al portal.", false));
    }

    return res.status(200).json(createTResult(await generateJWT(user)));
  } catch (error: any) {
    return res.status(500).json(createTResult("", error.message));
  }
};

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await getUsers();

    return res.status(200).json(createTResult(users));
  } catch (error: any) {
    return res.status(500).json(createTResult("", error.message));
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, lastName, username, password, role } = req.body;

    const existing = await getUserByUsername(username);
    if (existing) {
      return res
        .status(400)
        .json(createTResult(null, "Usuario ya existe"));
    }

    const hashed = await hashPassword(password);

    const user = await addUser({
      name,
      lastName,
      username,
      password: hashed,
      role: role ?? "CAJERO",
    });

    return res.status(201).json(createTResult(user));
  } catch (error: any) {
    return res.status(500).json(createTResult(null, error.message));
  }
};
