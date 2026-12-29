const musicModel = require('../models/music.model');
const {uploadMusic} = require('../services/storage.service');


const createMusic = async (req, res) => {

    try {
        const {id, role} = req.user;

        if(role !== "artist"){
            return res.status(403).json({
                message : "You are not authorized to upload music"
            });
        }

        const { file } = req;
        const title = req.body.title;


        if(!file || !title){
            return res.status(400).json({
                message : "File and title are required"
            });
        }

        const response = await uploadMusic(file);

        const newMusic = await musicModel.create({
            title,
            file: response.url,
            artist: id
        });

        return res.status(201).json({
            message: 'Music uploaded successfully',
            music: newMusic,
        });

    }catch (error) {
        console.error('Error uploading music:', error);
        return res.status(500).json({
            message: 'Error uploading music',
            error: error.message,
        });
    }

};

module.exports = { createMusic };