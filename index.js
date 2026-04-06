const express = require('express');
const app = express();

require('dotenv').config();
const PORT = process.env.PORT || 3000;

// middlewares
const cookieParser = require('cookie-parser');
app.use(express.json());
app.use(cookieParser());

// DNS fix (for MongoDB issues)
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

// DB connection
require('./config/database').connect();

// routes
const user = require('./routes/user');
app.use('/api/v1', user);

// test route
app.get('/', (req, res) => {
    res.send('<h1>This is Homepage</h1>');
});


// server start
app.listen(PORT, () => {
    console.log(`App is listening at ${PORT}`);
});