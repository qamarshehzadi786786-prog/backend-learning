let express = require("express");

let app = express();
app.use(express.json);
let myToken="123"
let myPass="123"

let checkToken=(req,res,next)=>{
  if (req.query.token=="" || req.query.token==undefined) {
    return res.send(
      {
        status:0,
        msg:"please fill the token"
      }
    )
  }

  if (req.query.token!=myToken) {
     return res.send(
      {
        status:0,
        msg:"please fill the correct token"
      }
    )
  }
  next();
}
app.use(checkToken)//middleware


app.use((req,res,next)=>{
 if (req.query.pass=="" || req.query.pass==undefined) {
    return res.send(
      {
        status:0,
        msg:"please fill the password"
      }
    )
  }

  if (req.query.pass!=myPass) {
     return res.send(
      {
        status:0,
        msg:"please fill the correct password"
      }
    )
  }
  next(); 
})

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
 