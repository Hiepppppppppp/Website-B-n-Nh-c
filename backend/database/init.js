const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const dbPath = path.join(__dirname, 'database.sqlite');

// Xóa CSDL cũ nếu tồn tại để reset dữ liệu
if (fs.existsSync(dbPath)) {
  fs.unlinkSync(dbPath);
}

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database', err);
    process.exit(1);
  }
  console.log('Connected to the SQLite database.');
});

db.serialize(() => {
  // Tạo bảng Users
  db.run(`CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'listener'
  )`);

  // Tạo bảng Songs
  db.run(`CREATE TABLE songs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    artist TEXT NOT NULL,
    album TEXT,
    duration INTEGER,
    price REAL NOT NULL,
    cover_url TEXT,
    genre TEXT,
    is_featured BOOLEAN DEFAULT 0
  )`);

  // Tạo bảng Orders
  db.run(`CREATE TABLE orders (
    id TEXT PRIMARY KEY,
    user_id INTEGER,
    total REAL,
    status TEXT DEFAULT 'completed',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Thêm dữ liệu mẫu cực kỳ đa dạng
  const stmt = db.prepare("INSERT INTO songs (title, artist, album, duration, price, cover_url, genre, is_featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
  
  const mockSongs = [
    // The Weeknd
    ['Starboy', 'The Weeknd, Daft Punk', 'Starboy', 230, 1.29, 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=300&q=80', 'Pop', 1],
    ['Blinding Lights', 'The Weeknd', 'After Hours', 200, 1.49, 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=300&q=80', 'Synthwave', 1],
    ['Save Your Tears', 'The Weeknd', 'After Hours', 215, 1.49, 'https://images.unsplash.com/photo-1601643157091-ce5c665179ab?auto=format&fit=crop&w=300&q=80', 'Synthwave', 0],
    
    // Ed Sheeran
    ['Shape of You', 'Ed Sheeran', 'Divide', 233, 0.99, 'https://images.unsplash.com/photo-1493225457124-a1a2a5f5294b?auto=format&fit=crop&w=300&q=80', 'Pop', 0],
    ['Perfect', 'Ed Sheeran', 'Divide', 263, 1.29, 'https://images.unsplash.com/photo-1516280440502-86927a3cce8c?auto=format&fit=crop&w=300&q=80', 'Pop', 1],
    ['Bad Habits', 'Ed Sheeran', '=', 230, 1.49, 'https://images.unsplash.com/photo-1593697968532-6b998d3d9b62?auto=format&fit=crop&w=300&q=80', 'Pop', 0],
    
    // Queen
    ['Bohemian Rhapsody', 'Queen', 'A Night at the Opera', 354, 1.99, 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80', 'Rock', 1],
    ["Don't Stop Me Now", 'Queen', 'Jazz', 209, 1.49, 'https://images.unsplash.com/photo-1470229722913-7c090be5c520?auto=format&fit=crop&w=300&q=80', 'Rock', 0],
    
    // Taylor Swift
    ['Anti-Hero', 'Taylor Swift', 'Midnights', 200, 1.29, 'https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&w=300&q=80', 'Pop', 1],
    ['Cruel Summer', 'Taylor Swift', 'Lover', 178, 1.29, 'https://images.unsplash.com/photo-1520690214124-2405c5217036?auto=format&fit=crop&w=300&q=80', 'Pop', 0],
    ['Blank Space', 'Taylor Swift', '1989', 231, 0.99, 'https://images.unsplash.com/photo-1513829596324-4bb2800c5efb?auto=format&fit=crop&w=300&q=80', 'Pop', 0],

    // Billie Eilish
    ['bad guy', 'Billie Eilish', 'When We All Fall Asleep', 194, 1.49, 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=300&q=80', 'Alt Pop', 1],
    ['Ocean Eyes', 'Billie Eilish', "Don't Smile at Me", 200, 0.99, 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=300&q=80', 'Alt Pop', 0],

    // Dua Lipa
    ['Levitating', 'Dua Lipa', 'Future Nostalgia', 203, 1.49, 'https://images.unsplash.com/photo-1516057747705-01ce3d0ab7a5?auto=format&fit=crop&w=300&q=80', 'Disco Pop', 1],
    ["Don't Start Now", 'Dua Lipa', 'Future Nostalgia', 183, 1.29, 'https://images.unsplash.com/photo-1458560871784-56d23406c091?auto=format&fit=crop&w=300&q=80', 'Disco Pop', 0],

    // Arctic Monkeys
    ['Do I Wanna Know?', 'Arctic Monkeys', 'AM', 272, 1.99, 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?auto=format&fit=crop&w=300&q=80', 'Indie Rock', 1],
    ['505', 'Arctic Monkeys', 'Favourite Worst Nightmare', 253, 1.49, 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=300&q=80', 'Indie Rock', 0],

    // Bruno Mars
    ['Uptown Funk', 'Mark Ronson ft. Bruno Mars', 'Uptown Special', 269, 1.49, 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=300&q=80', 'Funk', 1],
    ['24K Magic', 'Bruno Mars', '24K Magic', 226, 1.29, 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80', 'R&B', 0],

    // Kendrick Lamar
    ['HUMBLE.', 'Kendrick Lamar', 'DAMN.', 177, 1.49, 'https://images.unsplash.com/photo-1525362081669-2b476bb628c3?auto=format&fit=crop&w=300&q=80', 'Hip Hop', 1],
    ['DNA.', 'Kendrick Lamar', 'DAMN.', 185, 1.29, 'https://images.unsplash.com/photo-1493225457124-a1a2a5f5294b?auto=format&fit=crop&w=300&q=80', 'Hip Hop', 0]
  ];

  mockSongs.forEach(song => {
    stmt.run(song);
  });
  
  stmt.finalize();

  console.log('Database initialized successfully with 21 mock songs!');
});

db.close();
