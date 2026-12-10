// userController.js
import User from "../models/userModel.js";
import validator from "validator";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;
const TOKEN_EXPIRES = "24h";

const createToken = (userId) =>
  jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: TOKEN_EXPIRES });

//REGISTER USER
export async function registerUser(req, res) {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "All fields are required.",
    });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email.",
    });
  }

  if (password.length < 8) {
    return res.status(400).json({
      success: false,
      message: "Password must be atleast of 8 characters.",
    });
  }

  try {
    if (await User.findOne({ email })) {
      return res.status(409).json({
        message: "User already exists with this email.",
        success: false,
      });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });
    const token = createToken(user._id);

    return res.status(201).json({
      message: "Account created successfully.",
      token,
      user: { id: user._id, name: user.name, email: user.email },
      success: true,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Server Error.",
      success: false,
    });
  }
}

//LOGIN USER
export async function loginUser(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({
      message: "Both fields are required.",
      success: false,
    });
  }

  try {
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password.",
        success: false,
      });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(400).json({
        message: "Invalid email or password.",
        success: false,
      });
    }

    const token = createToken(user._id);
    res.json({
      success: true,
      message: `Welcome back ${user.name}`,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Server Error.",
      success: false,
    });
  }
}

// TO GET USER LOGIN DETAILS
export async function getCurrentUser(req, res) {
  try {
    // const user = await User.findById(req.user.id).select("name email");
    const user = await User.findById(req.user._id).select("name email");
    if (!user) {
      return res.status(404).json({
        message: "User not found.",
        success: false,
      });
    }
    res.json({ success: true, user });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Server Error.",
      success: false,
    });
  }
}

// UPDATE USER PROFILE
export async function updateProfile(req, res) {
  const { name, email } = req.body;
  if (!name || !email || !validator.isEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "Valid email and name are required.",
    });
  }
  try {
    // const exists = await User.findOne({ email, _id: { $ne: req.user.id } });
    const exists = await User.findOne({ email, _id: { $ne: req.user._id } });
    if (exists) {
      return res.status(409).json({
        message: "Email already in use.",
        success: false,
      });
    }

    const user = await User.findByIdAndUpdate(
      // req.user.id,
      req.user._id,
      { name, email },
      { new: true, runValidators: true, select: "name email" },
    );
    res.json({
      success: true,
      user,
      message: "Profile updated successfully.",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Server Error.",
      success: false,
    });
  }
}

// UPDATE PASSWORD
export async function updatePassword(req, res) {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword || newPassword.length < 8) {
    return res.status(400).json({
      message: "Password invalid or too short.",
      success: false,
    });
  }

  try {
    // const user = await User.findById(req.user.id).select("password");
    const user = await User.findById(req.user._id).select("password");

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
        success: false,
      });
    }

    const match = await bcrypt.compare(currentPassword, user.password);
    if (!match) {
      return res.status(401).json({
        success: false,
        message: "Curret password is incorrect.",
      });
    }
    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
    res.json({
        success: true,
        message: "Password changed successfully."
    })
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Server Error.",
      success: false,
    });
  }
}
