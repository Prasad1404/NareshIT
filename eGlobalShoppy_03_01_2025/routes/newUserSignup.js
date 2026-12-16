var express = require('express');
var router = express.Router();
var {MongoClient} = require("mongodb");
var dburl = 'mongodb://localhost:27017';
var client = new MongoClient(dburl);
var bcrypt = require("bcrypt");
/* GET home page. */
router.post('/', function(req, res, next) {
    var userData = req.body;
    bcrypt.hash(userData.password, 5, (error, encryptedPwd) =>{
        userData.password = encryptedPwd;
        getDatabaseConnection(userData).then((response) => {
            var resObj = {};
            resObj.msg = 'Success';
            res.send(JSON.stringify(resObj));
        })
    });
    
});

async function getDatabaseConnection(userDetails) {
    await client.connect();
    var db = client.db("eGlobalShoppy");
    var collection = db.collection("userAccountDetails");
    return collection.insertOne(userDetails);
}

module.exports = router;
