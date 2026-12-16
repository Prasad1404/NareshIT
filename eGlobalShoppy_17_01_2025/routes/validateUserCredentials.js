var router = require("express").Router();
var bcrypt = require("bcrypt");
var getMongoDbConnection = require("./common/dbUtil");
const session = require("express-session");

router.post("/", (req, res, next) => {
    var userData = req.body;
    var resObj = {};
    req.session.isUserLoggedin = false;
    getMongoDbConnection(userData, 'find', 'userAccountDetails').then((response) => {
        if (response.length) {
            bcrypt.compare(userData.password, response[0].password, function(err, result) {
                if (result) {
                    resObj.msg = 'Valid';
                    req.session.isUserLoggedin = true;
                    req.session.accountId = userData.accountId;
                    console.log("session Obj");
                    console.log(req.session);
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