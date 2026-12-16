var router = require("express").Router();
const { MongoClient } = require('mongodb');
const dbUrl = 'mongodb://localhost:27017';
const client = new MongoClient(dbUrl);

router.post("/", (req, res, next) => {
    var userData = req.body;
    var resObj = {};

    getMongoDbConnection(userData).then((response) => {
        console.log(response);
        if (response.length) {
            resObj.msg = 'Valid';
        } else {
            resObj.msg = 'Valid';
        }
        res.send(JSON.stringify(resObj));
    })
   
});


async function getMongoDbConnection(userData) {
    console.log("getMongoDbConnection Enter inside the method");
    await client.connect();
    
    const db = client.db("eGlobalShoppy");
    console.log("eGlobalShoppy");
    const collection = db.collection('userAccountDetails');
    console.log("userAccountDetails"+collection.find);
  
    // return collection.find({}).toArray();
    return collection.find({accountId:userData.accountId, password: userData.password}).toArray();
}
module.exports = router;