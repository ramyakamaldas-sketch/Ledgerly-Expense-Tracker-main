// dashboardRoute.js
import express from "express";
import isAuthenticated from "../middleware/auth.js";
import { getDashboardOverview } from "../controllers/dashboardController.js";

const dashboardRouter = express.Router();

dashboardRouter.get("/", isAuthenticated, getDashboardOverview);

export default dashboardRouter;
