const express = require('express');
const noteModel = require("./models/notes.model");
const app = express();

app.use(express.json())

app.get("/",async (req,res)=>{
const notes = await noteModel.find()
res.status(200).json({
    Message:"notes created successfully...",
    notes
})
})
app.post("/", async(req,res)=>{
      const {title,des} = req.body;

    const note = await noteModel.create({
        title,
        des,
    })

    res.status(201).json({
        "message":"note is created",
        note
    })
})
module.exports = app;