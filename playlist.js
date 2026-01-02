// Build a flat playlist from all artists
let playlist = [];
artists.forEach(artist => {
  artist.topTracks.forEach(track => {
    playlist.push({
      artistName: artist.name,
      artistImg: artist.img,
      trackName: track.name,
      audio: track.audio
    });
  });
});

let currentIndex = 0; // Index of currently playing track

// Example: function to play the current track
function playCurrentTrack() {
  const modalAudio = document.getElementById('modalAudio');
  const track = playlist[currentIndex];
  modalAudio.src = track.audio;
  modalAudio.play();
}
