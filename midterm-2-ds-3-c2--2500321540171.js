
const express = require('express');
const fs = require('fs');
const path = require('path');
const { MongoClient } = require('mongodb');

const app = express();
const PORT = 3001;

// EXPERIMENT 6: Create HTML files using fs

const views = path.join(__dirname, 'views');

if (!fs.existsSync(views)) {
    fs.mkdirSync(views);
}

fs.writeFileSync(path.join(views, 'index.html'), `
<html>
<head><title>Home</title></head>
<body>
    <h1>Home Page</h1>
    <a href="/">Home</a>
    <a href="/about">About</a>
    <a href="/contact">Contact</a>
    <p>Welcome to Home Page</p>
</body>
</html>
`);

fs.writeFileSync(path.join(views, 'about.html'), `
<html>
<head><title>About</title></head>
<body>
    <h1>About Us</h1>
    <a href="/">Home</a>
    <a href="/about">About</a>
    <a href="/contact">Contact</a>
    <p>This is the About Page.</p>
</body>
</html>
`);

fs.writeFileSync(path.join(views, 'contact.html'), `
<html>
<head><title>Contact</title></head>
<body>
    <h1>Contact Us</h1>
    <a href="/">Home</a>
    <a href="/about">About</a>
    <a href="/contact">Contact</a>
    <p>Email: student@example.com</p>
</body>
</html>
`);

// Function to read and serve HTML files

function serveHtmlFile(res, fileName) {
    const filePath = path.join(views, fileName);

    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Internal Server Error');
        }

        res.setHeader('Content-Type', 'text/html');
        res.status(200).send(data);
    });
}

// Routes

app.get('/', (req, res) => {
    serveHtmlFile(res, 'index.html');
});

app.get('/about', (req, res) => {
    serveHtmlFile(res, 'about.html');
});

app.get('/contact', (req, res) => {
    serveHtmlFile(res, 'contact.html');
});

// 404 route

app.use((req, res) => {
    res.status(404).send('404 - Page Not Found');
});

// EXPERIMENT 7: MongoDB Connection

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function connectDB() {
    try {
        await client.connect();

        console.log('MongoDB Connected Successfully');

        const db = client.db('studentDB');

        const collections = await db.listCollections(
            { name: 'students' }
        ).toArray();

        if (collections.length === 0) {
            await db.createCollection('students');
        }

        console.log('Database: studentDB');
        console.log('Collection: students');

    } catch (err) {
        console.log('MongoDB Error:', err.message);
    }
}

connectDB();

// Start Express Server

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
