let initialized = false;

export function initLightbox(selector = ".gallery-item img") {
  if (initialized) return;
  initialized = true;

  let lightbox: HTMLDivElement | null = null;
  let lightboxImage: HTMLImageElement;
  let images: HTMLImageElement[] = [];
  let currentIndex = 0;
  let zoomLevel = 1;

  const updateZoom = () => {
    lightboxImage.style.transform = `scale(${zoomLevel})`;
    lightboxImage.classList.toggle("zoomed", zoomLevel > 1);
  };

  const resetZoom = () => {
    zoomLevel = 1;
    updateZoom();
  };

  const showImage = (index: number) => {
    currentIndex = (index + images.length) % images.length;
    lightboxImage.src = images[currentIndex].src;
    lightboxImage.alt = images[currentIndex].alt;
    resetZoom();
  };

  const closeLightbox = () => {
    lightbox?.classList.remove("active");
    resetZoom();
  };

  // Builds the overlay if it doesn't exist or was removed by a page swap
  const ensureLightbox = () => {
    if (lightbox && lightbox.isConnected) return;

    lightbox = document.createElement("div");
    lightbox.className = "gl-lightbox";
    lightbox.innerHTML = `
      <button class="gl-close" aria-label="Close">&times;</button>
      <button class="gl-prev" aria-label="Previous image">&#10094;</button>
      <img src="" alt="">
      <button class="gl-next" aria-label="Next image">&#10095;</button>
    `;
    document.body.appendChild(lightbox);

    lightboxImage = lightbox.querySelector("img") as HTMLImageElement;

    lightbox.querySelector(".gl-close")!
      .addEventListener("click", closeLightbox);
    lightbox.querySelector(".gl-prev")!
      .addEventListener("click", () => showImage(currentIndex - 1));
    lightbox.querySelector(".gl-next")!
      .addEventListener("click", () => showImage(currentIndex + 1));

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    lightboxImage.addEventListener("click", (event) => {
      event.stopPropagation();
      zoomLevel = zoomLevel === 1 ? 2 : 1;
      updateZoom();
    });

    lightboxImage.addEventListener(
      "wheel",
      (event) => {
        event.preventDefault();
        zoomLevel += event.deltaY < 0 ? 0.2 : -0.2;
        zoomLevel = Math.max(1, Math.min(4, zoomLevel));
        updateZoom();
      },
      { passive: false }
    );
  };

  // One click listener for every gallery image, on every page
  document.addEventListener("click", (event) => {
    const target = event.target as Element | null;
    const clicked = target?.closest(selector) as HTMLImageElement | null;
    if (!clicked) return;

    images = Array.from(document.querySelectorAll<HTMLImageElement>(selector));
    const index = images.indexOf(clicked);
    if (index === -1) return;

    ensureLightbox();
    showImage(index);
    lightbox!.classList.add("active");
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox?.classList.contains("active")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") showImage(currentIndex + 1);
    if (event.key === "ArrowLeft") showImage(currentIndex - 1);
  });
}