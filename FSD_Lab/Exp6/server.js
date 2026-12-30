const express = require('express');
const fs = require('node:fs');
const path = require('node:path');

const app = express();
const port = 3001;

app.use(express.static(path.join(__dirname, 'public')));

function serveHtmlFile(response, fileName) {
  const filePath = path.join(__dirname, 'views', fileName);

  fs.readFile(filePath, 'utf8', (error, html) => {
    if (error) {
      console.error(`Error reading ${fileName}:`, error.message);
      response.status(500).send('<h1>500 - Internal Server Error</h1>');
      return;
    }

    response.type('html').status(200).send(html);
  });
}

app.get('/', (request, response) => {
  serveHtmlFile(response, 'index.html');
});

app.get('/about', (request, response) => {
  serveHtmlFile(response, 'about.html');
});

app.get('/contact', (request, response) => {
  serveHtmlFile(response, 'contact.html');
});

app.use((request, response) => {
  response.status(404).send('<h1>404 - Page Not Found</h1>');
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
