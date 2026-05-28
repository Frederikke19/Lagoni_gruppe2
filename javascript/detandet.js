// YouTube IFrame API — player reference lives outside the IIFE so the
// global callback can reach it, and so can the scroll handler.
var ekjolePlayer = null;
var ekjoleVideoStarted = false;

window.onYouTubeIframeAPIReady = function () {
  ekjolePlayer = new YT.Player("ekjole-video", {
    events: {
      onReady: function (e) {
        e.target.mute(); // ensure muted even if URL param is ignored
      },
    },
  });
};

(function () {
  const erav = document.querySelector(".erav");
  const ekjole = document.querySelector(".ekjole");
  const header = document.querySelector("header");
  const etekst = document.querySelector(".etekst");
  const footer = document.querySelector(".site-footer");

  if (!erav || !ekjole || !header || !etekst || !footer) return;

  const MAX_OPACITY = 0.5;
  const FADE_PX = 80;

  function clamp(v) {
    return Math.min(Math.max(v, 0), 1);
  }

  function update() {
    const kTop = etekst.getBoundingClientRect().top;
    const fTop = footer.getBoundingClientRect().top;
    const vh = window.innerHeight;

    // erav: fade in as scrolling begins, fade out just before ekjole appears
    const eravIn = clamp(window.scrollY / FADE_PX);
    const eravOut = clamp((vh * 0.5 + 100 + FADE_PX - kTop) / FADE_PX);
    erav.style.opacity = Math.min(eravIn, 1 - eravOut) * MAX_OPACITY;

    // ekjole: fade in when etekst passes viewport centre, fade out near footer
    const ekjoleIn = clamp((vh * 0.5 - kTop) / FADE_PX);
    const ekjoleOut = clamp((vh * 0.5 - fTop) / FADE_PX);
    const ekjoleOpacity = Math.min(ekjoleIn, 1 - ekjoleOut) * MAX_OPACITY;
    ekjole.style.opacity = ekjoleOpacity;

    // Start the video the first time ekjole becomes visible
    if (
      !ekjoleVideoStarted &&
      ekjoleOpacity > 0 &&
      ekjolePlayer &&
      typeof ekjolePlayer.playVideo === "function"
    ) {
      ekjolePlayer.playVideo();
      ekjoleVideoStarted = true;
    }
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();
})();
