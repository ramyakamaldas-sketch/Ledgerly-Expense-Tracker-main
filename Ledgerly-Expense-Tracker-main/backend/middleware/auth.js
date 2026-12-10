import User from "../models/userModel.js";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

export default async function isAuthenticated(req, res, next){
    // GRAB TOKEN
    const authHeader = req.headers.authorization;
    if(!authHeader || !authHeader.startsWith("Bearer ")){
        return res.status(401).json({
            success: false,
            message: "Not authorized or token missing"
        });
    }
    const token = authHeader.split(" ")[1]

    // VERIFY TOKEN
    try {
        const payload = jwt.verify(token, JWT_SECRET);
        const user = await User.findById(payload.id).select("-password");

        if (!user) {
            return res.status(401).json({
                message: "User not found",
                success: false,
            })
        }

        req.user = user;
        next();
    } catch (error) {
        console.log("JWT verification failed:",error);
        return res.status(401).json({
        message: "Token invalid or expired.",
        success: false,
    });
    }
}