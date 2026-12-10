// expenseController.js
import expenseModel from "../models/expenseModel.js";
import getDateRange from "../utils/dateFilter.js";
import XLSX from "xlsx";


// ADD EXPENSE
export async function addExpense(req, res){
    const userId = req.user._id;
    const{description, amount, category, date} = req.body;

    try {
        if(!description || !amount || !category || !date){
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            })
        }

        const newExpense = new expenseModel({
                    userId,
                    description,
                    category,
                    amount,
                    date: new Date(date)
        });
        
        await newExpense.save();
        res.json({
            success: true,
            message: "Expense added successfully!"
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server Error.",
            success: false,
        });
    }
}


//GET ALL EXPENSES
export async function getAllExpense(req, res){
    const userId = req.user._id;
    try {
        const expense = await expenseModel.find({userId}).sort({date: -1});
        res.json(expense);
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server Error.",
            success: false,
        });
    }
}


// UPDATE EXPENSE
export async function updateExpense(req, res){
    const {id} = req.params;
    const userId = req.user._id;
    const{description, amount} = req.body;
    
    try {
        const updatedExpense = await expenseModel.findOneAndUpdate(
            {_id: id, userId},
            {description, amount},
            {new: true}
        );
    
        if(!updatedExpense){
            return res.status(404).json({
                mesage: "Expense not found.",
                success:false
            });
        }
        res.json({
            mesage: "Expense updated succesfully!",
            data: updatedExpense,
            success:true
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server Error.",
            success: false,
        });
    }
}


// DELETE EXPENSE
export async function deleteExpense(req, res){
    try {
        const userId = req.user._id; // as said by gpt
        // const expense = await expenseModel.findByIdAndDelete({_id: req.params.id});
        const expense = await expenseModel.findOneAndDelete({_id: req.params.id, userId});
        if(!expense){
            return res.status(404).json({
                mesage: "Expense not found.",
                success:false
            });
        }

        res.json({
            mesage: "Expense deleted succesfully!",
            success:true
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server Error.",
            success: false,
        });
    }
}


//DOWNLOAD EXPENSES
export async function downloadExpenseExcel(req, res){
    const userId = req.user._id;
    try {
        const expense = await expenseModel.find({userId}).sort({date: -1});
        const plainData = expense.map((exp) => ({
            Description: exp.description,
            Amount: exp.amount,
            Category: exp.category,
            Date: new Date(exp.date).toLocaleDateString()
        }));

        const worksheet = XLSX.utils.json_to_sheet(plainData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "expenseModel");
        XLSX.writeFile(workbook, "expense_details.xlsx");
        res.download("expense_details.xlsx")

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server Error.",
            success: false,
        });
    }
}

//GET INCOME OVERVIEW
export async function getExpenseOverview(req, res){
    try {
       const userId = req.user._id; 
       const {range = "monthly"} = req.query;
       const{start, end} = getDateRange(range);

       const expense = await expenseModel.find({
        userId,
        date: {$gte: start, $lte: end},
       }).sort({date: -1})

       const totalExpense = expense.reduce((acc, cur) => acc + cur.amount, 0);
        const averageExpense =
        expense.length > 0 ? totalExpense / expense.length : 0;
        const numberOfTransactions = expense.length;

        const recentTransactions = expense.slice(0, 5);

        res.json({
            data:{
                totalExpense,
                averageExpense,
                numberOfTransactions,
                recentTransactions,
                range
            },
            success:true
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server Error.",
            success: false,
        });
    }
}