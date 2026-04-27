const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const {
  createProject,
  generateProject,
  getProject,
  listProjects,
  deleteProject,
} = require('../controllers/projectController');

router.get('/', authenticate, listProjects);
router.post('/create', authenticate, createProject);
router.post('/generate', authenticate, generateProject);
router.get('/:id', authenticate, getProject);
router.delete('/:id', authenticate, deleteProject);

module.exports = router;
