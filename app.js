const express = require('express');
const app = express();

app.use(express.json());

app.get('/welcome/:username',(req,res)=>{
    const name = req.params.username;
    const role = req.query.role;
    //Welcome Julian, your role is Admin
    res.send(`Welcome ${name}, your role is ${role}`);
})

app.listen(3000, ()=>{
    console.log("Server started");
})