
const jwt= require("jsonwebtoken")
const express=require("express");
const cors = require("cors");

const app=express();
app.use(cors());
app.use(express.json());


const JWT_SECRET="hdsajndsiu123";
const users=[];

function auth(req,res,next){
    try{
        const token = req.headers.token;

        const decoded_data =
            jwt.verify(token, JWT_SECRET);

        req.username = decoded_data.username;

        next();
    }
    catch(err){
        return res.status(401).json({
            message: "invalid credentials"
        });
    }
}

app.get("/",function(req,res){
    res.sendFile(__dirname + "/public/index.html");
})

app.post("/signup",function(req,res){
    console.log("signup clicked");
    const username=req.body.username;
    const password=req.body.password;

    users.push({
        username: username,
        password: password
    })
    console.log(users);

    res.json({
        message:"user created "
    })

})

app.post("/signin",function(req,res){
    const username=req.body.username;
    const password=req.body.password;

    let founduser=users.find(x=>x.username==username && x.password==password);

    if(!founduser){
        res.json({
            message:"invalid credentials"
        })
        return 
    }
    else{
        const token=jwt.sign({
            username

        },JWT_SECRET);
        res.json({
            token:token
        })
    }
})

app.get("/me",auth,function(req,res){
    const currentuser=req.username;

    let founduser=users.find(x=>x.username==currentuser);
if(founduser){
    res.json({
        username:founduser.username,
        password:founduser.password
    })
}
else{
    res.json({
        message:"did not match"
    })
}

})

app.listen(3000,()=>{
    console.log("server is running on port 3000");
});