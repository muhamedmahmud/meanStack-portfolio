const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/projectController');

router.get('/', ctrl.listProjects);
router.post('/', ctrl.createProject);
router.get('/:id', ctrl.getProject);
router.put('/:id', ctrl.updateProject);
router.delete('/:id', ctrl.deleteProject);

module.exports = router;
