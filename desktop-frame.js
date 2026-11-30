const desktopViewport = matchMedia('(min-width: 1001px)');
const desktopWidth = 1440;
const desktopHeight = 1024;
const listing = document.querySelector('.example-listing');

function fitDesktopFrame() {
  const width = document.documentElement.clientWidth;
  const widthScale = width / desktopWidth;

  if (desktopViewport.matches) {
    const heightScale = document.documentElement.clientHeight / desktopHeight;
    document.body.style.setProperty('--desktop-scale', Math.min(widthScale, heightScale));
  }

  // The listing keeps its original fixed composition at narrow widths.
  if (listing) {
    listing.style.zoom = desktopViewport.matches ? '' : widthScale;
  }
}

window.addEventListener('resize', fitDesktopFrame);
fitDesktopFrame();
