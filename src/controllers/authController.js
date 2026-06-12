    const bcrypt = require("bcryptjs");
    const jwt = require("jsonwebtoken");
    const Admin = require("../models/Admin.js");

    exports.register = async (req,res) => {
        try {
            const {username , email , password} = req.body;
            
            const existingAdmin = await Admin.findOne({ email });

            if (existingAdmin) {
                return res.status(400).json({ success: false, message: "Admin already exists" });
            }


            const hashedPassword = await bcrypt.hash(password, 10);

            const admin = await Admin.create({
                username,
                email,
                password : hashedPassword
            });

            res.status(201).json({ success: true, message: "Admin registered successfully" });  
        } catch (error) {
            res.status(500).json({ success: false, message: "Server Error" });
        }
    }

    // LOGIN
    exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const admin = await Admin.findOne({ email });

        if (!admin) {
        return res.status(400).json({
            success: false,
            message: "Invalid credentials",
        });
        }

        const isMatch = await bcrypt.compare(password, admin.password);

        if (!isMatch) {
        return res.status(400).json({
            success: false,
            message: "Invalid credentials",
        });
        }

        const token = jwt.sign(
        { id: admin._id, role: admin.role },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
        );

        res.json({
        success: true,
        token,
        admin: {
            id: admin._id,
            username: admin.username,
            email: admin.email,
        },
        });
    } catch (error) {
        res.status(500).json({
        success: false,
        message: error.message,
        });
    }
    };