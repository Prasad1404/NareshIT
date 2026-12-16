var router = require("express").Router;
const { response } = require("express");
const { MongoClient } = require("mongodb");
const dburl = "mongodb://localhost:27017";
const client = new MongoClient(dburl);


require.post("/",(req,res,next) => {
    var userData = req.body;
    var resObj = {};

    getMongoDbConnection(userData).then((response) =>{
        console.log(response);
        if(response.length){
            resObj.msg = "valid";

        } else {
            resObj.msg = "Invalid";
        }
        res.send(JSON.stringify(resObj));
    })

});


async function getMongoDbConnection(userData) {
    await client.connect();
    const db = client.db("eGlobalShoppy");
    const collection = db.collection('userAccountDetails');
    return collection.find({accountId:userData.accountId,password: userData.password
    });
}
