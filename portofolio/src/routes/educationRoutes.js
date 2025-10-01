const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/educationController');

router.get('/', ctrl.listEducation);
router.post('/', ctrl.createEducation);
router.get('/:id', ctrl.getEducation);
router.put('/:id', ctrl.updateEducation);
router.delete('/:id', ctrl.deleteEducation);

module.exports = router;
