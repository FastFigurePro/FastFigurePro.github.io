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

const brandShowcase = document.querySelector("#brand-showcase");
const brandPoster = document.querySelector("#brand-poster");
const brandVideo = document.querySelector("#brand-video");
const videoPrompt = document.querySelector("#video-prompt");
const soundToggle = document.querySelector("#video-sound-toggle");

if (brandShowcase && brandPoster && brandVideo && videoPrompt && soundToggle) {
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
    soundToggle.setAttribute("aria-pressed", "false");
    soundToggle.setAttribute("aria-label", "Turn sound on");

    brandVideo.play().catch(showPlaybackError);
  };

  const togglePlayback = () => {
    if (brandVideo.paused) {
      brandVideo.play().catch(showPlaybackError);
    } else {
      brandVideo.pause();
    }
  };

  brandVideo.addEventListener("click", togglePlayback);
  soundToggle.addEventListener("click", () => {
    brandVideo.muted = !brandVideo.muted;
    soundToggle.setAttribute("aria-pressed", String(!brandVideo.muted));
    soundToggle.setAttribute("aria-label", brandVideo.muted ? "Turn sound on" : "Turn sound off");
    soundToggle.title = brandVideo.muted ? "Turn sound on" : "Turn sound off";
  });

  brandVideo.addEventListener("ended", () => {
    brandShowcase.classList.remove("is-playing", "needs-user-gesture");
    brandShowcase.classList.add("replay-ready");
    brandPoster.disabled = false;
    brandPoster.setAttribute("aria-label", "Replay the FastFigure Pro video");
    videoPrompt.textContent = "CLICK TO REPLAY";
  });

  brandPoster.addEventListener("click", playBrandVideo);
  window.setTimeout(playBrandVideo, 3000);
}
