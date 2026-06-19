const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database', err);
    process.exit(1);
  }
});

const genres = ['Pop', 'Rock', 'Synthwave', 'Hip Hop', 'Indie'];
const artists = ['The Weeknd', 'Taylor Swift', 'Arctic Monkeys', 'Daft Punk', 'Kendrick Lamar', 'Billie Eilish', 'Dua Lipa', 'Queen', 'Bruno Mars', 'Ed Sheeran'];

const images = {
  'Pop': '/assets/pop_album_cover_1781853364025.png',
  'Rock': '/assets/rock_album_cover_1781853375169.png',
  'Synthwave': '/assets/synthwave_album_cover_1781853387662.png',
  'Hip Hop': '/assets/hiphop_album_cover_1781853405775.png',
  'Indie': '/assets/indie_album_cover_1781853417085.png'
};

const adjectives = ['Midnight', 'Neon', 'Electric', 'Silent', 'Golden', 'Lost', 'Dark', 'Sweet', 'Bitter', 'Endless'];
const nouns = ['City', 'Dreams', 'Hearts', 'Lights', 'Echoes', 'Waves', 'Fire', 'Soul', 'Sky', 'Tears'];

function generateRandomSong() {
  const genre = genres[Math.floor(Math.random() * genres.length)];
  const artist = artists[Math.floor(Math.random() * artists.length)];
  const title = `${adjectives[Math.floor(Math.random() * adjectives.length)]} ${nouns[Math.floor(Math.random() * nouns.length)]}`;
  const album = `${title} (Album)`;
  const duration = Math.floor(Math.random() * (300 - 150) + 150); // 2:30 to 5:00
  const price = [0.99, 1.29, 1.49, 1.99, 2.49][Math.floor(Math.random() * 5)];
  const cover_url = images[genre];
  const is_featured = Math.random() > 0.8 ? 1 : 0;
  
  return [title, artist, album, duration, price, cover_url, genre, is_featured];
}

db.serialize(() => {
  db.run('DELETE FROM songs'); // Clear existing songs

  const stmt = db.prepare("INSERT INTO songs (title, artist, album, duration, price, cover_url, genre, is_featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
  
  let inserted = 0;
  for (let i = 0; i < 100; i++) {
    stmt.run(generateRandomSong(), () => {
      inserted++;
      if (inserted === 100) {
        console.log('Successfully inserted 100 random songs with AI generated images!');
        db.close();
      }
    });
  }
  stmt.finalize();
});
