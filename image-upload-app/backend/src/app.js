const express = require("express")

const postModel = require("../models/post.model")
const multer = require("multer")

const uploadFile = require("../services/storage.service")


const app = express()

app.use(express.json())


const upload = multer({storage : multer.memoryStorage()})


app.post("/upload-image", upload.single("image") ,async (req, res)=>{

    const result = await uploadFile(req.file.buffer)
    console.log(result)

    const post = await postModel.create({
        image : result.url,
        caption : req.body.caption
    })

    return res.status(201).json({
        message : "Image uploaded successfully",
        post
    })


})


module.exports = app