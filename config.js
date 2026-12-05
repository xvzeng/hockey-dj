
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
  
  // ---------- ROW 3 ----------
  { label: 'The Hockey Song', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=F5I_zaqM8LM' },

  { label: 'Get Ready Audio', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=joUdzB_fg7s' },

  { label: 'Levels', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=_ovdm2yX4MA' },

  // ---------- ROW 4 ----------
  { label: 'Believer', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=7wtfhZwyrcc' },

  { label: 'Crazy Train', type: 'youtube',
    url: 'https://youtu.be/tMDFv5m18Pw?si=i_SPdPLLS5V1Ljhg' },

  { label: 'xStep', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=PSvYfVGyQfw' },

  // ---------- ROW 5 ----------
  { label: 'Legends Are Made', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=EKVZrbitbd8' },

  { label: 'Animals', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=LyHn4Gyl9pQ' },

  { label: 'Cycles', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=KDdvGZn6Gfs' },

  // ---------- ROW 6 ----------
  { label: 'Viva La Vida', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=dvgZkm1xWPE' },

  { label: 'Party Till We Die', type: 'youtube',
    url: 'https://youtu.be/qRJejXo8AFs?si=2KcUrjxX3xxVjWEK' },

  { label: 'Back on Track', type: 'youtube',
    url: 'https://youtu.be/N9vDTYZpqXM?si=LPJNyjxYrEAjg7CC' },

  // ---------- ROW 7 ----------
  { label: 'Seven Nation Army', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=0J2QdDbelmY' },

  { label: 'Centuries', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=LBr7kECsjcQ' },

  { label: 'Try Everything', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=c6rP-YP4c5I' },

  // ---------- ROW 8 ----------
  { label: 'Eye of the Tiger', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=btPJPFnesV4' },

  { label: 'Jump', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=ggJI9dKBk48' },

  { label: 'Boom', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=lYHA_7vxrgc' },

  // ---------- ROW 9 ----------
  { label: "I'm Shipping Up to Boston", type: 'youtube',
    url: 'https://www.youtube.com/watch?v=x-64CaD8GXw' },

  { label: 'High Hopes', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=IPXIgEAGe4U' },

  { label: 'On Top of the World', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=w5tWYmIOWGk' },

  // ---------- ROW 10 ----------
  { label: "Can't Stop the Feeling", type: 'youtube',
    url: 'https://www.youtube.com/watch?v=ru0K8uYEZWw' },

  { label: "Don't Stop Believin'", type: 'youtube',
    url: 'https://www.youtube.com/watch?v=1k8craCGpgs' },

  { label: 'Split', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=1Lc3cwbLI_c' },

  // ---------- ROW 11 ----------
  { label: 'Tsunami (Radio Edit)', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=PiY_93NKUtw' },

  { label: 'Mammoth (Radio Edit)', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=8oP5dUVWSno' },

  { label: 'Bigfoot', type: 'youtube',
    url: 'https://www.youtube.com/watch?v=9ytt1ELA82U' },

 // ---------- ROW 12 -----------
   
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
 // ---------- ROW 13 -----------

{
  label: "Immortal",
  type: "youtube",
  url: "https://www.youtube.com/watch?v=lT-Nxjo_X-o",
  featured: false
},
{
  label: "Breathe",
  type: "youtube",
  url: "https://www.youtube.com/watch?v=iqbIT0Uyx0k",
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
    url: "https://www.youtube.com/watch?v=y6120QOlsfU",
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
    url: "https://www.youtube.com/watch?v=STHQpOepMHw",
    featured: false
  },

   
    // ROW 15
    {
        label: "Thunderstruck",
        type: "youtube",
        url: "https://www.youtube.com/watch?v=v2AC41dglnM",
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

    // ROW 16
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


    // ROW 17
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

   
    // ROW 18 - CHRISTMAS MUSIC
    {
        label: "🔔 Jingle Bell Rock - Bobby Helms",
        type: "youtube",
        url: "https://www.youtube.com/results?search_query=Bobby+Helms+Jingle+Bell+Rock+official+audio",
        featured: false
    },
    {
        label: "🎄 Rockin' Around the Christmas Tree - Brenda Lee",
        type: "youtube",
        url: "https://www.youtube.com/results?search_query=Brenda+Lee+Rockin+Around+the+Christmas+Tree+official",
        featured: false
    },
    {
        label: "🎅 Feliz Navidad - José Feliciano",
        type: "youtube",
        url: "https://www.youtube.com/results?search_query=Jose+Feliciano+Feliz+Navidad+official",
        featured: false
    },

    // ROW 19 - CHRISTMAS MUSIC
    {
        label: "🎅 Santa Claus Is Coming to Town ",
        type: "youtube",
        url: "https://www.youtube.com/results?search_query=Jackson+5+Santa+Claus+Is+Coming+to+Town",
        featured: false
    },
    {
        label: "🛷 Sleigh Ride ",
        type: "youtube",
        url: "https://www.youtube.com/results?search_query=The+Ronettes+Sleigh+Ride+official",
        featured: false
    },
    {
        label: "🎁 A Holly Jolly Christmas",
        type: "youtube",
        url: "https://www.youtube.com/results?search_query=Burl+Ives+A+Holly+Jolly+Christmas",
        featured: false
    },

    // ROW 20 - CHRISTMAS MUSIC
    {
        label: "🔔 Jingle Bells",
        type: "youtube",
        url: "https://www.youtube.com/results?search_query=Frank+Sinatra+Jingle+Bells+official",
        featured: false
    },
    {
        label: "🦌 Rudolph the Red-Nosed Reindeer y",
        type: "youtube",
        url: "https://www.youtube.com/results?search_query=Gene+Autry+Rudolph+the+Red+Nosed+Reindeer",
        featured: false
    },
    {
        label: "☃️ Frosty the Snowman ",
        type: "youtube",
        url: "https://www.youtube.com/results?search_query=Jimmy+Durante+Frosty+the+Snowman",
        featured: false
    },

    // ROW 21 - CHRISTMAS MUSIC
    {
        label: "🦌 Run Rudolph Run ",
        type: "youtube",
        url: "https://www.youtube.com/results?search_query=Chuck+Berry+Run+Rudolph+Run+official",
        featured: false
    },
    {
        label: "🌟 It's the Most Wonderful Time of the Year ",
        type: "youtube",
        url: "https://www.youtube.com/results?search_query=Andy+Williams+Its+the+Most+Wonderful+Time+of+the+Year",
        featured: false
    },
    {
        label: "🎀 All I Want for Christmas Is You ",
        type: "youtube",
        url: "https://www.youtube.com/results?search_query=Mariah+Carey+All+I+Want+for+Christmas+Is+You+official",
        featured: false
    },



];


