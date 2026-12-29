(() => {
  const poster = document.querySelector(".poster");
  const pauseButton = document.getElementById("pause");
  const rotateButton = document.getElementById("rotate");
  const rotationLabel = document.getElementById("rotation");
  const bloomLabel = document.getElementById("bloom-percent");
  const layers = [document.getElementById("bouquet-a"), document.getElementById("bouquet-b")];
  const turnFrames = [];

  for (let i = 0; i < 200; i++) {
    const image = new Image();
    image.src = `./assets/turn/${String(i).padStart(3, "0")}.jpg`;
    turnFrames.push(image);
  }

  let paused = false;
  let turnFrame = 0;
  let activeLayer = 0;
  let lastFrameTime = 0;
  let fastRotation = false;

  function animate(time) {
    const interval = fastRotation ? 60 : 120;
    if (!paused && turnFrames.every((image) => image.complete && image.naturalWidth > 0) && time - lastFrameTime > interval) {
      turnFrame = (turnFrame + 1) % turnFrames.length;

      const nextLayer = 1 - activeLayer;
      layers[nextLayer].src = turnFrames[turnFrame].src;
      layers[nextLayer].classList.add("is-active");
      layers[activeLayer].classList.remove("is-active");
      activeLayer = nextLayer;

      const degrees = (81.933 + turnFrame * 360 / turnFrames.length) % 360;
      const openness = .06 + .94 * (1 - Math.cos(8 * Math.PI * turnFrame / turnFrames.length)) / 2;
      rotationLabel.textContent = `${degrees.toFixed(2).padStart(6, "0")}°`;
      bloomLabel.textContent = `${Math.round(openness * 98)}%`;
      lastFrameTime = time;
    }

    requestAnimationFrame(animate);
  }

  pauseButton.addEventListener("click", () => {
    paused = !paused;
    pauseButton.classList.toggle("paused", paused);
    poster.classList.toggle("is-paused", paused);
  });

  rotateButton.addEventListener("click", () => {
    fastRotation = !fastRotation;
  });

  requestAnimationFrame(animate);
})();
