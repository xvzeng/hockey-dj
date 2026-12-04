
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
    label: '🏒 Team Intro 1',
    type: 'audio',
    url: 'https://audio.atmoscraft.com/hockey/clubs/sabres/cuhl3/intro%201.mp3'
  },

  {
    label: '🏒 Team Intro 2',
    type: 'audio',
    url: 'https://audio.atmoscraft.com/hockey/clubs/sabres/cuhl3/intro%202.mp3'
  },

  {
    label: '🎵 Warm Up',
    type: 'spotify',
    url: ''
  },


  // ---------- ROW 2 ----------

  {
    label: '⚡ Power Play',
    type: 'youtube',
    url: ''
  },

  {
    label: '🥅 Penalty',
    type: 'youtube',
    url: ''
  },

  {
    label: '🏆 Victory',
    type: 'youtube',
    url: ''
  },


  // ---------- ROWS 3–10 ----------
  // Automatically generate the remaining 24 buttons.

  ...Array.from({ length: 24 }, (_, index) => ({
    label: `Song ${index + 7}`,
    type: 'audio',
    url: ''
  }))

];
