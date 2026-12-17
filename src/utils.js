
function sendJson(res, statusCode, data, headers = {}) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json; charset=utf-8',
        ...headers
    });

    res.end(JSON.stringify(data));
}

function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                const data = JSON.parse(body);

                if (
                    data === null ||
                    typeof data !== 'object' ||
                    Array.isArray(data)
                ) {
                    reject(new Error('Body must be a JSON object'));
                    return;
                }

                resolve(data);
            } catch (error) {
                reject(new Error('Invalid JSON'));
            }
        });

        req.on('error', reject);
    });
}

module.exports = {
    sendJson,
    parseBody
};
