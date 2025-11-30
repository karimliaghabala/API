const express = require('express')
const { register, login } = require('../controlles/auth.js')

const router = express.Router()

router.post('/register', register)
router.post('/login', login)

module.exports = router