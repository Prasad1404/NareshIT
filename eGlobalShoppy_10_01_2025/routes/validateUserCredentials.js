var router = require("express").Router();
var bcrypt = require("bcrypt");
var getMongoDbConnection = require("./common/dbUtil");

router.post("/", (req, res, next) => {
    var userData = req.body;
    var resObj = {};
    getMongoDbConnection(userData, 'find', 'userAccountDetails').then((response) => {
        if (response.length) {
            bcrypt.compare(userData.password, response[0].password, function(err, result) {
                if (result) {
                    resObj.msg = 'Valid';
                } else {
                    resObj.msg = 'Invalid';
                }
                res.send(JSON.stringify(resObj));
            });            
        } else {
            resObj.msg = 'Invalid';
            res.send(JSON.stringify(resObj));
        }        
    })
});
module.exports = router;