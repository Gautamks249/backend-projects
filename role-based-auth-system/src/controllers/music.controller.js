const musicModel = require('../models/music.model');
const albumModel = require('../models/album.model');
const mongoose = require('mongoose');
const { uploadMusic } = require('../services/storage.service');

const createMusic = async (req, res) => {
    try {
        const { id, role } = req.user;

        if (role !== 'artist') {
            return res.status(403).json({
                message: 'You are not authorized to upload music'
            });
        }

        const { file } = req;
        const title = req.body.title;

        if (!file || !title) {
            return res.status(400).json({
                message: 'File and title are required'
            });
        }

        const response = await uploadMusic(file);

        const newMusic = await musicModel.create({
            title,
            file: response.url,
            artist: id,
        });

        return res.status(201).json({
            message: 'Music uploaded successfully',
            music: newMusic,
        });
    } catch (error) {
        console.error('Error uploading music:', error);
        return res.status(500).json({
            message: 'Error uploading music',
            error: error.message,
        });
    }
};

const createAlbum = async (req, res) => {
    try {
        const { id, role } = req.user;

        if (role !== 'artist') {
            return res.status(403).json({
                message: 'You are not authorized to create albums',
            });
        }

        const { title, songs = [] } = req.body;
        if (typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({
                message: 'Album title is required',
            });
        }

        if (!Array.isArray(songs) || songs.some((songId) => (
            typeof songId !== 'string' || !mongoose.isValidObjectId(songId)
        ))) {
            return res.status(400).json({
                message: 'Songs must be an array of valid music IDs',
            });
        }

        const songIds = songs.map((songId) => songId.toLowerCase());
        const ownedSongs = await musicModel.find({
            _id: { $in: songIds },
            artist: id,
        }).select('_id');
        const ownedSongIds = new Set(ownedSongs.map((song) => song._id.toString()));

        if (songIds.some((songId) => !ownedSongIds.has(songId))) {
            return res.status(400).json({
                message: 'Albums can only include music owned by the artist',
            });
        }

        const album = await albumModel.create({
            title: title.trim(),
            artist: id,
            songs: songIds,
        });

        return res.status(201).json({
            message: 'Album created successfully',
            album,
        });
    } catch (error) {
        console.error('Error creating album:', error);
        return res.status(500).json({
            message: 'Error creating album',
            error: error.message,
        });
    }
};

const getAllMusics = async (req, res) => {
    try {
        const musics = await musicModel.find()
            .sort({ _id: -1 })
            .limit(5);

        return res.status(200).json({ musics });
    } catch (error) {
        console.error('Error retrieving music:', error);
        return res.status(500).json({
            message: 'Error retrieving music',
            error: error.message,
        });
    }
};

module.exports = { createMusic, createAlbum, getAllMusics };