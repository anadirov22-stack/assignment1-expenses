
const http = require('http');
const router = require('./router');
const { sendJson } = require('./utils');

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
    const startTime = Date.now();
    const startDate = new Date().toISOString();

    // Log every request after the response is finished
    res.on('finish', () => {
        const duration = Date.now() - startTime;

        console.log(
            `[${startDate}] ${req.method} ${req.url} ${res.statusCode} - ${duration}ms`
        );
    });

    try {
        // Send request to router
        await router(req, res);

    } catch (error) {
        console.error('Server error:', error.message);

        if (res.headersSent) {
            res.destroy();
            return;
        }

        // Handle invalid JSON or invalid request body
        if (
            error.message === 'Invalid JSON' ||
            error.message === 'Body must be a JSON object'
        ) {
            return sendJson(res, 400, {
                error: {
                    status: 400,
                    message: error.message
                }
            });
        }

        // Handle unexpected server errors
        sendJson(res, 500, {
            error: {
                status: 500,
                message: 'Internal server error'
            }
        });
    }
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
