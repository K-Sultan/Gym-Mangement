const Member = require("../models/Member");

exports.getStats = async (req, res) => {
    try {
        const now = new Date();

        const totalMembers = await Member.countDocuments();

        const activeMembers = await Member.countDocuments({
            endDate: { $gte: now },
        });

        const expiredMembers = await Member.countDocuments({
            endDate: { $lt: now },
        });

        const expiringSoon = await Member.countDocuments({
            endDate: {
                $gte: now,
                $lte: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000),
            },
        });

        res.json({
            success: true,
            stats: {
                totalMembers,
                activeMembers,
                expiredMembers,
                expiringSoon,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};