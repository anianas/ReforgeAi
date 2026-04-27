const express = require('express');
const router = express.Router();
const { optionalAuthenticate } = require('../middleware/auth');
const { downloadProject } = require('../controllers/downloadController');

// optionalAuthenticate: attaches user if token exists, but doesn't block if absent.
// The controller enforces the auth gate and returns 401 with a clear message.
router.get('/:id', optionalAuthenticate, downloadProject);

module.exports = router;
