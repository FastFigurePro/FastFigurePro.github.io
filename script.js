const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("click", (event) => {
  if (!navLinks?.classList.contains("open")) return;
  if (navLinks.contains(event.target) || menuButton?.contains(event.target)) return;

  navLinks.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
});

const brandShowcase = document.querySelector("#brand-showcase");
const brandPoster = document.querySelector("#brand-poster");
const brandVideo = document.querySelector("#brand-video");
const fullscreenTrigger = document.querySelector("#video-fullscreen-trigger");
const videoPrompt = document.querySelector("#video-prompt");
const soundToggle = document.querySelector("#video-sound-toggle");

if (brandShowcase && brandPoster && brandVideo && fullscreenTrigger && videoPrompt && soundToggle) {
  const showPlaybackError = (error) => {
    brandShowcase.classList.remove("is-playing");
    brandShowcase.classList.add("needs-user-gesture");
    brandPoster.disabled = false;
    brandPoster.setAttribute("aria-label", "Play the FastFigure Pro video");
    videoPrompt.textContent = "TAP TO PLAY";
    console.error("Unable to play the FastFigure Pro demo video.", error);
  };

  const playBrandVideo = () => {
    brandPoster.disabled = true;
    brandPoster.setAttribute("aria-label", "FastFigure Pro video playing");
    brandShowcase.classList.remove("needs-user-gesture", "replay-ready");
    brandShowcase.classList.add("is-playing");
    brandVideo.muted = true;
    brandVideo.controls = false;
    soundToggle.setAttribute("aria-pressed", "false");
    soundToggle.setAttribute("aria-label", "Turn sound on");

    brandVideo.play().catch(showPlaybackError);
  };

  const restoreInlineVideoControls = () => {
    brandVideo.controls = false;
  };

  const enterVideoFullscreen = () => {
    if (
      document.fullscreenElement === brandShowcase ||
      document.fullscreenElement === brandVideo ||
      brandVideo.webkitDisplayingFullscreen
    ) return;

    brandVideo.controls = true;

    const fullscreenTarget = typeof brandShowcase.requestFullscreen === "function" ? brandShowcase : brandVideo;
    if (typeof fullscreenTarget.requestFullscreen === "function") {
      fullscreenTarget.requestFullscreen().catch((error) => {
        restoreInlineVideoControls();
        console.error("Unable to open the FastFigure Pro demo in fullscreen.", error);
      });
      return;
    }

    if (typeof brandVideo.webkitEnterFullscreen === "function") {
      try {
        brandVideo.webkitEnterFullscreen();
      } catch (error) {
        restoreInlineVideoControls();
        console.error("Unable to open the FastFigure Pro demo in fullscreen.", error);
      }
      return;
    }

    console.error("Fullscreen playback is not supported in this browser.");
    restoreInlineVideoControls();
  };

  const exitVideoFullscreen = () => {
    if (document.fullscreenElement === brandShowcase || document.fullscreenElement === brandVideo) {
      document.exitFullscreen().catch((error) => {
        console.error("Unable to exit fullscreen after the FastFigure Pro demo ended.", error);
      });
      return;
    }

    if (brandVideo.webkitDisplayingFullscreen && typeof brandVideo.webkitExitFullscreen === "function") {
      brandVideo.webkitExitFullscreen();
    }
  };

  fullscreenTrigger.addEventListener("click", enterVideoFullscreen);
  document.addEventListener("fullscreenchange", () => {
    if (document.fullscreenElement !== brandShowcase && document.fullscreenElement !== brandVideo) {
      restoreInlineVideoControls();
    }
  });
  brandVideo.addEventListener("webkitendfullscreen", restoreInlineVideoControls);
  soundToggle.addEventListener("click", () => {
    brandVideo.muted = !brandVideo.muted;
    soundToggle.setAttribute("aria-pressed", String(!brandVideo.muted));
    soundToggle.setAttribute("aria-label", brandVideo.muted ? "Turn sound on" : "Turn sound off");
    soundToggle.title = brandVideo.muted ? "Turn sound on" : "Turn sound off";
  });

  brandVideo.addEventListener("ended", () => {
    exitVideoFullscreen();
    brandShowcase.classList.remove("is-playing", "needs-user-gesture");
    brandShowcase.classList.add("replay-ready");
    brandPoster.disabled = false;
    brandPoster.setAttribute("aria-label", "Replay the FastFigure Pro video");
    videoPrompt.textContent = "CLICK TO REPLAY";
  });

  brandPoster.addEventListener("click", playBrandVideo);
  window.setTimeout(playBrandVideo, 3000);
}
