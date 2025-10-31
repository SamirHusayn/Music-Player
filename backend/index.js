const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());

// Serve songs and cover images from public folder
app.use('/songs', express.static(path.join(__dirname, '../public/songs')));
app.use('/cover', express.static(path.join(__dirname, '../public/cover')));

// Song data
const songs = [
  { id: 1, title: "Electric Vibes", artist: "Neon Beats", src: "/songs/song1.mp3", cover: "/cover/cover1.jpg" },
  { id: 2, title: "Sunset Glow", artist: "Night Rider", src: "/songs/song2.mp3", cover: "/cover/cover1.jpg" },
  { id: 3, title: "Gold Rush", artist: "Synth Wave", src: "/songs/song3.mp3", cover: "/cover/cover1.jpg" },
];

// API route
app.get("/api/songs", (req, res) => {
  res.json(songs);
});

// Optional: serve frontend build in production
app.use(express.static(path.join(__dirname, '../build')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../build', 'index.html'));
});

app.listen(port, () => console.log(`Backend running on http://localhost:${port}`));
