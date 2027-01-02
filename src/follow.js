// Plays the original film by the picture house's clock. It starts where everyone else is, and if it drifts
// it runs a touch faster or slower until it is back in step. Used by the picture house's page and by Switchbox.
// Safari breaks up the sound each time the speed changes, so the speed is changed seldom: once when the film is
// a quarter of a second out, and once when it is back. `free` is for a film that need not keep step that closely:
// it starts in the right place and plays at its own speed, and moves only if it is seconds out.
export function follower() {
  const v = document.createElement('video'); v.playsInline = v.muted = true; v.crossOrigin = 'anonymous'; v.preload = 'auto'; let src = '', tried = 0, moved = 0, asking = false, pace = 1;
  const load = (url) => { src = url; tried = performance.now(); moved = 0; pace = 1; v.src = url; };
  return {
    video: v,
    // Loads a film and leaves it waiting at its start
    ready(url) { if (url !== src) { v.pause(); load(url); } else if (v.error && performance.now() - tried > 3000) load(url); },
    // Called often, with where the film should be in seconds, and how loud from 0 to 1. True when there is a picture to show
    keep(url, at, loud, free = false) {
      const t = performance.now(); if (url !== src || (v.error && t - tried > 3000)) load(url); if (v.error) return false;
      if (loud && Math.abs(v.volume - loud) > 0.001) v.volume = loud; if (v.muted === !!loud) v.muted = !loud;
      if (v.paused && !v.ended && !asking) { asking = true; v.play().catch(() => { v.muted = true; }).finally(() => { setTimeout(() => (asking = false), 300); }); }
      if (v.readyState < 1) return false; const gap = at - v.currentTime;
      if (Math.abs(gap) > (free ? 3 : 0.6)) { if (!v.seeking && t - moved > (free ? 5000 : 1500) && at < v.duration - 0.1) { moved = t; v.currentTime = Math.max(0, at + 0.1); } }
      if (free || Math.abs(gap) < 0.05 || (pace - 1) * gap < 0) pace = 1; else if (pace === 1 && Math.abs(gap) > 0.25) pace = gap > 0 ? 1.05 : 0.95;
      if (v.playbackRate !== pace) v.playbackRate = pace;
      return v.readyState > 1 && !v.seeking;
    },
    stop() { if (!src) return; src = ''; v.pause(); v.removeAttribute('src'); v.load(); },
  };
}
