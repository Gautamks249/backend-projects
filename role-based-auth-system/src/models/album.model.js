const mongoose = require('mongoose');

const albumSchema = new mongoose.Schema({
    title : {
        type : String,
        required : true
    },
    artist : {
        type : String,
        required : true
    },
    songs : {
        type : [String],
    }

});

const albumModel = mongoose.model("Album", albumSchema);

module.exports = albumModel;