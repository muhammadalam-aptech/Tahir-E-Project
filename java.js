const playlistModalEl = document.getElementById('playlistModal');
const playlistModal = new bootstrap.Modal(playlistModalEl);
const modalArtistImg = document.getElementById('modalArtistImg');
const modalArtistName = document.getElementById('modalArtistName');
const modalTrackName = document.getElementById('modalTrackName');
const modalTrackList = document.getElementById('modalTrackList');
const modalAudio = document.getElementById('modalAudio');
const playBtn = document.getElementById('playBtn');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');

let currentIndex = 0;

// Populate modal with playlist
function openPlaylist(startIndex = 0) {
  currentIndex = startIndex;
  
  // Clear previous track list
  modalTrackList.innerHTML = '';

  playlist.forEach((track, index) => {
    const trackItem = document.createElement('button');
    trackItem.className = 'list-group-item list-group-item-action';
    trackItem.textContent = `${track.artistName} - ${track.trackName}`;
    trackItem.addEventListener('click', () => {
      playTrack(index);
    });
    modalTrackList.appendChild(trackItem);
  });

  playTrack(currentIndex);
  playlistModal.show();
}

// Play a track by index
function playTrack(index) {
  currentIndex = index;
  const track = playlist[currentIndex];
  modalAudio.src = track.audio;
  modalAudio.play();

  modalArtistImg.src = track.artistImg;
  modalArtistName.textContent = track.artistName;
  modalTrackName.textContent = track.trackName;

  // Highlight current track
  Array.from(modalTrackList.children).forEach((child, i) => {
    child.classList.toggle('active', i === currentIndex);
  });
}

// Play/Pause button
playBtn.addEventListener('click', () => {
  if (modalAudio.paused) modalAudio.play();
  else modalAudio.pause();
});

// Next/Prev buttons
nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % playlist.length;
  playTrack(currentIndex);
});

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + playlist.length) % playlist.length;
  playTrack(currentIndex);
});

// Auto-play next track when current ends
modalAudio.addEventListener('ended', () => {
  nextBtn.click();
});

// Open playlist when clicking artist card
document.querySelectorAll('.glass-card').forEach((card, index) => {
  card.addEventListener('click', (e) => {
    // Open playlist starting at first song of that artist
    const startIndex = playlist.findIndex(track => track.artistName === artists[index].name);
    openPlaylist(startIndex);
  });
});
