(() => {
  const config = window.GIFT_CONFIG?.media?.music || {};
  const musicButton = document.getElementById("musicToggle");
  const vinylButton = document.getElementById("vinylToggle");
  const label = document.getElementById("musicLabel");
  const host = document.getElementById("youtubeAudio");
  // If this gift has no configured song, hide the controls instead of showing
  // a dead 'play' button. Playback is always user-initiated when music exists.
  const hasMusic = Boolean(config.audioSrc || config.youtubeVideoId);
  if (!hasMusic) {
    if (musicButton) musicButton.style.display = "none";
    if (vinylButton) vinylButton.style.display = "none";
    return;
  }
  let audio = null;
  let player = null;
  let playerReady = false;
  let playRequested = false;
  let isPlaying = false;

  if (!musicButton || !vinylButton || !host) return;

  function updateUI(playing) {
    isPlaying = playing;
    musicButton.classList.toggle("playing", playing);
    vinylButton.classList.toggle("playing", playing);
    musicButton.querySelector(".vinyl-mini").textContent = playing ? "♫" : "♪";
    label.textContent = playing ? "Pause our song" : "Our song · play";
    musicButton.setAttribute("aria-pressed", String(playing));
    vinylButton.setAttribute("aria-pressed", String(playing));
    const accessibleLabel = playing ? "Pause our song" : "Play our song";
    const localizedLabel = window.GiftI18n?.translate(accessibleLabel) || accessibleLabel;
    musicButton.setAttribute("data-en-aria-label", accessibleLabel);
    vinylButton.setAttribute("data-en-aria-label", accessibleLabel);
    musicButton.setAttribute("aria-label", localizedLabel);
    vinylButton.setAttribute("aria-label", localizedLabel);
  }

  function play() {
    if (audio) {
      const result = audio.play();
      if (result && typeof result.then === "function") {
        result.then(() => updateUI(true)).catch(() => updateUI(false));
      }
      return;
    }
    if (playerReady && player) player.playVideo();
    else if (config.youtubeVideoId) playRequested = true;
  }

  function pause() {
    if (audio) {
      audio.pause();
      updateUI(false);
      return;
    }
    if (playerReady && player) player.pauseVideo();
  }

  function toggle() {
    if (isPlaying) pause();
    else play();
  }

  // Music is intentionally user-initiated. Never start playback from page load
  // or from unrelated page interactions; only the visible music controls call toggle().

  musicButton.addEventListener("click", toggle);
  vinylButton.addEventListener("click", toggle);

  if (config.audioSrc) {
    audio = new Audio(config.audioSrc);
    audio.loop = true;
    audio.preload = "auto";
    audio.addEventListener("play", () => updateUI(true));
    audio.addEventListener("pause", () => updateUI(false));
    audio.addEventListener("ended", () => updateUI(false));
    audio.addEventListener("error", () => {
      updateUI(false);
      console.warn("Background audio could not be loaded:", config.audioSrc);
    });
    // Do not autoplay. Playback starts only when the visitor presses a music control.
    updateUI(false);
    return;
  }

  if (!config.youtubeVideoId) {
    updateUI(false);
    return;
  }

  const apiScript = document.createElement("script");
  apiScript.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(apiScript);

  window.onYouTubeIframeAPIReady = () => {
    player = new YT.Player(host, {
      width: "200",
      height: "200",
      videoId: config.youtubeVideoId,
      playerVars: {
        autoplay: 0, controls: 0, loop: 1,
        playlist: config.youtubeVideoId, playsinline: 1, rel: 0,
      },
      events: {
        onReady: event => {
          playerReady = true;
          const iframe = event.target.getIframe();
          iframe?.setAttribute(
            "title",
            window.GiftI18n?.translate("YouTube video player") || "YouTube video player"
          );
          // Honor a press made while the YouTube player was still loading, but never autoplay.
          if (playRequested) {
            playRequested = false;
            event.target.playVideo();
          }
        },
        onStateChange: event => {
          if (event.data === YT.PlayerState.PLAYING) updateUI(true);
          else if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) updateUI(false);
        },
        onError: () => updateUI(false),
      },
    });
  };
  updateUI(false);
})();
