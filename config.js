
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


 
/* ==========================================
   TEAM MUSIC — config.js
   Compatible with Team Music v2.0

   ⏸️ = Intermission / Period Break
   🎄 = Christmas Music

   start = YouTube starting time in seconds

   Keep the first 6 gold buttons.
   Preserve the existing song order.
   ========================================== */

window.HOCKEY_DJ_TRACKS = [

  // ---------- ROW 1 ----------

  {
    label: "⚔️ Sabre's Edge Intro",
    type: "audio",
    url: "https://audio.atmoscraft.com/hockey/clubs/sabres/cuhl3/intro%201.mp3"
  },
  {
    label: "🔥 No More Fear Intro",
    type: "audio",
    url: "https://audio.atmoscraft.com/hockey/clubs/sabres/cuhl3/intro%202.mp3"
  },
  {
    label: "🏆 Victory",
    type: "audio",
    url: "https://audio.atmoscraft.com/hockey/clubs/sabres/victory.mp3"
  },

  // ---------- ROW 2 ----------

  {
    label: "⚡ Power Play",
    type: "audio",
    url: "https://audio.atmoscraft.com/hockey/clubs/sabres/cuhl3/power.mp3"
  },
  {
    label: "🥅 Goalie Love #1",
    type: "audio",
    url: "https://audio.atmoscraft.com/hockey/hockified-hits/he-will-block-you.mp3"
  },
  {
    label: "🥅 Goalie Love #2",
    type: "audio",
    url: "https://audio.atmoscraft.com/hockey/hockified-hits/where-them-goals-at.mp3"
  },

  // ---------- ROW 3 ----------

  {
    label: "The Hockey Song",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=F5I_zaqM8LM"
  },
  {
    label: "Get Ready Audio",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=joUdzB_fg7s"
  },
  {
    label: "Levels",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=wDuoOapZ9Z0",
    start: 63,
    featured: false
  },

  // ---------- ROW 4 ----------

  {
    label: "Believer",
    type: "youtube",
    url: "https://youtu.be/IhP3J0j9JmY?si=KYlu65r8JLwXxHTm"
  },
  {
    label: "Crazy Train",
    type: "youtube",
    url: "https://youtu.be/tMDFv5m18Pw?si=i_SPdPLLS5V1Ljhg"
  },
  {
    label: "xStep",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=PSvYfVGyQfw"
  },

  // ---------- ROW 5 ----------

  {
    label: "Legends Are Made",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=EKVZrbitbd8"
  },
  {
    label: "Animals",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=LyHn4Gyl9pQ",
    start: 66,
    featured: false
  },
  {
    label: "Cycles",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=KDdvGZn6Gfs"
  },

  // ---------- ROW 6 ----------

  {
    label: "Viva La Vida",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=dvgZkm1xWPE"
  },
  {
    label: "Hall of Fame ⏸️",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=dtgoDXEOxTM"
  },
  {
    label: "Back on Track",
    type: "youtube",
    url: "https://youtu.be/N9vDTYZpqXM?si=LPJNyjxYrEAjg7CC"
  },

  // ---------- ROW 7 ----------

  {
    label: "Seven Nation Army",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=0J2QdDbelmY",
    start: 2,
    featured: false
  },
  {
    label: "Centuries",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=LBr7kECsjcQ",
    start: 2,
    featured: false
  },
  {
    label: "Try Everything ⏸️",
    type: "youtube",
    url: "https://youtu.be/6z7f4IhF4Gg?si=JUTjNgKJWEOu7Nrp"
  },

  // ---------- ROW 8 ----------

  {
    label: "Eye of the Tiger",
    type: "youtube",
    url: "https://youtu.be/S-LO6dctBms?si=7Lt9QGSk4IYbQg2X",
    start: 9,
    featured: false
  },
  {
    label: "Jump",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=ggJI9dKBk48"
  },
  {
    label: "Boom",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=lYHA_7vxrgc"
  },

  // ---------- ROW 9 ----------

  {
    label: "When We Play Hockey – NHL",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=JPhHkxryEhg",
    featured: false
  },
  {
    label: "High Hopes",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=IPXIgEAGe4U",
    start: 16,
    featured: false
  },
  {
    label: "On Top of the World ⏸️",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=w5tWYmIOWGk"
  },

  // ---------- ROW 10 ----------

  {
    label: "Can't Stop the Feeling ⏸️",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=ru0K8uYEZWw"
  },
  {
    label: "Don't Stop Believin' ⏸️",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=1k8craCGpgs"
  },
  {
    label: "Split",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=1Lc3cwbLI_c",
    start: 35,
    featured: false
  },

  // ---------- ROW 11 ----------

  {
    label: "Tsunami (Radio Edit)",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=PiY_93NKUtw"
  },
  {
    label: "Mammoth (Radio Edit)",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=8oP5dUVWSno"
  },
  {
    label: "Bigfoot",
    type: "youtube",
    url: "https://youtu.be/I7ojjXOzbx8?si=Z2t-R4iEAgUO1Rnj"
  },

  // ---------- ROW 12 ----------

  {
    label: "We Will Rock You",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=ipDEXJHEfTI",
    featured: false
  },
  {
    label: "Axel F",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=Y8d86tUxNf8",
    featured: false
  },
  {
    label: "White Clouds",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=PGkI2Yi4QUQ",
    featured: false
  },

  // ---------- ROW 13 ----------

  {
    label: "Immortal",
    type: "youtube",
    url: "https://youtu.be/2R06ch5QYYA?si=U4o4h1CRD_-Fb95F",
    featured: false
  },
  {
    label: "Breathe",
    type: "youtube",
    url: "https://youtu.be/LGG6OXR3W5I?si=0bV5OIJaA0q1MMlO",
    featured: false
  },
  {
    label: "Stampede",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=Qt0aBhKoeFc",
    featured: false
  },

  // ---------- ROW 14 ----------

  {
    label: "Sandstorm",
    type: "youtube",
    url: "https://youtu.be/hQ5ufAE3d7w?si=llfTDHbs6ngKvhMy",
    featured: false
  },
  {
    label: "El Mariachi",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=ocLD1FW0WKg",
    featured: false
  },
  {
    label: "Tremor",
    type: "youtube",
    url: "https://youtu.be/tRwJ-Yx2u6A?si=AHsTt_fNCbae-EMY",
    featured: false
  },

  // ---------- ROW 15 ----------

  {
    label: "Thunderstruck - Instrumental",
    type: "youtube",
    url: "https://youtu.be/mi0gw3iG1rE?si=imMjlOtop7MbopOW",
    featured: false
  },
  {
    label: "Song 2 - Blur",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=SSbBvKaM6sk",
    featured: false
  },
  {
    label: "Best Day of My Life",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=Y66j_BUCBMY",
    featured: false
  },

  // ---------- ROW 16 ----------

  {
    label: "Sirius",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=OkC_oi0ksuw",
    featured: false
  },
  {
    label: "The Final Countdown",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=9jK-NcRmVcw",
    featured: false
  },
  {
    label: "Remember the Name - Instrumental",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=q-SPwTWQCuA",
    featured: false
  },

  // ---------- ROW 17 ----------

  {
    label: "Crowd Chant",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=eoWtsVXPExs",
    featured: false
  },
  {
    label: "Blitzkrieg Bop",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=268C3N2dDYk",
    featured: false
  },
  {
    label: "Thunder",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=fKopy74weus",
    featured: false
  },

  // ---------- ROW 18 ----------

  {
    label: "Yeah! - Usher (Instrumental)",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=ze5RdMIZlCc",
    featured: false
  },
  {
    label: "We Are the Champions",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=04854XqcfCY",
    featured: false
  },
  {
    label: "🎄 O Christmas Tree",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=_AfKuB_K8MQ",
    featured: false
  },

  // ---------- ROW 19: CHRISTMAS ----------

  {
    label: "🔔 Jingle Bell Rock",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=Rnil5LyK_B0",
    featured: false
  },
  {
    label: "🎄 Rockin' Around the Christmas Tree",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=TFsZy9t-qDc",
    featured: false
  },
  {
    label: "🎅 Feliz Navidad",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=N8NcQzMQN_U",
    featured: false
  },

  // ---------- ROW 20: CHRISTMAS ----------

  {
    label: "🎅 Santa Claus Is Coming to Town",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=HhiUOCo8LYQ",
    featured: false
  },
  {
    label: "🛷 Sleigh Ride",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=DkXIJe8CaIc",
    featured: false
  },
  {
    label: "🎁 A Holly Jolly Christmas",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=e_AMTbO50vU",
    featured: false
  },

  // ---------- ROW 21: CHRISTMAS ----------

  {
    label: "🔔 Jingle Bells",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=hLf0-lro8X8",
    featured: false
  },
  {
    label: "🦌 Rudolph the Red-Nosed Reindeer",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=44bL90HP0Ys",
    featured: false
  },
  {
    label: "☃️ Frosty the Snowman",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=3Pu-bVrndgY",
    featured: false
  },

  // ---------- ROW 22: CHRISTMAS ----------

  {
    label: "🦌 Run Rudolph Run",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=YiadNVhaGwk",
    featured: false
  },
  {
    label: "🌟 It's the Most Wonderful Time of the Year",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=cbZTfrhcamA",
    featured: false
  },
  {
    label: "🎀 All I Want for Christmas Is You",
    type: "youtube",
    url: "https://www.youtube.com/watch?v=yXQViqx6GMY",
    featured: false
  }

];


