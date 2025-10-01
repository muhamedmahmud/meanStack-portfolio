const express = require('express');
const router = express.Router();
const profile = require('../controllers/profileController');

router.get('/', profile.getProfile);
router.post('/', profile.createOrUpdateProfile);
router.delete('/:id', profile.deleteProfile);

module.exports = router;
