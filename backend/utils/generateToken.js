const jwt = require('jsonwebtoken');

const generateToken = (id) => {
    // Generate token with the user id as the payload
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d', // Token expires in 30 days
    });
};

module.exports = generateToken;
