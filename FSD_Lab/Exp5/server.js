const http = require('node:http');

const port = 3000;
let data = 'Hello World';

const server = http.createServer((request, response) => {
  console.log(`Request received: ${request.method} ${request.url}`);
  response.setHeader('Content-Type', 'text/plain');

  if (request.method === 'GET' && request.url === '/') {
    response.statusCode = 200;
    response.end('Server is running. Use /data');
  } else if (request.method === 'GET' && request.url === '/data') {
    response.statusCode = 200;
    response.end(data);
  } else if (
    (request.method === 'POST' || request.method === 'PUT') &&
    request.url === '/data'
  ) {
    let body = '';

    request.on('data', (chunk) => {
      body += chunk;
    });

    request.on('end', () => {
      data = body;
      response.statusCode = request.method === 'POST' ? 201 : 200;
      response.end(`${request.method === 'POST' ? 'Data created: ' : 'Data updated: '}${data}`);
    });
  } else if (request.method === 'DELETE' && request.url === '/data') {
    data = '';
    response.statusCode = 200;
    response.end('Data deleted');
  } else {
    response.statusCode = 404;
    response.end('Route not found');
  }
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
