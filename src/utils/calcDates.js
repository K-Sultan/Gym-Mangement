const calcEndDate = (type) => {
    const start = new Date();

    switch (type) {
        case "monthly":
            start.setMonth(start.getMonth() + 1);
            break;

        case "3months":
            start.setMonth(start.getMonth() + 3);
            break;

        case "6months":
            start.setMonth(start.getMonth() + 6);
            break;

        case "yearly":
            start.setFullYear(start.getFullYear() + 1);
            break;

        default:
            start.setMonth(start.getMonth() + 1);
    }

    return start;
};

module.exports = calcEndDate;