const Member = require("../models/Member");
const calcEndDate = require("../utils/calcDates");

// CREATE MEMBER
exports.createMember = async (req, res) => {
    try {
        const { name, phone, subscriptionType } = req.body;

        const endDate = calcEndDate(subscriptionType);

        const member = await Member.create({
            name,
            phone,
            subscriptionType,
            endDate,
        });

        res.status(201).json({
            success: true,
            member,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// GET ALL MEMBERS
exports.getMembers = async (req, res) => {
    try {
        const members = await Member.find().sort({ createdAt: -1 });

        res.json({
            success: true,
            members,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};