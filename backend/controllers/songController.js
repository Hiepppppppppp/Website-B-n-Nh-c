const SongModel = require('../models/songModel');

const songController = {
  getSongs: (req, res) => {
    const { search, featured, genre, minPrice, maxPrice, sortBy } = req.query;
    
    if (featured === 'true') {
      SongModel.getFeatured((err, songs) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(songs);
      });
    } else if (search || genre || minPrice || maxPrice || sortBy) {
      const filters = {
        term: search,
        genre: genre,
        minPrice: minPrice,
        maxPrice: maxPrice,
        sortBy: sortBy
      };
      SongModel.searchAdvanced(filters, (err, songs) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(songs);
      });
    } else {
      SongModel.getAll((err, songs) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(songs);
      });
    }
  },
  
  getSongById: (req, res) => {
    SongModel.getById(req.params.id, (err, song) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!song) return res.status(404).json({ error: 'Song not found' });
      res.json(song);
    });
  },

  getGenres: (req, res) => {
    SongModel.getGenres((err, genres) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(genres);
    });
  },

  createSong: (req, res) => {
    if (!req.body.title || !req.body.artist) {
      return res.status(400).json({ error: 'Title and artist are required' });
    }
    SongModel.create(req.body, (err, lastID) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ success: true, id: lastID, message: 'Song created successfully' });
    });
  },

  updateSong: (req, res) => {
    SongModel.update(req.params.id, req.body, (err, changes) => {
      if (err) return res.status(500).json({ error: err.message });
      if (changes === 0) return res.status(404).json({ error: 'Song not found' });
      res.json({ success: true, message: 'Song updated successfully' });
    });
  },

  deleteSong: (req, res) => {
    SongModel.delete(req.params.id, (err, changes) => {
      if (err) return res.status(500).json({ error: err.message });
      if (changes === 0) return res.status(404).json({ error: 'Song not found' });
      res.json({ success: true, message: 'Song deleted successfully' });
    });
  }
};

module.exports = songController;
