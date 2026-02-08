const express = require('express')
const { getHealthData, getDeprivationData } = require('../controllers/dataController')
const { authenticate } = require('../middleware/auth')

const router = express.Router()

router.get('/health', authenticate, getHealthData)
router.get('/deprivation', authenticate, getDeprivationData)

module.exports = router
