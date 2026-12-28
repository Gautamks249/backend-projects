const bcrypt = require('bcrypt');
const userModel = require('../models/user.model');

const register = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'Name, email and password are required'
            });
        }

        const selectedRole = role || 'user';
        if (!['user', 'artist'].includes(selectedRole)) {
            return res.status(400).json({
                message: 'Role must be user or artist'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await userModel.create({
            name,
            email,
            password: hashedPassword,
            role: selectedRole
        });

        req.user = {
            id: user._id,
            role: user.role
        };

        next();
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                message: 'Email already exists'
            });
        }

        console.error('Error registering user', err);
        return res.status(500).json({
            message: 'Registration failed'
        });
    }
};

module.exports = {register};