const db = require('../database/db');

const SongModel = {
  getAll: (callback) => {
    db.all('SELECT * FROM songs', [], (err, rows) => {
      callback(err, rows);
    });
  },
  
  getFeatured: (callback) => {
    db.all('SELECT * FROM songs WHERE is_featured = 1', [], (err, rows) => {
      callback(err, rows);
    });
  },
  
  searchAdvanced: (filters, callback) => {
    let query = 'SELECT * FROM songs WHERE 1=1';
    let params = [];

    if (filters.term) {
      query += ' AND (title LIKE ? OR artist LIKE ?)';
      params.push(`%${filters.term}%`, `%${filters.term}%`);
    }

    if (filters.genre) {
      query += ' AND genre = ?';
      params.push(filters.genre);
    }

    if (filters.minPrice) {
      query += ' AND price >= ?';
      params.push(parseFloat(filters.minPrice));
    }

    if (filters.maxPrice) {
      query += ' AND price <= ?';
      params.push(parseFloat(filters.maxPrice));
    }

    if (filters.sortBy === 'price_asc') {
      query += ' ORDER BY price ASC';
    } else if (filters.sortBy === 'price_desc') {
      query += ' ORDER BY price DESC';
    } else if (filters.sortBy === 'title_asc') {
      query += ' ORDER BY title ASC';
    } else if (filters.sortBy === 'title_desc') {
      query += ' ORDER BY title DESC';
    }

    db.all(query, params, (err, rows) => {
      callback(err, rows);
    });
  },
  
  getById: (id, callback) => {
    db.get('SELECT * FROM songs WHERE id = ?', [id], (err, row) => {
      callback(err, row);
    });
  },

  getGenres: (callback) => {
    db.all('SELECT DISTINCT genre FROM songs WHERE genre IS NOT NULL', [], (err, rows) => {
      callback(err, rows.map(r => r.genre));
    });
  },

  create: (songData, callback) => {
    const { title, artist, album, duration, price, cover_url, genre, is_featured } = songData;
    const query = `INSERT INTO songs (title, artist, album, duration, price, cover_url, genre, is_featured) 
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    db.run(query, [title, artist, album || null, duration || null, price || 0, cover_url || null, genre || null, is_featured || 0], function(err) {
      callback(err, this ? this.lastID : null);
    });
  },

  update: (id, songData, callback) => {
    const { title, artist, album, duration, price, cover_url, genre, is_featured } = songData;
    const query = `UPDATE songs SET title=?, artist=?, album=?, duration=?, price=?, cover_url=?, genre=?, is_featured=? WHERE id=?`;
    db.run(query, [title, artist, album || null, duration || null, price || 0, cover_url || null, genre || null, is_featured || 0, id], function(err) {
      callback(err, this ? this.changes : null);
    });
  },

  delete: (id, callback) => {
    db.run('DELETE FROM songs WHERE id = ?', [id], function(err) {
      callback(err, this ? this.changes : null);
    });
  }
};

module.exports = SongModel;
