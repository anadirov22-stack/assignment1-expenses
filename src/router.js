
const {
    getAll,
    getOne,
    create,
    update,
    remove
} = require('./handlers');

const { sendJson } = require('./utils');

async function router(req, res) {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;
    const method = req.method;

    if (pathname === '/') {
        if (method === 'GET') {
            return sendJson(res, 200, {
                message: 'Expenses API',
                student: 'Ali Nadirov',
                group: 'SE-2535',
                variant: 9,
                resource: 'Expenses',
                endpoints: [
                    'GET /api/expenses',
                    'GET /api/expenses/:id',
                    'POST /api/expenses',
                    'PUT /api/expenses/:id',
                    'PATCH /api/expenses/:id',
                    'DELETE /api/expenses/:id'
                ]
            });
        }

        res.setHeader('Allow', 'GET');
        return sendJson(res, 405, {
            error: {
                status: 405,
                message: 'Method not allowed'
            }
        });
    }

    const basePath = '/api/expenses';
    const id = pathname.startsWith(basePath + '/')
        ? pathname.slice(basePath.length + 1)
        : null;

    if (pathname === basePath) {
        if (method === 'GET') return getAll(req, res, url);
        if (method === 'POST') return create(req, res);

        res.setHeader('Allow', 'GET, POST');
        return sendJson(res, 405, {
            error: {
                status: 405,
                message: 'Method not allowed'
            }
        });
    }

    if (id && !id.includes('/')) {
        if (method === 'GET') return getOne(req, res, id);
        if (method === 'PUT') return update(req, res, id, false);
        if (method === 'PATCH') return update(req, res, id, true);
        if (method === 'DELETE') return remove(req, res, id);

        res.setHeader('Allow', 'GET, PUT, PATCH, DELETE');
        return sendJson(res, 405, {
            error: {
                status: 405,
                message: 'Method not allowed'
            }
        });
    }

    return sendJson(res, 404, {
        error: {
            status: 404,
            message: 'Route not found'
        }
    });
}

module.exports = router;
