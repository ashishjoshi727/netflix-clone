import { User } from "../models/userModel.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

// ✅ LOGIN
export const Login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(401).json({
                message: "Invalid data",
                success: false
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password",
                success: false
            });
        }

        const isMatch = await bcryptjs.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password",
                success: false
            });
        }

        const token = jwt.sign(
            { id: user._id },
            "dfbvdkjzfnvkjzdnfvkzdnjf",
            { expiresIn: "1h" }
        );

        return res.status(200)
            .cookie("token", token, {
                httpOnly: true,
                sameSite: "lax"
            })
            .json({
                message: `Welcome back ${user.fullName}`,
                success: true,
                user
            });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Something went wrong",
            success: false
        });
    }
};

// ✅ LOGOUT
export const Logout = async (req, res) => {
    return res.status(200)
        .cookie("token", "", {
            expires: new Date(Date.now()),
            httpOnly: true
        })
        .json({
            message: "User logged out successfully",
            success: true
        });
};

// ✅ REGISTER
export const Register = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;

        if (!fullName || !email || !password) {
            return res.status(401).json({
                message: "Invalid data",
                success: false
            });
        }

        const user = await User.findOne({ email });

        if (user) {
            return res.status(401).json({
                message: "This email is already used",
                success: false,
            });
        }

        const hashedPassword = await bcryptjs.hash(password, 10);

        await User.create({
            fullName,
            email,
            password: hashedPassword
        });

        return res.status(201).json({
            message: "Account created successfully.",
            success: true,
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Something went wrong",
            success: false
        });
    }
};