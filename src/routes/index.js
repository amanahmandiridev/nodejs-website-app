const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.render('index', { title: 'Home', message: 'Welcome to Node.js Web App' });
});

module.exports = router;
