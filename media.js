// Keep playback and links usable while discouraging casual copying.
const mediaSelector = 'img,video,.protected-image-zone,.protected-video-zone,.brand';
for (const eventName of ['dragstart','contextmenu']) {
  document.addEventListener(eventName, event => {
    if (event.target.closest?.(mediaSelector)) event.preventDefault();
  }, true);
}
document.querySelectorAll('img,video,.brand').forEach(item => item.draggable = false);
document.querySelectorAll('video').forEach(video => {
  video.setAttribute('controlslist','nodownload noplaybackrate noremoteplayback');
  video.disablePictureInPicture = true;
  video.disableRemotePlayback = true;
});
