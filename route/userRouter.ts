import express from "express";
import { currentUser, login, registration } from "../controller/userController";

export const userRouter = express.Router();

userRouter.route("/registration").post(registration);
userRouter.route("/login").post(login);
userRouter.route("/current").get(currentUser);
