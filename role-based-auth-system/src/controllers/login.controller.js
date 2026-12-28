const userModel = require('../models/user.model');
const bcrypt = require('bcrypt');

const login = async(req, res, next) => {

    try{

        const {email, password} = req.body;

    if(!email || !password){
        return res.status(400).json({
            message : "Email and password are required"
        });
    }

        const user = await userModel.findOne({
            email: email.trim().toLowerCase()
        }).select('+password');
        if(!user){
            return res.status(401).json({
                message : "Invalid Credentials"
            });
        }

        const passwordMatches = await bcrypt.compare(password, user.password);
        if (!passwordMatches) {
            return res.status(401).json({
                message : "Invalid Credentials"
            });
        }

        req.user = {
            id : user._id,
            role : user.role,
        };

        next();

    }catch(err){
        console.error("Error logging in user", err);
        return res.status(500).json({
            message : "Login failed"
        });
    }
}

module.exports = {login};
