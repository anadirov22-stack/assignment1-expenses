
const test = require('node:test');
const assert = require('node:assert/strict');

const { validateExpense } = require('../src/validate');

test('valid expense returns no errors', () => {
    const expense = {
        description: 'Groceries',
        amount: 15000,
        category: 'Food',
        date: '2026-12-10'
    };

    assert.deepEqual(validateExpense(expense), []);
});

test('negative amount is rejected', () => {
    const expense = {
        description: 'Groceries',
        amount: -100,
        category: 'Food',
        date: '2026-12-10'
    };

    assert.ok(validateExpense(expense).includes(
        'amount must be a number greater than 0'
    ));
});

test('empty description is rejected', () => {
    const expense = {
        description: ' ',
        amount: 100,
        category: 'Food',
        date: '2026-12-10'
    };

    assert.ok(validateExpense(expense).includes(
        'description is required and must be a non-empty string'
    ));
});

test('invalid date is rejected', () => {
    const expense = {
        description: 'Groceries',
        amount: 100,
        category: 'Food',
        date: '2026-02-30'
    };

    assert.ok(validateExpense(expense).includes(
        'date must be a valid date in YYYY-MM-DD format'
    ));
});

test('partial update validates only supplied fields', () => {
    assert.deepEqual(
        validateExpense({ amount: 500 }, true),
        []
    );
});
