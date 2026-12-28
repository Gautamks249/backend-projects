const jwt = require('jsonwebtoken');

const generateAndSetToken = (req, res, next) => {
    const token = jwt.sign(
        {
            id: req.user.id,
            role: req.user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    );

    res.cookie('token', token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 24 * 60 * 60 * 1000
    });

    next();
};

module.exports = {generateAndSetToken};