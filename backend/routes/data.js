const express = require('express')
const { getHealthSummary, getNearbyServices } = require('../controllers/dataController')

const router = express.Router()

router.get('/health-summary', getHealthSummary)
router.get('/services', getNearbyServices)

module.exports = router
