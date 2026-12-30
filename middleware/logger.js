const fs = require('fs');

const myLogger = function (req, res, next) {
    const time = new Date().toISOString();

    console.log(`[${time}] ${req.method} ${req.originalUrl}`);
    if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') {
        const id = req.params?.id || req.body?.id || 'New Record';

        console.log(`[${time}] Data added/updated for ID: ${id}`);
        console.log('Request Data:', req.body);

        fs.writeFile(`./files/log.txt`, `[${time}] Data added/updated for ID: ${id}`, (err) => {
            if (err) {
                console.log(err);
                res.status(500).send('Error creating file');
            } else {
                res.redirect('/');
            }
        });
    }

    if (req.method === 'DELETE') {
        console.log(`[${time}] Delete request for ID: ${req.params?.id || 'Unknown'}`);
    }
    next();
};

module.exports = myLogger