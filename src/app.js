const express = require('express')

const postModel = require('./models/post.model')


const app = express()


app.use(express.json())

app.post('/notes', async(req, res) => {
    const data = req.body

    const note = await postModel.create({
        title : data.title,
        description : data.description
    })

    res.status(201).json({
        message : "Note created successfully",
        note : note
    })
})

app.get('/notes', async(req, res)=>{
    const notes = await postModel.find()

    res.status(200).json({
        message : "Your notes fetched successfully",
        notes : notes
    })
})


app.delete('/delete/:id', async (req, res)=>{
    const id = req.params.id
    await postModel.findOneAndDelete({
        _id : id
    })

    res.status(200).json({
        message : "post deleted successfully"
    })
})

app.patch('/update/:id', async(req, res)=>{
    const id = req.params.id
    const updates = {}
    if (req.body.title !== undefined) updates.title = req.body.title
    if (req.body.description !== undefined) updates.description = req.body.description

    await postModel.findOneAndUpdate(
        {_id : id}, 
        updates
    )

    res.status(200).json({
        message : "Note updated successfully"
    })
})

module.exports = app