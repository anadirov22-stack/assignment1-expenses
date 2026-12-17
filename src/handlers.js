
const { readAll, writeAll } = require('./storage');
const { validateExpense } = require('./validate');
const { sendJson, parseBody } = require('./utils');
const { randomUUID } = require('crypto');

async function getAll(req, res, url) {
    let expenses = await readAll();

    const category = url.searchParams.get('category');

    if (category) {
        expenses = expenses.filter(
            expense => expense.category.toLowerCase() === category.toLowerCase()
        );
    }

    sendJson(res, 200, {
        count: expenses.length,
        data: expenses
    });
}

async function getOne(req, res, id) {
    const expenses = await readAll();
    const expense = expenses.find(item => item.id === id);

    if (!expense) {
        return sendJson(res, 404, {
            error: {
                status: 404,
                message: 'Expense not found'
            }
        });
    }

    sendJson(res, 200, { data: expense });
}

async function create(req, res) {
    const body = await parseBody(req);
    const errors = validateExpense(body);

    if (errors.length > 0) {
        return sendJson(res, 400, {
            error: {
                status: 400,
                message: 'Validation failed',
                details: errors
            }
        });
    }

    const expenses = await readAll();
    const now = new Date().toISOString();

    const expense = {
        id: randomUUID(),
        description: body.description,
        amount: body.amount,
        category: body.category,
        date: body.date,
        createdAt: now,
        updatedAt: now
    };

    expenses.push(expense);
    await writeAll(expenses);

    sendJson(res, 201, { data: expense }, {
        Location: `/api/expenses/${expense.id}`
    });
}

async function update(req, res, id, isPartial = false) {
    const expenses = await readAll();
    const index = expenses.findIndex(item => item.id === id);

    if (index === -1) {
        return sendJson(res, 404, {
            error: {
                status: 404,
                message: 'Expense not found'
            }
        });
    }

    const body = await parseBody(req);
    const errors = validateExpense(body, isPartial);

    if (errors.length > 0) {
        return sendJson(res, 400, {
            error: {
                status: 400,
                message: 'Validation failed',
                details: errors
            }
        });
    }

    const updatedExpense = {
        ...expenses[index],
        ...body,
        id: expenses[index].id,
        createdAt: expenses[index].createdAt,
        updatedAt: new Date().toISOString()
    };

    expenses[index] = updatedExpense;
    await writeAll(expenses);

    sendJson(res, 200, { data: updatedExpense });
}

async function remove(req, res, id) {
    const expenses = await readAll();
    const index = expenses.findIndex(item => item.id === id);

    if (index === -1) {
        return sendJson(res, 404, {
            error: {
                status: 404,
                message: 'Expense not found'
            }
        });
    }

    expenses.splice(index, 1);
    await writeAll(expenses);

    res.writeHead(204);
    res.end();
}

module.exports = {
    getAll,
    getOne,
    create,
    update,
    remove
};
