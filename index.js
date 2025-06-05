const express = require('express');
const rateLimiter = require('./middleware/rateLimiter');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const xss= require('xss-clean');
const csrf = require('csurf');
const dotenv = require('dotenv');
dotenv.config();
const cors = require('cors');
// Initialize environment variables
const app = express();
const port = 3000;

//middleware-setup
//setup rate limiter
app.use(rateLimiter);
// setup security headers
app.use(helmet());
// setup cors
app.use(cors())
app.use(express.json());
//cookie parser
app.use(cookieParser());
// prevent cross-site scripting
app.use(xss())
// setup CSRF protection (Cross-Site Request Forgery)
app.use(csrf({ cookie: true }));


app.get('/', (req, res) => {
    res.send('Hello World!');
});
app.get('/ping', (req, res) => {
    res.send('Server pinged.');
});
app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});