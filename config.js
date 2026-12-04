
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
  { label: '1 - The Hockey Song', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=F5I_zaqM8LM' },

  { label: '2 - Get Ready Audio', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=joUdzB_fg7s' },

  { label: '3 - Levels', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=_ovdm2yX4MA' },

  // ---------- ROW 4 ----------
  { label: '4 - Believer', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=7wtfhZwyrcc' },

  { label: '5 - Crazy Train', type: 'youtube',
    url: 'https://youtu.be/tMDFv5m18Pw?si=i_SPdPLLS5V1Ljhg'}, 

  { label: '6 - xStep', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=PSvYfVGyQfw' },

  // ---------- ROW 5 ----------
  { label: '7 - Legends Are Made', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=EKVZrbitbd8' },

  { label: '8 - Animals', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=LyHn4Gyl9pQ' },

  { label: '9 - Cycles', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=KDdvGZn6Gfs' },

  // ---------- ROW 6 ----------
{
  label: "10 - Viva La Vida",
  type: "youtube",
  url: "https://www.youtube.com/watch?v=dvgZkm1xWPE"
},
{
  label: "11 - Party Till We Die",
  type: "spotify",
  url: "https://youtu.be/qRJejXo8AFs?si=2KcUrjxX3xxVjWEK"
},
{
  label: "12 - Back on Track",
  type: "youtube",
  url: "https://youtu.be/N9vDTYZpqXM?si=LPJNyjxYrEAjg7CC"
},

  // ---------- ROW 7 ----------
{
  label: "13 - Seven Nation Army",
  type: "youtube",
  url: "https://www.youtube.com/watch?v=0J2QdDbelmY"
},
{
  label: "14 - Centuries",
  type: "youtube",
  url: "https://www.youtube.com/watch?v=LBr7kECsjcQ"
},
{
  label: "15 - Try Everything",
  type: "youtube",
  url: "https://www.youtube.com/watch?v=c6rP-YP4c5I"
},

  // ---------- ROW 8 ----------   
{
  label: "16 - Eye of the Tiger",
  type: "youtube",
  url: "https://www.youtube.com/watch?v=btPJPFnesV4"
},
{
  label: "17 - Jump ",
  type: "youtube",
  url: "https://www.youtube.com/watch?v=ggJI9dKBk48"
},
{
  label: "18 - Boom",
  type: "youtube",
  url: "https://www.youtube.com/watch?v=lYHA_7vxrgc"
},


  // ---------- ROW 9 ----------

{
  label: "19 -  I'm Shipping Up to Boston",
  type: "youtube",
  url: "https://www.youtube.com/watch?v=x-64CaD8GXw"
},
{
  label: "20 - High Hopes",
  type: "youtube",
  url: "https://www.youtube.com/watch?v=IPXIgEAGe4U"
},
{
  label: "21 - On Top of the World",
  type: "youtube",
  url: "https://www.youtube.com/watch?v=w5tWYmIOWGk"
},


  // ---------- ROW 10 ----------

{
  label: "22 - Can't Stop the Feeling",
  type: "youtube",
  url: "https://www.youtube.com/watch?v=ru0K8uYEZWw"
},
{
  label: "23 - Don't Stop Believin' ",
  type: "youtube",
  url: "https://www.youtube.com/watch?v=1k8craCGpgs"
},
{
  label: "24 - Split",
  type: "youtube",
  url: "https://www.youtube.com/watch?v=1Lc3cwbLI_c"
},


  // ---------- ROW 11 ----------

{
  label: "🌊 Tsunami (Radio Edit) - DVBBS & Borgeous",
  type: "youtube",
  url: "https://www.youtube.com/watch?v=PiY_93NKUtw"
},
{
  label: "🦣 Mammoth (Radio Edit) - Dimitri Vegas & Like Mike, MOGUAI",
  type: "youtube",
  url: "https://www.youtube.com/watch?v=8oP5dUVWSno"
},
{
  label: "👣 Bigfoot - W&W",
  type: "youtube",
  url: "https://www.youtube.com/watch?v=9ytt1ELA82U"
},



];


