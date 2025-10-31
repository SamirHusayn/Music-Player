import React, { useRef, useState, useEffect } from "react";
import "./App.css";

function App() {
  const [songs, setSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef(null);

  // Fetch songs from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/songs")
      .then(res => res.json())
      .then(data => {
        const songsWithFullSrc = data.map(song => ({
          ...song,
          src: `http://localhost:5000${song.src}`,
          cover: `http://localhost:5000${song.cover}`
        }));
        setSongs(songsWithFullSrc);
      })
      .catch(err => console.error(err));
  }, []);

  const togglePlay = () => {
    if (!songs.length) return;
    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const nextSong = () => setCurrentSong(prev => (prev + 1) % songs.length);
  const prevSong = () => setCurrentSong(prev => (prev - 1 + songs.length) % songs.length);

  // Update progress
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const updateProgress = () => setProgress((audio.currentTime / audio.duration) * 100 || 0);
    audio.addEventListener("timeupdate", updateProgress);
    return () => audio.removeEventListener("timeupdate", updateProgress);
  }, [songs]);

  // Auto play when song changes
  useEffect(() => {
    if (isPlaying && songs.length) audioRef.current.play();
  }, [currentSong, isPlaying, songs]);

  const seek = (e) => {
    const bar = e.target;
    const offsetX = e.nativeEvent.offsetX;
    const width = bar.clientWidth;
    const newTime = (offsetX / width) * audioRef.current.duration;
    audioRef.current.currentTime = newTime;
  };

  if (!songs.length) return <div>Loading...</div>;

  const nextSongIndex = (currentSong + 1) % songs.length;

  return (
    <div className="radio-player-container">
      <div className="cd-container">
        <img
          src={songs[currentSong].cover}
          alt="CD Cover"
          className={isPlaying ? "cd rotating" : "cd"}
        />
      </div>

      <div className="song-info">
        <h2>Now Playing: {songs[currentSong].title}</h2>
        <p>{songs[currentSong].artist}</p>

        <h3>Next: {songs[nextSongIndex].title}</h3>
        <p>{songs[nextSongIndex].artist}</p>
      </div>

      <div className="progress-bar" onClick={seek}>
        <div className="progress" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="controls">
        <button onClick={prevSong}>⏮</button>
        <button onClick={togglePlay}>{isPlaying ? "⏸" : "▶️"}</button>
        <button onClick={nextSong}>⏭</button>
      </div>

      <audio ref={audioRef} src={songs[currentSong].src} onEnded={nextSong}></audio>
    </div>
  );
}

export default App;
