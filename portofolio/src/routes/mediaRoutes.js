const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/mediaController');
const upload = require('../utils/upload');

router.post('/upload', upload.single('file'), ctrl.uploadMedia);
router.get('/', ctrl.listMedia);
router.delete('/:id', ctrl.deleteMedia);

module.exports = router;