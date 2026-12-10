// userRoute.js
import express from "express";
import { getCurrentUser, loginUser, registerUser, updatePassword, updateProfile } from "../controllers/userController.js";
import isAuthenticated from "../middleware/auth.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);

// PROTECTED ROUTES
userRouter.get("/me", isAuthenticated, getCurrentUser);
userRouter.put("/profile", isAuthenticated, updateProfile);
userRouter.put("/password", isAuthenticated, updatePassword);

export default userRouter;
