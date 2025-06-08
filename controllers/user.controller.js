const bcrypt = require('bcrypt');
const { createUserService } = require('../services/user.service.js');

const createUser = async (req, res) => {
    console.log('createUser called');
    try {
        const { firstName, lastName, username, email, password } = req.body;
        if (!firstName || !lastName || !username || !email || !password) {
            return res.status(400).json({ error: 'All fields are required' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const userData = {
            firstName,
            lastName,
            username,
            email,
            password: hashedPassword
        };
        // console.log('userData-', userData);
        const user = await createUserService(userData);
        // console.log('user-', user);
        if (user.error) {
            return res.status(400).json({ error: user.error });
        } else {
            return res.status(201).json({ message: 'User created successfully', user });
        }
    } catch (error) {
        // console.error('Error creating user:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

module.exports = { createUser };