var express = require('express');
var router = express.Router();
var getMongoDbConnection = require("./common/dbUtil");

/* GET home page. */
router.post('/', function(req, res, next) {
    var resObj = {};
    getMongoDbConnection(req.body, 'findProductDetails', 'productDetails').then((response) => {
        resObj.productDetails = response;
        res.send(JSON.stringify(resObj));
    }).catch((error) => {

    })
    
});


module.exports = router;
