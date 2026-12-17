/* ------------------------------------------------------------------
   SURPRISE_VIDEO: "One Last Surprise" 39-second video reveal config.
   Drop your clip at videos/surprise.mp4 (relative to index.html).
------------------------------------------------------------------- */
window.SURPRISE_VIDEO = {
  src: "videos/surprise.mp4",
  duration: 39,
  coverTitle: "Wait—don't scroll past this 🎁",
  coverSubtext: "I hid one last surprise right here. Tap to unlock 39 seconds of good vibes.",
  afterMessage: "I know you're smiling seeing this video right now 😄 Give a wide smile—it's totally fine, take your time! 💛",
};

/* ------------------------------------------------------------------
   config.js: every word, color, emoji and snack on the site lives here.
   Edit freely. Use {name} anywhere in a string to insert friendName.
------------------------------------------------------------------- */
window.CONFIG = {
  friendName: "Harshitha",

  colors: {
    cream: "#FFF8F0",   // page background
    hoop: "#F26419",    // basketball orange
    navy: "#1D2D44",    // text, scoreboard, outlines
    butter: "#FFE066",  // highlights
  },
  confettiColors: ["#F26419", "#FFE066", "#1D2D44", "#FFFFFF", "#FF9F68"],

  /* Shown on phones and small tablets (under minWidth) */
  gate: {
    minWidth: 1024,
    headline: "Whoa, timeout! 🏀",
    sub: "This court is built for the big screen. Please open this link on a laptop—your phone can't handle the apology vibes.",
    sticker: "Nice try though",
  },

  /* Section 1 */
  hero: {
    headline: "Hey {name}, calling a quick timeout ⏱️",
    sub: "I messed up the last play, so I built you a tiny corner of the internet to say I'm really sorry.",
    cta: "Okay, let's hear it →",
    tagTop: "MY BAD",
    tagNumber: "#00",
    tagBottom: "Season: awkward",
    stickers: [
      { e: "🏀", top: "8%",  left: "3%",  rot: -12, size: 54 },
      { e: "🩹", top: "62%", left: "6%",  rot: 18,  size: 44 },
      { e: "✨", top: "14%", right: "6%", rot: 8,   size: 40 },
      { e: "🫠", top: "74%", right: "9%", rot: -10, size: 52 },
    ],
  },

  /* Section 2 */
  fouls: {
    heading: "The fouls I'm owning up to",
    hint: "Tap a card to see the ref's call",
    flipBack: "Tap to flip back",
    stickers: [
      { e: "😅", top: "6%", right: "4%", rot: 14, size: 46 },
      { e: "🩹", top: "86%", left: "3%", rot: -16, size: 40 },
    ],
    items: [
      {
        emoji: "🟨",
        label: "Personal Foul",
        title: "Overreacting",
        text: "I let my own head get the best of me and reacted instead of actually pausing and listening to you.",
      },
      {
        emoji: "🟧",
        label: "Technical Foul",
        title: "Wrong Energy",
        text: "You didn't deserve the frustration or the attitude. I'm genuinely sorry for making things weird between us.",
      },
      {
        emoji: "🔁",
        label: "Turnover",
        title: "Forgetting What Matters",
        text: "Our friendship matters way more than winning an argument or being right. I'll do better next time—and give you space when you need it.",
      },
    ],
  },

  /* Best Plays photo gallery (photos themselves are listed in the PHOTOS array at the top of index.html) */
  gallery: {
    note: "scrapbook page",
    heading: "Wait—before you decide, remember our good plays 📸",
    placeholder: "Photo goes here",
  },

  /* Mini Cooper road strip above the playlist */
  road: {
    hint: "psst, give the car a honk",
    beep: "Beep! Beep! 💨",
    banner: "Best team! 🏀",
    carLabel: "Honk the Mini Cooper",
  },

  /* Emergency mood-reset playlist (tracks themselves are listed in the SONGS array at the top of index.html) */
  playlist: {
    note: "Still a little angry? Click these one by one 🎧",
    heading: "Still mad? Okay, emergency mood-reset playlist 😤→😌",
    sub: "30-second hooks of your favorites. Start with #1 and work your way down.",
    playedBadge: "Played ✓",
    unlockAnyway: "Unlock anyway",
    bannerText: "Mood check: slightly less mad now? 💛",
    bannerBtn: "Scroll to the scoreboard ↓",
    stickers: [
      { e: "🎵", top: "4%", left: "2%", rot: -14, size: 44 },
      { e: "✨", top: "10%", right: "3%", rot: 12, size: 40 },
      { e: "🎶", top: "86%", left: "3%", rot: 10, size: 42 },
      { e: "💛", top: "84%", right: "4%", rot: -10, size: 42 },
    ],
  },

  /* Section 3 */
  game: {
    heading: "Shoot to hear the real apology 🏀",
    sub: "Pull the ball back, aim with the dotted line, let go. Three buckets unlock three notes.",
    hint: "Drag back from the ball, then release",
    skip: "Skip to the good part",
    progress: "Buckets",
    locked: "Sink shot {n} to unlock",
    soundOn: "Sound on",
    soundOff: "Sound off",
    messages: [
      "Swish! Okay, you're still way better than me. 🏀",
      "Nothing but net—unlike my timing in that fight. 😅",
      "Bonus unlocked: One stress-free hangout + snacks on me! 🍕☕",
    ],
    extra: ["Okay, show-off. 🔥", "Fine, you win. Again. 🏆", "Somebody call the league. 📣"],
    stickers: [
      { e: "🏆", top: "2%", left: "2%", rot: -14, size: 46 },
      { e: "✌️", top: "92%", right: "3%", rot: 12, size: 44 },
    ],
  },

  /* Section 4 */
  letter: {
    heading: "The apology scoreboard",
    note: "Jokes aside",
    text: "Jokes aside, {name}—I'm really sorry. I value having you as a friend a lot, and I hate that I made things tense. No pressure to reply right away or magically forget everything. Take whatever space you need, and whenever you're ready, I'd really love to hit reset and be back on the same team. 🤝",
    scoreboard: { friendship: 100, ego: 0, footer: "Final · run it back?" },
    stickers: [
      { e: "🤝", top: "4%", right: "3%", rot: 10, size: 50 },
      { e: "✨", top: "88%", left: "4%", rot: -8, size: 40 },
    ],
  },

  /* Section 5 */
  verdict: {
    heading: "So, what's the call, Ref?",
    coolBtn: "We're cool 🤝",
    madBtn: "Still a tiny bit mad 😤",
    coolMsg: "Best news all week. Thanks for giving me another shot! 🧡",
    snackLabel: "Pick our peace-offering snacks (as many as you like)",
    noteLabel: "Leave a tiny note",
    notePlaceholder: "Anything you want to say, or an inside joke…",
    copied: "Copied. Paste it in our chat 🧡",
    copyFail: "Select the text above and copy it, then paste it in our chat.",
    /* WhatsApp hand-off. number = country code + number, digits only. */
    wa: {
      number: "917204731268",
      btn: "Send on WhatsApp 💬",
      copyLink: "Copy text instead",
      sentHint: "If WhatsApp didn't open, use “Copy text instead” and paste it in our chat.",
      intro: "Hey! It's {name} 🧡",
      verdict: "Verdict: We're cool 🤝",
      snacks: "Peace offering: {list}",
      noSnacks: "Just vibes for now",
      note: "My note: {note}",
    },
    madMsg: "Totally fair, take all the time you need. I'm still sorry—and I'll be right here when you're ready to talk. 💛",
    lessBtn: "Okay, slightly less mad now",
    lessMsg: "Slightly less mad still counts. I'll take it. 💛 No rush on the rest.",
    snacks: [
      { e: "☕", label: "Cold Coffee" },
      { e: "🍦", label: "Ice Cream" },
      { e: "🥟", label: "Momos" },
      { e: "🍟", label: "Fries" },
      { e: "🎮", label: "You owe me a movie/game" },
    ],
    stickers: [
      { e: "🏆", top: "6%", left: "5%", rot: -10, size: 48 },
      { e: "😅", top: "70%", right: "5%", rot: 12, size: 44 },
    ],
  },

  footer: "Made with love and questionable free-throw form.",
};
