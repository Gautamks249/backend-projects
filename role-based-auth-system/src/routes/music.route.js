const router = require('express').Router();
const {
    createMusic,
    createAlbum,
    getAllMusics,
} = require('../controllers/music.controller');
const { authTokenMiddleware } = require('../middlewares/authToken.middleware');

const multer = require('multer');
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

router.get('/', getAllMusics);
router.post('/upload', upload.single('file'), authTokenMiddleware, createMusic);
router.post('/albums', authTokenMiddleware, createAlbum);

module.exports = router;