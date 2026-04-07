(() => {
  function getVideo() {
    return document.querySelector('video');
  }

  function pauseVideo() {
    const video = getVideo();
    if (!video) return;

    if (!video.paused && !video.ended) {
      console.log("Pausing video");
      video.pause();
    }
  }

  function playVideo() {
    const video = getVideo();
    if (!video) return;

    if (video.paused && !video.ended) {
      console.log("Playing video");
      video.muted = true; // bypass autoplay restriction
      video.play().catch(() => {});
    }
  }

  function handleVisibility() {
    if (document.visibilityState === "hidden") {
      pauseVideo();
    } else {
      playVideo();
    }
  }

  // detect YouTube page changes
  let lastUrl = location.href;
  setInterval(() => {
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      console.log("Page changed");
      handleVisibility();
    }
  }, 1000);

  document.addEventListener('visibilitychange', handleVisibility);

  // initial run
  handleVisibility();
})();