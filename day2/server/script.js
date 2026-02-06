// const http = require("node:http");
// const server = http.createServer((req, res)=> {
//     res.end("hello world");
// })
// server.listen(3000);
const http = require('node:http')

const server = http.createServer((req, res)=> {
    if (req.url == "/") {
        res.end("Homepage");
    }
    if (req.url == "/about") {
        res.end("Aboutpage");
    }
    if (req.url == "/profile") {
        res.end("Profilepage");
    }
})

server.listen(3000);