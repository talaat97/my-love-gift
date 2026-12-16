/* Central gift configuration. Change these values to personalize the website. */
window.GIFT_CONFIG = {
  recipient: { name: "Ahmed", arabicName: "أحمد", gender: "male" }, // Update all three values when changing recipient
  friendshipStartDate: "2024-05-12",
  media: {
    photoDirectory: "assets/photos/",
    heroPhoto: "", // Optional exact filename from photos.json; empty uses the first photo
    music: {
      audioSrc: "", // Optional local file, e.g. "assets/music/our-song.mp3"
      youtubeVideoId: "CCRxEbi75iE", // Used when audioSrc is empty
    },
    videos: [
      "WhatsApp Video 2026-12-07 at 9.29.53 PM.mp4",
      "WhatsApp Video 2026-12-07 at 9.30.03 PM.mp4",
    ],
  },
  messages: {
    closingNote: "Thank you for being part of my story. May life bring you soft days, loud laughs, beautiful surprises, and a thousand reasons to smile. You deserve all of it. ♡",
  },
};
