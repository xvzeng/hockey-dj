// Edit this file to update the shared team's music buttons.
// type: 'youtube' | 'spotify' | 'website'
// For YouTube, use a normal video URL. For Spotify, use a track/playlist URL.
// Website entries can only play in-page if the provider allows embedding.
window.HOCKEY_DJ_TRACKS = [
  { label: '🏒 Team Intro 1', type: 'audio', url: 'https://audio.atmoscraft.com/hockey/clubs/sabres/cuhl3/intro%201.mp3', featured: true},
  { label: '🏒 Team Intro 2', type: 'audio', url: 'https://audio.atmoscraft.com/hockey/clubs/sabres/cuhl3/intro%202.mp3', featured: true},
  { label: '🎵 Warm Up', type: 'spotify', url: '' },
  { label: '⚡ Power Play', type: 'youtube', url: '' },
  { label: '🥅 Penalty', type: 'youtube', url: '' },
  { label: '🏆 Victory', type: 'youtube', url: '' },
  ...Array.from({length:24}, (_, i) => ({label: `Song ${i + 7}`, type: 'youtube', url: ''}))
];
