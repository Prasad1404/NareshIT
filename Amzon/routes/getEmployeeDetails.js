var express = require("express");
var router = express.Router();
router.get("/", (req,res) => {
    var data = [{name: "Raj", age: 20, state: "AP"},
                {name: "Raj", age: 20, state: "AP"}
            ]
    //res.send("Hello I got created. Response from webservice");
    res.send(JSON.stringify(data));
});

module.exports = router;