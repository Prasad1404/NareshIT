var express = require('express');
var router = express.Router();
var getMongoDbConnection = require("./common/dbUtil");
const session = require('express-session');

/* GET home page. */
router.post('/', function(req, res, next) {
    console.log("Session details");
    console.log(session);
    console.log(req.session.isUserLoggedin);
    var resObj = {};
    getMongoDbConnection(req.body, 'findProductDetails', 'productDetails').then((response) => {
        resObj.productDetails = response;
        res.send(JSON.stringify(resObj));
    }).catch((error) => {

    });
});


module.exports = router;
