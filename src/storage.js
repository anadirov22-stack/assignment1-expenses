
const fs = require('fs/promises');
const path = require('path');

const dataFile = path.join(__dirname, '../data/expenses.json');

async function readAll() {
    try {
        const data = await fs.readFile(dataFile, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            await fs.writeFile(dataFile, '[]');
            return [];
        }

        throw error;
    }
}

async function writeAll(expenses) {
    await fs.writeFile(
        dataFile,
        JSON.stringify(expenses, null, 2)
    );
}

module.exports = {
    readAll,
    writeAll
};
