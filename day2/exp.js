const express = require("express")
const app = express();

app.get('/', function(req, res) {
    res.send("hello world this is the world which is hello");
})

app.get('/profile', function(req, res) {
    res.send("hello profile page");
})

app.listen(3000);