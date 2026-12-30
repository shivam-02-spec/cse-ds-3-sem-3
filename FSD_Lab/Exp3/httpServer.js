const http = require('node:http');

const port = 3000;

const server = http.createServer((request, response) => {
  response.statusCode = 200;
  response.setHeader('Content-Type', 'text/plain');
  response.setHeader('X-Powered-By', 'Node.js');
  response.end('Hello, World!');
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});
