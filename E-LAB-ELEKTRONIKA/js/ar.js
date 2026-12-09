/* AR Media Hiro: mount hanya ketika halaman AR sedang dibuka. */
(() => {
  const page = document.getElementById("ar");
  const mount = document.getElementById("arMediaMount");
  if (!page || !mount) return;

  function syncAR() {
    if (page.hidden) {
      // Menghapus iframe menghentikan dokumen AR, animasi, audio, dan akses kamera.
      mount.replaceChildren();
      return;
    }
    if (mount.firstElementChild) return;
    const frame = document.createElement("iframe");
    frame.className = "embedded-app-frame simulation-frame ar-media-frame";
    frame.title = "AR Media Hiro - Skema Elektronika Dasar 3D";
    frame.setAttribute("allow", "camera; autoplay; fullscreen");
    frame.setAttribute("allowfullscreen", "");
    frame.src = mount.dataset.src;
    mount.appendChild(frame);
  }

  new MutationObserver(syncAR).observe(page, { attributes: true, attributeFilter: ["hidden"] });
  syncAR();
})();
