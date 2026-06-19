const express = require('express');
const router = express.Router();
const songController = require('../controllers/songController');

router.get('/', songController.getSongs);
router.get('/genres', songController.getGenres);
router.get('/:id', songController.getSongById);
router.post('/', songController.createSong);
router.put('/:id', songController.updateSong);
router.delete('/:id', songController.deleteSong);

module.exports = router;
