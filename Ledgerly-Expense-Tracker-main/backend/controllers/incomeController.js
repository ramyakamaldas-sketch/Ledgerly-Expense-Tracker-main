// incomeController.js
import incomeModel from "../models/incomeModel.js";
import XLSX from "xlsx";
import getDateRange from "../utils/dateFilter.js";

// ADD INCOME
export async function addIncome(req, res){
    const userId = req.user._id;
    const{description, amount, category, date} = req.body;

    try {
        if(!description || !amount || !category || !date){
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            })
        }

        const newIncome = new incomeModel({
            userId,
            description,
            category,
            amount,
            date: new Date(date)
        });

        await newIncome.save();
        res.json({
                success: true,
                message: "Income added successfully!"
            })


    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server Error.",
            success: false,
        });
    }
}


//GET ALL INCOME
export async function getAllIncome(req, res){
    const userId = req.user._id;
    try {
        const income = await incomeModel.find({userId}).sort({date: -1});
        res.json(income);
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server Error.",
            success: false,
        });
    }

}


// UPDATE INCOME
export async function updateIncome(req, res){
    const {id} = req.params;
    const userId = req.user._id;
    const{description, amount} = req.body;

    try {
        const updatedIncome = await incomeModel.findOneAndUpdate(
            {_id: id, userId},
            {description, amount},
            {new: true}
        );

        if(!updatedIncome){
            return res.status(404).json({
                mesage: "Income not found.",
                success:false
            });
        }
        res.json({
            mesage: "Income updated succesfully!",
            data: updatedIncome,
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


// DELETE INCOME
export async function deleteIncome(req, res){
    try {
        const userId = req.user._id; // as said by gpt
        // const income = await incomeModel.findByIdAndDelete({_id: req.params.id});
        const income = await incomeModel.findOneAndDelete({_id: req.params.id, userId});
        if(!income){
            return res.status(404).json({
                mesage: "Income not found.",
                success:false
            });
        }

        res.json({
            mesage: "Income deleted succesfully!",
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


// DOWNLOAD INCOME DATA IN EXCEL SHEET
export async function downloadIncomeExcel(req, res){
    const userId = req.user._id;
    try {
        const income = await incomeModel.find({userId}).sort({date: -1});
        const plainData = income.map((inc) => ({
            Description: inc.description,
            Amount: inc.amount,
            Category: inc.category,
            Date: new Date(inc.date).toLocaleDateString()
        }));

        const worksheet = XLSX.utils.json_to_sheet(plainData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "incomeModel");
        XLSX.writeFile(workbook, "income_details.xlsx");
        res.download("income_details.xlsx")

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server Error.",
            success: false,
        });
    }
}


//GET INCOME OVERVIEW
export async function getIncomeOverview(req, res){
    try {
       const userId = req.user._id; 
       const {range = "monthly"} = req.query;
       const{start, end} = getDateRange(range);

       const incomes = await incomeModel.find({
        userId,
        date: {$gte: start, $lte: end},
       }).sort({date: -1})

       
        const totalIncome = incomes.reduce((acc, cur) => acc + cur.amount, 0);
        const averageIncome = incomes.length > 0 ? totalIncome / incomes.length : 0;
        const numberOfTransactions = incomes.length;

        const recentTransactions = incomes.slice(0, 9);

        res.json({
            data:{
                totalIncome,
                averageIncome,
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

