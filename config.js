/**
 * HOCKEY DJ 1.2 — MUSIC CONFIGURATION
 * ------------------------------------
 * Edit this file when adding or renaming songs.
 * Supported types: audio (direct MP3), youtube, spotify, website.
 * Keep copyrighted/team audio URLs private if required by the owner.
 * IMPORTANT: URLs in a PUBLIC GitHub repository are publicly visible.
 */

// 01. TOP GOAL BUTTON — independent of the 30 music slots.
window.HOCKEY_DJ_GOAL = {
  label: '🚨 GOAL!',
  type: 'audio',
  url: 'https://audio.atmoscraft.com/hockey/clubs/sabres/goal.mp3'.
};

// 02. MUSIC GRID — exactly 30 buttons, 3 columns × 10 rows.
window.HOCKEY_DJ_TRACKS = [
  { label: '🏒 Team Intro 1', type: 'audio', url: 'https://audio.atmoscraft.com/hockey/clubs/sabres/cuhl3/intro%201.mp3' }, // Paste existing Intro 1 MP3 URL.
  { label: '🏒 Team Intro 2', type: 'audio', url: 'https://audio.atmoscraft.com/hockey/clubs/sabres/cuhl3/intro%202.mp3' }, // Paste existing Intro 2 MP3 URL.
  { label: '🎵 Warm Up', type: 'spotify', url: '' },
  { label: '⚡ Power Play', type: 'youtube', url: '' },
  { label: '🥅 Penalty', type: 'youtube', url: '' },
  { label: '🏆 Victory', type: 'youtube', url: '' },
  ...Array.from({ length: 24 }, (_, i) => ({
    label: `Song ${i + 7}`,
    type: 'youtube',
    url: ''
  }))
];
