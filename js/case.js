// Vaka sayfası: önce/sonra kaydırıcısı ve aynı anda tek videonun oynaması.
(function () {
  document.querySelectorAll(".compare-range").forEach((range) => {
    const compare = range.previousElementSibling;
    range.addEventListener("input", () => compare.style.setProperty("--x", range.value + "%"));
  });

  const videos = document.querySelectorAll("video");
  videos.forEach((video) => {
    video.addEventListener("play", () => videos.forEach((other) => { if (other !== video) other.pause(); }));
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
