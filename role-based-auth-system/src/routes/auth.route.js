const router = require('express').Router();
const { register } = require('../controllers/register.controller');
const { login } = require('../controllers/login.controller');
const { authTokenMiddleware } = require('../middlewares/authToken.middleware');
const { generateAndSetToken } = require('../middlewares/generateAndSetToken.middleware');
const { authorizeRole } = require('../middlewares/role.middleware');

router.post('/register', register, generateAndSetToken, (req, res) => {
    res.status(201).json({
        message : "User registered successfully",
        user : req.user
    });
});
router.post('/login', login, generateAndSetToken, (req, res) => {
    res.status(200).json({
        message : "User logged in successfully",
        user : req.user
    });
});

router.get("/", authTokenMiddleware, (req, res) => {
    res.status(200).json({
        message : "User authenticated successfully",
        user : req.user
    });
});

router.get('/artist/dashboard', authTokenMiddleware, authorizeRole('artist'), (req, res) => {
    res.status(200).json({
        message: 'Artist access granted',
        user: req.user
    });
});

module.exports = router;