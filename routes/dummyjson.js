var express = require('express');
var router = express.Router();
const request = require('request');

router.get('/', function(req, res) {
    const q = req.query.q || 'phone';
    const url = 'https://dummyjson.com/products/search?q=' + encodeURIComponent(q);
request(url, function(error, response, body) {
if (!error && response.statusCode == 200) {
const data = JSON.parse(body);
res.json(data);
} 
});
})
module.exports = router;