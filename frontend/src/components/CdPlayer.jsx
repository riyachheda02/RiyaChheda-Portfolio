import React, { useState, useRef, useEffect } from 'react';
import './CdPlayer.css';

// Song 1: Alag Aasman
import alagCover from '../assets/songs/Alag Aasman/WhatsApp Image 2026-08-16 at 12.55.07 AM.jpeg';
import alagAudio from '../assets/songs/Alag Aasman/WhatsApp Audio 2026-08-16 at 1.28.18 PM.mpeg?url';

// Song 2: Blinding Lights
import blindingCover from '../assets/songs/Blinding Lights/WhatsApp Image 2026-08-16 at 12.55.06 AM.jpeg';
import blindingAudio from '../assets/songs/Blinding Lights/WhatsApp Audio 2026-08-16 at 1.32.45 PM.mpeg?url';

// Song 3: Eastside
import eastsideCover from '../assets/songs/Eastside/WhatsApp Image 2026-08-16 at 12.55.08 AM (1).jpeg';
import eastsideAudio from '../assets/songs/Eastside/WhatsApp Audio 2026-08-16 at 1.34.39 PM.mp4?url';

// Song 4: Every Breath You Take
import breathCover from '../assets/songs/Every Breath You Take/WhatsApp Image 2026-08-16 at 12.55.07 AM (1).jpeg';
import breathAudio from '../assets/songs/Every Breath You Take/WhatsApp Audio 2026-08-16 at 1.33.50 PM.mpeg?url';

// Song 5: Older
import olderCover from '../assets/songs/older/WhatsApp Image 2026-08-16 at 12.55.09 AM.jpeg';
import olderAudio from '../assets/songs/older/WhatsApp Audio 2026-08-16 at 1.34.20 PM.mpeg?url';

// Song 6: Co2
import co2Cover from '../assets/songs/Co2/WhatsApp Image 2026-08-16 at 12.55.08 AM (2).jpeg';
import co2Audio from '../assets/songs/Co2/WhatsApp Audio 2026-08-26 at 6.31.43 PM.mpeg?url';

const SONGS = [
  {
    id: 1,
    title: 'Alag Aasman',
    artist: 'Anuv Jain',
    cover: alagCover,
    audio: alagAudio,
  },
  {
    id: 2,
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    cover: blindingCover,
    audio: blindingAudio,
  },
  {
    id: 3,
    title: 'Eastside',
    artist: 'benny blanco, Halsey & Khalid',
    cover: eastsideCover,
    audio: eastsideAudio,
  },
  {
    id: 4,
    title: 'Every Breath You Take',
    artist: 'The Police',
    cover: breathCover,
    audio: breathAudio,
  },
  {
    id: 5,
    title: 'Older',
    artist: 'Alec Benjamin',
    cover: olderCover,
    audio: olderAudio,
  },
  {
    id: 6,
    title: 'Co2',
    artist: 'Prateek Kuhad',
    cover: co2Cover,
    audio: co2Audio,
  },
];

function formatTime(seconds) {
  if (isNaN(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export default function CdPlayer() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);

  const audioRef = useRef(null);
  const activeSong = SONGS[currentSongIndex];

  // Handle song selection from left CD stack
  const handleSelectSong = (index) => {
    if (index === currentSongIndex) {
      togglePlay();
    } else {
      setCurrentSongIndex(index);
      setIsPlaying(true);
    }
  };

  // Play / Pause toggle
  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.warn('Audio play prevented:', err);
      });
    }
  };

  // Auto play when currentSongIndex changes and isPlaying is true
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setCurrentTime(0);
      if (isPlaying) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch((err) => {
          console.warn('Audio play prevented:', err);
          setIsPlaying(false);
        });
      }
    }
  }, [currentSongIndex]);

  // Audio event listeners
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSongEnded = () => {
    const nextIndex = (currentSongIndex + 1) % SONGS.length;
    setCurrentSongIndex(nextIndex);
    setIsPlaying(true);
  };

  // Seek bar handler
  const handleSeek = (e) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  // Volume handler
  const handleVolumeChange = (e) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (audioRef.current) {
      audioRef.current.volume = newVol;
    }
    if (newVol > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    if (isMuted) {
      audioRef.current.muted = false;
      setIsMuted(false);
    } else {
      audioRef.current.muted = true;
      setIsMuted(true);
    }
  };

  const handlePrev = () => {
    const prevIndex = (currentSongIndex - 1 + SONGS.length) % SONGS.length;
    setCurrentSongIndex(prevIndex);
    setIsPlaying(true);
  };

  const handleNext = () => {
    const nextIndex = (currentSongIndex + 1) % SONGS.length;
    setCurrentSongIndex(nextIndex);
    setIsPlaying(true);
  };

  return (
    <section className="cd-music-section" aria-label="Interactive Music CD Player">
      <div className="cd-section-header">
        {/* <span className="cd-section-badge">✦ RIYA'S CD JUKEBOX ✦</span> */}
        <h3 className="cd-section-title">Spin a CD to start the vibe</h3>
        <p className="cd-section-subtitle">Click any disc on the left to play</p>
      </div>

      <div className="cd-music-container">
        {/* Hidden Audio Element */}
        <audio
          ref={audioRef}
          src={activeSong.audio}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={handleSongEnded}
        />

        {/* LEFT COLUMN: CD DISCS */}
        <div className="cd-shelf-container">
          {SONGS.map((song, index) => {
            const isSelected = index === currentSongIndex;
            const isThisPlaying = isSelected && isPlaying;
            return (
              <div
                key={song.id}
                className={`cd-wrapper cd-offset-${index} ${isSelected ? 'is-selected' : ''} ${isThisPlaying ? 'is-playing' : ''}`}
                onClick={() => handleSelectSong(index)}
                title={`Play ${song.title} by ${song.artist}`}
              >
                {/* Compact Disc Outer Shape */}
                <div className="cd-disc">
                  {/* CD Cover Image */}
                  <div
                    className="cd-cover-bg"
                    style={{ backgroundImage: `url("${song.cover}")` }}
                  />
                  {/* CD Plastic Iridescent Gloss Overlay */}
                  <div className="cd-gloss-overlay" />
                  {/* Metallic Inner Grooves */}
                  <div className="cd-grooves" />
                  {/* Center Hole & Ring */}
                  <div className="cd-center-ring">
                    <div className="cd-center-hole" />
                  </div>
                </div>

                {/* Song Label on Hover/Select */}
                <div className="cd-info-badge">
                  <span className="cd-badge-title">{song.title}</span>
                  <span className="cd-badge-artist">{song.artist}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT COLUMN: MUSIC PLAYER WIDGET */}
        <div className="cd-player-widget">
          {/* Top Arch Display with Cover */}
          <div className="player-arch-header">
            <div
              className="player-cover-art"
              style={{ backgroundImage: `url("${activeSong.cover}")` }}
            >
              <div className="player-cover-overlay">
                {/* Spinning mini CD icon */}
                <div className={`mini-cd-badge ${isPlaying ? 'spinning' : ''}`}>
                  <div
                    className="mini-cd-img"
                    style={{ backgroundImage: `url("${activeSong.cover}")` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Equalizer animation when playing */}
          <div className={`player-equalizer ${isPlaying ? 'active' : ''}`}>
            <span className="eq-bar bar-1"></span>
            <span className="eq-bar bar-2"></span>
            <span className="eq-bar bar-3"></span>
            <span className="eq-bar bar-4"></span>
            <span className="eq-bar bar-5"></span>
          </div>

          {/* Track Info */}
          <div className="player-track-info">
            <h4 className="player-song-title">{activeSong.title}</h4>
            <p className="player-artist-name">{activeSong.artist}</p>
          </div>

          {/* Timeline & Progress Bar */}
          <div className="player-timeline">
            <div className="time-display">
              <span className="current-time">{formatTime(currentTime)}</span>
              <span className="total-duration">{formatTime(duration)}</span>
            </div>
            <div className="progress-bar-container">
              <input
                type="range"
                min="0"
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                className="progress-slider"
                style={{
                  backgroundSize: `${(currentTime / (duration || 1)) * 100}% 100%`,
                }}
              />
            </div>
          </div>

          {/* Playback Controls */}
          <div className="player-controls">
            <button
              className="ctrl-btn prev-btn"
              onClick={handlePrev}
              title="Previous Track"
              aria-label="Previous Track"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
              </svg>
            </button>

            <button
              className={`ctrl-btn play-btn ${isPlaying ? 'playing' : ''}`}
              onClick={togglePlay}
              title={isPlaying ? 'Pause' : 'Play'}
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>

            <button
              className="ctrl-btn next-btn"
              onClick={handleNext}
              title="Next Track"
              aria-label="Next Track"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
              </svg>
            </button>
          </div>

          {/* Volume Control */}
          <div className="player-volume-row">
            <button
              className="mute-btn"
              onClick={toggleMute}
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted || volume === 0 ? (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73 4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                </svg>
              )}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="volume-slider"
              style={{
                backgroundSize: `${(isMuted ? 0 : volume) * 100}% 100%`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
