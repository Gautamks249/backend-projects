const mongoose = require('mongoose')

async function connectDB(){
    await mongoose.connect(`${process.env.MONGO_URI}/p1`)
    console.log("DB connected")
}

module.exports = connectDB