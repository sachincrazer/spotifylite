/* ==========================================================================
   Spootifyy - Audio Player & Visualizer Logic
   ========================================================================== */

// Song Database
const songs = [
  {
    id: 1,
    title: "Poo Naazhi Pon Naazhi",
    artist: "Vidyasagar",
    album: "Poo Naazhi Pon Naazhi",
    duration: "4:32",
    durationSec: 272,
    url: "https://res.cloudinary.com/duptgnr0u/video/upload/v1781276187/Poo_Naazhi_Pon_Naazhi_nqfboj.mp3",
    cover: "./assets/cover_poo_naazhi.png",
    color: "#b07f15",
    artistBio: "A beautiful, timeless Malayalam melody composed by Vidyasagar. With rich vocals and a serene arrangement, this song evokes nostalgia and warmth, blending traditional rhythms with contemporary orchestrations.",
    lyrics: [
      "Poo naazhi pon naazhi... manassu thuduthu...",
      "Poo peytha raavile mannil pathiye vannu nee...",
      "Swapnangal njoriyunnoru puthiya mukham...",
      "Kanavilum ninaavilum nee mathram niranja naal...",
      "Poo naazhi pon naazhi... manassu thuduthu..."
    ]
  },
  {
    id: 2,
    title: "Malarthan Vizhundhadhu Kulame Athirnthathu",
    artist: "Ilaiyaraaja",
    album: "Malarthan Vizhundhadhu",
    duration: "5:10",
    durationSec: 310,
    url: "https://res.cloudinary.com/duptgnr0u/video/upload/v1781276239/Malarthan_Vizhundhadhu_Kulame_Athirnthathu_nywler.mp3",
    cover: "./assets/cover_malarthan.png",
    color: "#166766",
    artistBio: "A legendary creation by Ilaiyaraaja, this Tamil classic depicts the dramatic moment when a flower's fall shakes the entire pond. Features lush orchestration, a driving rhythm, and emotional string arrangements.",
    lyrics: [
      "Malarthan vizhundhadhu... kulame athirnthathu...",
      "Neeril ezhuntha alaigalal manam kalangiyadhe...",
      "Nenjil niranja ninaivugalal uyir pesiyadhe...",
      "Kaadhalenum perunj chudar ennil thondriyadhe...",
      "Malarthan vizhundhadhu... kulame athirnthathu..."
    ]
  },
  {
    id: 3,
    title: "Thikatta Thikatta Kadhalippom (ilaigal Thoongum Iravil)",
    artist: "Vidyasagar",
    album: "Thikatta Thikatta Kadhalippom",
    duration: "6:11",
    durationSec: 371,
    url: "https://res.cloudinary.com/duptgnr0u/video/upload/v1781276260/Thikatta_Thikatta_Kadhalippom_ilaigal_Thoongum_Iravil_a4hn2x.mp3",
    cover: "./assets/cover_thikatta.png",
    color: "#883348",
    artistBio: "Composed by Vidyasagar, this song captures romantic saturation and overflowing affection. Set against a backdrop of sleeping leaves ('Ilaigal Thoongum Iravil'), the melody creates an atmospheric, starry night vibe.",
    lyrics: [
      "Thikatta thikatta kadhalippom...",
      "Ilaigal thoongum iravil meliya kaatru veesum...",
      "Mounam pesum kadhal mozhiyo kaathil ketkum...",
      "Un vizhiyil en mugam paarkum inba velaiyil...",
      "Thikatta thikatta kadhalippom..."
    ]
  },
  {
    id: 4,
    title: "Thuli Eeram Surakkaadha Vaazhvil Theme",
    artist: "G. V. Prakash Kumar",
    album: "Thuli Eeram Theme",
    duration: "4:28",
    durationSec: 268,
    url: "https://res.cloudinary.com/duptgnr0u/video/upload/v1781276229/Thuli_Eeram_Surakkaadha_Vaazhvil_Theme_lboana.mp3",
    cover: "./assets/cover_thuli_eeram.png",
    color: "#463d2b",
    artistBio: "A powerful, melancholic instrumental theme by G. V. Prakash Kumar. It conveys isolation, representing a life devoid of emotional moisture, with an intense violin build-up and deep bass progression.",
    lyrics: [
      "[Instrumental Theme]",
      "A melancholic violin starts playing gently...",
      "Deep sub-bass notes echo in the background...",
      "The theme reaches a dramatic, emotional orchestral peak...",
      "[End of Instrumental Theme]"
    ]
  },
  {
    id: 5,
    title: "No Talk",
    artist: "Peyruis",
    album: "Electro Chill",
    duration: "2:25",
    durationSec: 145,
    url: "https://res.cloudinary.com/duptgnr0u/video/upload/v1781276297/no-talk-by-peyruis_ufi8o8.mp3",
    cover: "./assets/cover_no_talk.png",
    color: "#6e1d82",
    artistBio: "An upbeat, energetic electronic track by Peyruis. Blending tropical house, synthwave elements, and a catchy vocal chop, it is the perfect background track for chill, retro vibes.",
    lyrics: [
      "[Vocal Chop Intro]",
      "No talk, just action...",
      "Feel the synthwave beat, let it flow...",
      "Bass drops, electric rhythms vibe through the night...",
      "No talk... just play the music..."
    ]
  }
];

// Player State
let currentSongIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let likedSongs = new Set([1, 3]); // Songs with ID 1 and 3 are liked by default

// Audio Element configuration
const audio = new Audio();
audio.crossOrigin = "anonymous"; // Important to avoid CORS issues with Web Audio API

// Web Audio API variables
let audioContext = null;
let analyser = null;
let sourceNode = null;
let visualizerAnimationId = null;

// DOM Elements
const songsListTbody = document.getElementById("songs-list-tbody");
const playBtn = document.getElementById("play-btn");
const playIconSvg = document.getElementById("play-icon-svg");
const playAllBtn = document.getElementById("play-all-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const shuffleBtn = document.getElementById("shuffle-btn");
const repeatBtn = document.getElementById("repeat-btn");
const progressSlider = document.getElementById("progress-slider");
const progressFill = document.getElementById("progress-fill");
const timeCurrent = document.getElementById("time-current");
const timeTotal = document.getElementById("time-total");
const volumeSlider = document.getElementById("volume-slider");
const volumeFill = document.getElementById("volume-fill");
const volumeMuteBtn = document.getElementById("volume-mute-btn");
const volumeIconSvg = document.getElementById("volume-icon-svg");

// Track details in footer & right panel
const playerThumb = document.getElementById("player-thumb");
const playerTitle = document.querySelector(".player-track-name");
const playerArtist = document.querySelector(".player-track-artist");
const playerLikeBtn = document.getElementById("player-like-btn");

const rightPanel = document.getElementById("right-panel");
const closePanelBtn = document.getElementById("close-panel-btn");
const toggleVisualizerBtn = document.getElementById("toggle-visualizer-btn");
const panelCover = document.getElementById("panel-cover");
const panelTitle = document.getElementById("panel-title");
const panelArtist = document.getElementById("panel-artist");
const artistCoverBg = document.getElementById("artist-cover-bg");
const artistCardName = document.getElementById("artist-card-name");
const artistCardBio = document.getElementById("artist-card-bio");

// Lyrics Elements
const optionLyricsBtn = document.getElementById("option-lyrics");
const lyricsModal = document.getElementById("lyrics-modal");
const closeLyricsBtn = document.getElementById("close-lyrics-btn");
const lyricsContent = document.getElementById("lyrics-content");

// Navigation & Search
const navHome = document.getElementById("nav-home");
const navSearch = document.getElementById("nav-search");
const headerSearchBar = document.getElementById("header-search-bar");
const searchInput = document.getElementById("search-input");
const playlistHeroBg = document.getElementById("playlist-hero-bg");

// Initialize Application
window.addEventListener("DOMContentLoaded", () => {
  renderSongsTable(songs);
  loadSong(currentSongIndex);
  setupEventListeners();
  updateVolumeUI(volumeSlider.value);
});

// Render Songs list in main table
function renderSongsTable(songsToRender) {
  songsListTbody.innerHTML = "";
  
  if (songsToRender.length === 0) {
    songsListTbody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; padding: 40px; color: var(--text-muted);">
          No songs found matching your search.
        </td>
      </tr>
    `;
    return;
  }

  songsToRender.forEach((song, index) => {
    // Find absolute index in the global songs array
    const globalIndex = songs.findIndex(s => s.id === song.id);
    const isSongCurrent = globalIndex === currentSongIndex;
    const isSongLiked = likedSongs.has(song.id);

    const tr = document.createElement("tr");
    tr.className = isSongCurrent ? "active-row" : "";
    tr.dataset.songIndex = globalIndex;

    tr.innerHTML = `
      <td class="song-cell-num">
        <span class="song-number-val">${index + 1}</span>
        <span class="song-play-val">
          <svg viewBox="0 0 24 24" style="width: 14px; height: 14px;"><path fill="currentColor" d="M8 5.14v14l11-7a1 1 0 0 0 0-1.72z"/></svg>
        </span>
      </td>
      <td class="song-cell-title">
        <img src="${song.cover}" alt="${song.title}" class="table-album-cover">
        <div class="table-title-meta">
          <span class="table-song-title">${song.title}</span>
          <span class="table-song-artist">${song.artist}</span>
        </div>
      </td>
      <td class="col-album">${song.album}</td>
      <td class="col-date">2 days ago</td>
      <td class="cell-duration">
        <div class="table-like-cell">
          <button class="table-row-heart ${isSongLiked ? 'liked' : ''}" data-song-id="${song.id}">
            <svg viewBox="0 0 24 24" class="row-liked-icon"><path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
          </button>
          <span>${song.duration}</span>
        </div>
      </td>
    `;

    // Row click play event
    tr.addEventListener("click", (e) => {
      // Don't trigger play if clicking the heart button
      if (e.target.closest(".table-row-heart")) return;
      
      const targetIndex = parseInt(tr.dataset.songIndex);
      if (targetIndex === currentSongIndex) {
        togglePlay();
      } else {
        currentSongIndex = targetIndex;
        loadSong(currentSongIndex);
        playSong();
      }
    });

    // Liked heart click event
    const heartBtn = tr.querySelector(".table-row-heart");
    heartBtn.addEventListener("click", () => {
      toggleLikeSong(song.id);
    });

    songsListTbody.appendChild(tr);
  });
}

// Load Song Details
function loadSong(index) {
  const song = songs[index];
  audio.src = song.url;
  
  // Footer Updates
  playerThumb.src = song.cover;
  playerTitle.textContent = song.title;
  playerArtist.textContent = song.artist;
  
  if (likedSongs.has(song.id)) {
    playerLikeBtn.classList.add("active");
  } else {
    playerLikeBtn.classList.remove("active");
  }

  // Right Panel updates
  panelCover.src = song.cover;
  panelTitle.textContent = song.title;
  panelArtist.textContent = song.artist;
  artistCoverBg.style.backgroundImage = `linear-gradient(transparent, rgba(24,24,24,0.9)), url(${song.cover})`;
  artistCardName.textContent = `About ${song.artist}`;
  artistCardBio.textContent = song.artistBio;

  // Dynamic Theme Styling based on song color
  playlistHeroBg.style.setProperty("--mood-gradient-start", song.color);
  document.documentElement.style.setProperty("--mood-gradient-start", song.color);

  // Reset progress bar
  progressSlider.value = 0;
  progressFill.style.width = "0%";
  timeCurrent.textContent = "0:00";
  timeTotal.textContent = song.duration;

  // Highlights row in songs table
  updateRowHighlight();
  
  // Update lyrics modal content
  loadLyrics(song);
}

// Update Active Highlighting in the Songs List
function updateRowHighlight() {
  const rows = songsListTbody.querySelectorAll("tr");
  rows.forEach(row => {
    const idx = parseInt(row.dataset.songIndex);
    if (idx === currentSongIndex) {
      row.classList.add("active-row");
      const iconContainer = row.querySelector(".song-play-val");
      
      if (isPlaying) {
        // Show playing bar indicators or pause icon
        iconContainer.innerHTML = `
          <svg viewBox="0 0 24 24" style="width: 14px; height: 14px;"><path fill="currentColor" d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
        `;
      } else {
        // Show play icon
        iconContainer.innerHTML = `
          <svg viewBox="0 0 24 24" style="width: 14px; height: 14px;"><path fill="currentColor" d="M8 5.14v14l11-7a1 1 0 0 0 0-1.72z"/></svg>
        `;
      }
    } else {
      row.classList.remove("active-row");
      row.querySelector(".song-play-val").innerHTML = `
        <svg viewBox="0 0 24 24" style="width: 14px; height: 14px;"><path fill="currentColor" d="M8 5.14v14l11-7a1 1 0 0 0 0-1.72z"/></svg>
      `;
    }
  });
}

// Play Song
function playSong() {
  // Resume/Create Web Audio Context on interaction
  initAudioContext();

  isPlaying = true;
  audio.play()
    .then(() => {
      playIconSvg.innerHTML = `<path fill="currentColor" d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>`;
      playAllBtn.innerHTML = `<svg viewBox="0 0 24 24" class="icon-play-main"><path fill="currentColor" d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;
      updateRowHighlight();
      startVisualizer();
    })
    .catch(err => {
      console.error("Audio playback error:", err);
      isPlaying = false;
    });
}

// Pause Song
function pauseSong() {
  isPlaying = false;
  audio.pause();
  playIconSvg.innerHTML = `<path fill="currentColor" d="M8 5.14v14l11-7a1 1 0 0 0 0-1.72z"/>`;
  playAllBtn.innerHTML = `<svg viewBox="0 0 24 24" class="icon-play-main"><path fill="currentColor" d="M8 5.14v14l11-7a1 1 0 0 0 0-1.72z"/></svg>`;
  updateRowHighlight();
  stopVisualizer();
}

// Toggle Play / Pause
function togglePlay() {
  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
}

// Skip to Next Track
function nextSong() {
  if (isShuffle) {
    currentSongIndex = Math.floor(Math.random() * songs.length);
  } else {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
  }
  loadSong(currentSongIndex);
  if (isPlaying) {
    playSong();
  }
}

// Skip to Previous Track
function prevSong() {
  if (audio.currentTime > 5) {
    // If song is playing for more than 5 seconds, restart it
    audio.currentTime = 0;
  } else {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(currentSongIndex);
  }
  if (isPlaying) {
    playSong();
  }
}

// Liked Songs Toggle
function toggleLikeSong(songId) {
  const song = songs.find(s => s.id === songId);
  if (likedSongs.has(songId)) {
    likedSongs.delete(songId);
  } else {
    likedSongs.add(songId);
  }
  
  // Re-render table and update footer button
  renderSongsTable(songs);
  if (songs[currentSongIndex].id === songId) {
    if (likedSongs.has(songId)) {
      playerLikeBtn.classList.add("active");
    } else {
      playerLikeBtn.classList.remove("active");
    }
  }
}

// Time Format Utility (convert seconds to M:SS)
function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Update Audio Progress
function updateProgress(e) {
  const { duration, currentTime } = e.srcElement;
  const progressPercent = (currentTime / duration) * 100;
  progressSlider.value = isNaN(progressPercent) ? 0 : progressPercent;
  progressFill.style.width = `${progressSlider.value}%`;
  timeCurrent.textContent = formatTime(currentTime);
  
  // Auto sync active lyric line
  syncLyrics(currentTime, duration);
}

// Seek Song Position
function setProgress() {
  const seekTime = (progressSlider.value / 100) * audio.duration;
  audio.currentTime = seekTime;
}

// Volume Controls
function updateVolumeUI(value) {
  volumeFill.style.width = `${value}%`;
  audio.volume = value / 100;

  // Change volume icons based on level
  if (value == 0 || audio.muted) {
    volumeIconSvg.innerHTML = `<path fill="currentColor" d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.21.05-.42.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>`;
  } else if (value < 40) {
    volumeIconSvg.innerHTML = `<path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>`;
  } else {
    volumeIconSvg.innerHTML = `<path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>`;
  }
}

// Toggle Mute
let lastVolumeVal = 70;
function toggleMute() {
  if (audio.muted) {
    audio.muted = false;
    volumeSlider.value = lastVolumeVal;
  } else {
    lastVolumeVal = volumeSlider.value;
    audio.muted = true;
    volumeSlider.value = 0;
  }
  updateVolumeUI(volumeSlider.value);
}

// Initialize Web Audio API Analyser
function initAudioContext() {
  if (audioContext) return; // Already initialized

  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioContext = new AudioContextClass();
    analyser = audioContext.createAnalyser();
    analyser.fftSize = 128; // Keeps the layout clean (64 frequency bins)

    // Connect source to analyser and speaker destination
    sourceNode = audioContext.createMediaElementSource(audio);
    sourceNode.connect(analyser);
    analyser.connect(audioContext.destination);
  } catch (e) {
    console.warn("Web Audio API not fully supported or restricted by browser permissions:", e);
  }
}

// Audio Visualizer Canvas Loop
function startVisualizer() {
  if (!analyser) return;
  
  const canvas = document.getElementById("audio-visualizer");
  const ctx = canvas.getContext("2d");
  const bufferLength = analyser.frequencyBinCount;
  const dataArray = new Uint8Array(bufferLength);

  // Resize canvas display buffer
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  function draw() {
    if (!isPlaying) return;
    
    visualizerAnimationId = requestAnimationFrame(draw);
    analyser.getByteFrequencyData(dataArray);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw stylized neon frequency bars
    const barWidth = (canvas.width / bufferLength) * 1.5;
    let barHeight;
    let x = 0;

    for (let i = 0; i < bufferLength; i++) {
      barHeight = dataArray[i];

      // Dynamic color gradient based on current song color
      const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);
      gradient.addColorStop(0, "rgba(29, 185, 84, 0.2)"); // Translucent Spotify Green base
      gradient.addColorStop(0.5, songs[currentSongIndex].color); // Song theme color middle
      gradient.addColorStop(1, "#1db954"); // Vivid Spotify Green peak

      ctx.fillStyle = gradient;
      
      // Mirror / rounded look
      const drawnHeight = (barHeight / 255) * canvas.height * 0.85;
      ctx.fillRect(x, canvas.height - drawnHeight, barWidth - 3, drawnHeight);

      x += barWidth;
    }
  }

  // Stop current loops if running
  if (visualizerAnimationId) {
    cancelAnimationFrame(visualizerAnimationId);
  }
  draw();
}

function stopVisualizer() {
  if (visualizerAnimationId) {
    cancelAnimationFrame(visualizerAnimationId);
    visualizerAnimationId = null;
  }
}

// Lyrics System: Load & Sync
function loadLyrics(song) {
  lyricsContent.innerHTML = "";
  
  if (!song.lyrics || song.lyrics.length === 0) {
    lyricsContent.innerHTML = `<p class="no-lyrics">Lyrics not available for this song.</p>`;
    return;
  }

  song.lyrics.forEach((line, index) => {
    const p = document.createElement("p");
    p.className = `lyrics-line ${index === 0 ? 'active' : ''}`;
    p.textContent = line;
    p.dataset.lineIndex = index;
    
    // Jump track duration when lyric line clicked
    p.addEventListener("click", () => {
      const lineFraction = index / song.lyrics.length;
      audio.currentTime = lineFraction * audio.duration;
    });

    lyricsContent.appendChild(p);
  });
}

function syncLyrics(currentTime, duration) {
  if (!audio.duration || lyricsContent.querySelector(".no-lyrics")) return;

  const lines = lyricsContent.querySelectorAll(".lyrics-line");
  if (lines.length === 0) return;

  const progressFraction = currentTime / duration;
  const activeIndex = Math.min(
    Math.floor(progressFraction * lines.length),
    lines.length - 1
  );

  lines.forEach((line, index) => {
    if (index === activeIndex) {
      line.classList.add("active");
      // Auto-scroll inside modal to active lyric line
      if (lyricsModal.classList.contains("hidden") === false) {
        line.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    } else {
      line.classList.remove("active");
    }
  });
}

// Setup Event Handlers
function setupEventListeners() {
  // Play button footer
  playBtn.addEventListener("click", () => {
    togglePlay();
  });

  // Play button main hero
  playAllBtn.addEventListener("click", () => {
    togglePlay();
  });

  // Next/Prev track
  nextBtn.addEventListener("click", nextSong);
  prevBtn.addEventListener("click", prevSong);

  // Audio status handlers
  audio.addEventListener("timeupdate", updateProgress);
  audio.addEventListener("ended", () => {
    if (isRepeat) {
      audio.currentTime = 0;
      playSong();
    } else {
      nextSong();
    }
  });

  // Seek Progress Slider
  progressSlider.addEventListener("input", setProgress);
  progressSlider.addEventListener("change", setProgress);

  // Volume sliders
  volumeSlider.addEventListener("input", (e) => {
    const val = e.target.value;
    audio.muted = false;
    updateVolumeUI(val);
  });

  volumeMuteBtn.addEventListener("click", toggleMute);

  // Shuffle & Repeat toggle
  shuffleBtn.addEventListener("click", () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle("active", isShuffle);
  });

  repeatBtn.addEventListener("click", () => {
    isRepeat = !isRepeat;
    repeatBtn.classList.toggle("active", isRepeat);
  });

  // Sidebar heart toggle / Like active footer song
  playerLikeBtn.addEventListener("click", () => {
    toggleLikeSong(songs[currentSongIndex].id);
  });

  // Toggle Panel views
  toggleVisualizerBtn.addEventListener("click", () => {
    rightPanel.classList.toggle("closed");
    // Trigger visualizer redraw on resize
    if (isPlaying) {
      setTimeout(startVisualizer, 300);
    }
  });

  closePanelBtn.addEventListener("click", () => {
    rightPanel.classList.add("closed");
  });

  // Lyrics Overlay Modal
  optionLyricsBtn.addEventListener("click", () => {
    const song = songs[currentSongIndex];
    lyricsModal.style.backgroundColor = song.color;
    lyricsModal.classList.remove("hidden");
    
    // Smooth scroll to active line
    setTimeout(() => {
      const activeLine = lyricsContent.querySelector(".lyrics-line.active");
      if (activeLine) activeLine.scrollIntoView({ block: "center" });
    }, 100);
  });

  closeLyricsBtn.addEventListener("click", () => {
    lyricsModal.classList.add("hidden");
  });

  // Navigation click simulation
  navHome.addEventListener("click", () => {
    navHome.classList.add("active");
    navSearch.classList.remove("active");
    headerSearchBar.classList.add("hidden");
    
    // Reset song list to full
    renderSongsTable(songs);
  });

  navSearch.addEventListener("click", () => {
    navSearch.classList.add("active");
    navHome.classList.remove("active");
    headerSearchBar.classList.remove("hidden");
    searchInput.focus();
  });

  // Dynamic Search function
  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (!query) {
      renderSongsTable(songs);
      return;
    }

    const filtered = songs.filter(song => 
      song.title.toLowerCase().includes(query) || 
      song.artist.toLowerCase().includes(query) ||
      song.album.toLowerCase().includes(query)
    );
    renderSongsTable(filtered);
  });
}
