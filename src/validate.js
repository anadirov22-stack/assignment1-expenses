
function validateExpense(data, isPartial = false) {
    const errors = [];

    if (!isPartial || data.description !== undefined) {
        if (
            typeof data.description !== 'string' ||
            data.description.trim() === ''
        ) {
            errors.push('description is required and must be a non-empty string');
        }
    }

    if (!isPartial || data.amount !== undefined) {
        if (
            typeof data.amount !== 'number' ||
            data.amount <= 0
        ) {
            errors.push('amount must be a number greater than 0');
        }
    }

    if (!isPartial || data.category !== undefined) {
        if (
            typeof data.category !== 'string' ||
            data.category.trim() === ''
        ) {
            errors.push('category is required and must be a non-empty string');
        }
    }

    if (!isPartial || data.date !== undefined) {
        if (
            typeof data.date !== 'string' ||
            !/^\d{4}-\d{2}-\d{2}$/.test(data.date) ||
            Number.isNaN(Date.parse(data.date)) ||
            new Date(data.date).toISOString().slice(0, 10) !== data.date
        ) {
            errors.push('date must be a valid date in YYYY-MM-DD format');
        }
    }

    return errors;
}

module.exports = {
    validateExpense
};
