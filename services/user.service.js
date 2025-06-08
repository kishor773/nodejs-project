var userModel = require('../model/user.model');

const createUserService = async (userData) => {
    try {
        const checkUser = await userModel.findOne({ email: userData.email });
        if (checkUser) {
            return ({ error: 'User already exists with this email' });
        } else {
            var data = await userModel.create(userData);
            return data;
        }
    } catch (error) {
        // console.error('Error creating user:', error);
        return ({ error: 'Internal server error' });
    }
}

module.exports = { createUserService };