//  incomeRoute.js
import express from "express";
import isAuthenticated from "../middleware/auth.js";
import { addIncome, deleteIncome, downloadIncomeExcel, getAllIncome, getIncomeOverview, updateIncome } from "../controllers/incomeController.js";

const incomeRouter = express.Router();

incomeRouter.post("/add", isAuthenticated, addIncome);
incomeRouter.get("/get", isAuthenticated, getAllIncome);

incomeRouter.put("/update/:id", isAuthenticated, updateIncome);
incomeRouter.get("/downloadexcel", isAuthenticated, downloadIncomeExcel);

incomeRouter.delete("/delete/:id", isAuthenticated, deleteIncome);
incomeRouter.get("/overview", isAuthenticated, getIncomeOverview);


export default incomeRouter;
