// expenseRoute.js
import express from "express";
import isAuthenticated from "../middleware/auth.js";
import { addExpense, deleteExpense, downloadExpenseExcel, getAllExpense, getExpenseOverview, updateExpense } from "../controllers/expenseController.js";

const expenseRouter = express.Router();

expenseRouter.post("/add", isAuthenticated, addExpense);
expenseRouter.get("/get", isAuthenticated, getAllExpense);

expenseRouter.put("/update/:id", isAuthenticated, updateExpense);
expenseRouter.get("/downloadexcel", isAuthenticated, downloadExpenseExcel);

expenseRouter.delete("/delete/:id", isAuthenticated, deleteExpense);
expenseRouter.get("/overview", isAuthenticated, getExpenseOverview);


export default expenseRouter;
