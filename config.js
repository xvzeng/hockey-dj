
/**
 * =========================================================
 * HOCKEY DJ — MUSIC CONFIGURATION
 * Version: 1.3
 *
 * Edit this file to update music buttons.
 *
 * Supported types:
 *   audio   = MP3 / direct audio URL
 *   youtube = YouTube video URL
 *   spotify = Spotify track or playlist URL
 *   website = Embeddable website
 *
 * IMPORTANT:
 * Keep all quotes, commas, and brackets intact.
 * =========================================================
 */


/* =========================================================
   SECTION 1 — INDEPENDENT GOAL HORN
   This does NOT occupy one of the 30 music slots.
   ========================================================= */

window.HOCKEY_DJ_GOAL = {
  label: '🚨 GOAL!',
  type: 'audio',
  url: 'https://audio.atmoscraft.com/hockey/clubs/sabres/goal.mp3'
};


/* =========================================================
   SECTION 2 — TEAM MUSIC BUTTONS
   First row: Team Intro 1 | Team Intro 2 | Warm Up
   ========================================================= */

window.HOCKEY_DJ_TRACKS = [

  // ---------- ROW 1 ----------

  {
    label: "⚔️ Sabre's Edge Intro",
    type: 'audio',
    url: 'https://audio.atmoscraft.com/hockey/clubs/sabres/cuhl3/intro%201.mp3'
  },

  {
    label: '🔥 No More Fear Intro',
    type: 'audio',
    url: 'https://audio.atmoscraft.com/hockey/clubs/sabres/cuhl3/intro%202.mp3'
  },


  {
    label: '🏆 Victory',
    type: 'audio',
    url: 'https://audio.atmoscraft.com/hockey/clubs/sabres/victory.mp3'
  },


  // ---------- ROW 2 ----------

  {
    label: '⚡ Power Play',
    type: 'audio',
    url: 'https://audio.atmoscraft.com/hockey/clubs/sabres/cuhl3/power.mp3'
  },

  {
    label: '🥅 Goalie Love #1',
    type: 'audio',
    url: 'https://audio.atmoscraft.com/hockey/hockified-hits/he-will-block-you.mp3'
  },

  {
    label: '🥅 Goalie Love #2',
    type: 'audio',
    url: 'https://audio.atmoscraft.com/hockey/hockified-hits/where-them-goals-at.mp3'
  },


  // ---------- ROWS 3–10 ----------
  // Automatically generate the remaining 24 buttons.

  // ...Array.from({ length: 24 }, (_, index) => ({
  //   label: `Song ${index + 7}`,
  //   type: 'audio',
  //   url: ''
 //  }))

   
  // ---------- ROW 3 ----------
  { label: '1 - The Hockey Song', type: 'spotify', 
   url: 'https://open.spotify.com/track/2g8q4vNuoVpLJGK17kVcoR?si=f0ef4a57ea7f4dcc' },
  { label: '2 - Freaks', type: 'spotify', 
   url: 'https://open.spotify.com/track/62feRreeM9ea7i2VHVSKrg?si=709dcae4ac8f4c5c' },
  { label: '3 - Get Ready', type: 'spotify', 
   url: 'https://open.spotify.com/track/4tvOVmc2jorV20Z2hFDtDg?si=6eba90dea6814a77' },

  // ---------- ROW 4 ----------
  { label: '1 - The Hockey Song', type: 'youtube', 
   url: 'https://www.youtube.com/watch?v=F5I_zaqM8LM' },
  { label: 'Song 11', type: 'spotify', url: '' },
  { label: 'Song 12', type: 'spotify', url: '' },

  // ---------- ROW 5 ----------
  { label: '7 - Legends Are Made', type: 'spotify', 
   url: 'https://open.spotify.com/track/0yqrhHrcWLMjBylHReDN5u?si=995ba08ed5cb4a11' },
  { label: 'Song 14', type: 'spotify', url: '' },
  { label: 'Song 15', type: 'spotify', url: '' },

  // ---------- ROW 6 ----------
  { label: 'Song 16', type: 'spotify', url: '' },
  { label: 'Song 17', type: 'spotify', url: '' },
  { label: 'Song 18', type: 'spotify', url: '' },

  // ---------- ROW 7 ----------
  { label: 'Song 19', type: 'spotify', url: '' },
  { label: 'Song 20', type: 'spotify', url: '' },
  { label: 'Song 21', type: 'spotify', url: '' },

  // ---------- ROW 8 ----------
  { label: 'Song 22', type: 'spotify', url: '' },
  { label: 'Song 23', type: 'spotify', url: '' },
  { label: 'Song 24', type: 'spotify', url: '' },

  // ---------- ROW 9 ----------
  { label: 'Song 25', type: 'spotify', url: '' },
  { label: 'Song 26', type: 'spotify', url: '' },
  { label: 'Song 27', type: 'spotify', url: '' },

  // ---------- ROW 10 ----------
  { label: 'Song 28', type: 'spotify', url: '' },
  { label: 'Song 29', type: 'spotify', url: '' },
  { label: 'Song 30', type: 'spotify', url: '' }

];


