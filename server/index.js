const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const UserModel = require('./models/User')

const app = express();

app.use(cors());
app.use(express.json())

mongoose.connect(
    "mongodb+srv://hamzaAmir:Pak1470@crud.v9txyo3.mongodb.net/crudUsers?retryWrites=true&w=majority&appName=CRUD"
)
    .then(() => console.log("MongoDB Connected!"))
    .catch(err => console.log(err));


app.get("/", (req, res) => {
    UserModel.find({})
        .then(users => res.json(users))
        .catch(err => console.log(err))
})
app.get("/getUser/:id", (req, res) => {
    const id = req.params.id;
    UserModel.findById({ _id: id })
        .then(users => res.json(users))
        .catch(err => console.log(err))
})
app.post("/createUser", (req, res) => {
    UserModel.create(req.body)
        .then(user => res.json(user))
        .catch(err => res.json(err))
})
app.put('/updateUser/:id', (req, res) => {
    const id = req.params.id;
    UserModel.findByIdAndUpdate({ _id: id }, {
        name: req.body.name,
        email: req.body.email,
        age: req.body.age
    })
        .then(user => res.json(user))
        .catch(err => res.json(err))
})

app.delete("/deleteUser/:id", (req, res) => {
    const id = req.params.id;
    UserModel.findByIdAndDelete({ _id: id })
        .then(res => res.json(res))
        .catch(e => res.json(e))
})

app.listen(3001, () => {
    console.log("Server is Running!");
})