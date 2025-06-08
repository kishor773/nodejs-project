const express = require('express');
const rateLimiter = require('./middleware/rateLimiter');
// const helmet = require('helmet');
// const cookieParser = require('cookie-parser');
// const xss = require('xss-clean');
// const csrf = require('csurf');
const dotenv = require('dotenv');
dotenv.config();
const cors = require('cors');
// const util = require('util');
const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected successfully'))
    .catch(err => console.error('MongoDB connection error:', err));
    

// Import routes
const userRoutes = require('./routes/user.routes');

// Initialize environment variables
const app = express();
const port = process.env.PORT || 3000;

//middleware-setup
//setup rate limiter
app.use(rateLimiter);
// setup security headers
// app.use(helmet());
// setup cors
app.use(cors())
app.use(express.json());
//cookie parser
// app.use(cookieParser());
// prevent cross-site scripting
// app.use(xss())
// setup CSRF protection (Cross-Site Request Forgery)
// app.use(csrf({ cookie: true }));




app.use('/api/user', userRoutes);

app.get('/', (req, res) => {
    res.send('Hello World!');
});
app.get('/ping', (req, res) => {
    res.send('Server pinged.');
});
app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
    // console.log(util.types.isDate(new Date()) ? 'Date is valid' : 'Date is invalid');
});