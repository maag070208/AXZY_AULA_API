import Router from "express";
import { createUser, getAllUsers, login, updateUserController } from "./user.controller";

const router = Router();

router.get("/", getAllUsers);
router.post("/login", login);
router.post("/", createUser);
router.put("/:id", updateUserController);

export default router;
