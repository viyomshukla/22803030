const express = require('express');
const router = express.Router();

const {
  optimizeMaintenance,
} = require('../controllers/schedulerController');

router.get('/schedule', optimizeMaintenance);

module.exports = router;