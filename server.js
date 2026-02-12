const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    // 1. Determine file path (default to index.html)
    let filePath = req.url === '/' ? './index.html' : '.' + req.url;
    const ext = path.extname(filePath);

    // 2. Simple MIME check so the browser doesn't block your CSS/JS
    const mimeTypes = {
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'text/javascript'
    };

    // 3. Read and serve the file
    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404);
            res.end('File not found');
        } else {
            res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'text/plain' });
            res.end(content);
        }
    });
});

// 4. Start the server
server.listen(8080, () => {
    console.log('Server active at http://localhost:8080');
});