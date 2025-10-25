const express = require('express');
const router = express.Router();
const { getWhoami } = require('../controllers/whoamiController');

router.get('/api/whoami', getWhoami);

module.exports = router;