import { Router } from "express";
import {
  getUsers,
  getUserById,
  patchUserById,
  deleteUserById,
} from "../controllers/users.controller.js";

export const usersRouter = Router();

usersRouter.get("/", getUsers);
usersRouter.get("/:user_id", getUserById);
usersRouter.patch("/:user_id", patchUserById);
usersRouter.delete("/:user_id", deleteUserById);
