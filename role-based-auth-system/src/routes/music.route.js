const router = require('express').Router();
const { createMusic } = require('../controllers/music.controller');
const { authTokenMiddleware } = require('../middlewares/authToken.middleware');

const multer = require('multer');
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

router.post('/upload', upload.single('file'), authTokenMiddleware, createMusic);

module.exports = router;