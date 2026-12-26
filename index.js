let express = require("express");

let app = express();
app.use(express.json);
app.get("/", (req, res) => {
  res.send({ status: 1, msg: "Home page API" });
});

app.get("/News", (req, res) => {
  res.send({ status: 1, msg: "News page API" });
});


app.get("/News/:id",(req,res)=>{
    let currentId=req.params.id
    res.send("News Detail API"+currentId)
})
app.get("/Login", (req, res) => {
  console.log(req.body); //object

  res.status(200).json(
     { status: 1, 
        msg: "Login page API",
         bodyData: req.body ,
         queeryData:req.query
        }
  )

//   res.send(
    // { status: 1, 
    //     msg: "Login page API",
    //      bodyData: req.body ,
    //      queeryData:req.query
    //     }
//)
});
app.listen("8000");
