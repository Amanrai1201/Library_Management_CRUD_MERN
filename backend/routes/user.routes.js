import express from "express";
import {
  handleLoginController,
  handleSignUpController,
} from "../controller/user.controller.js";

const UserRouter = express.Router();

UserRouter.post("/signup", handleSignUpController);
UserRouter.post("/login", handleLoginController);

export default UserRouter;
