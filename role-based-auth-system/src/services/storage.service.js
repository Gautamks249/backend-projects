const { ImageKit } = require('@imagekit/nodejs');

const imageKit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});


const uploadMusic = async (file) => {
    return imageKit.files.upload({
        file: file.buffer.toString('base64'),
        folder: '/music',
        fileName: `${Date.now()}-${file.originalname}`,
    });
};

module.exports = { uploadMusic };