let http = require("http");

let server = http.createServer((req, res) => {

    if (req.url == "/news") {

        let obj = {
            status: 1,
            data: [
                {
                    newsTitle: 'ws',
                    newsDes: "ws hello"
                },
                {
                    newsTitle: 'ws ji',
                    newsDes: "hiiii hello"
                }
            ]
        };

        res.end(JSON.stringify(obj));
    }

    if (req.url == "/about") {
        res.end("Welcome to About Page");
    }

    if (req.url == "/") {
        res.end("welcome home");
    }

});

server.listen(8000);