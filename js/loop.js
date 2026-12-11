const loops = new Set();
let held = false;

/**
 * Calls `step` every `seconds`, waiting `delaySeconds` longer before the
 * first one. Holds still while the tab is hidden or while holdLoops(true).
 */
export function startLoop(step, seconds, delaySeconds = 0) {
  const ms = seconds * 1000;
  let timer;

  function schedule(wait = ms) {
    clearTimeout(timer);
    if (!document.hidden && !held) timer = setTimeout(tick, wait);
  }

  function tick() {
    step();
    schedule();
  }

  loops.add({ schedule, stop: () => clearTimeout(timer), ms });
  document.addEventListener("visibilitychange", () => schedule());
  schedule(ms + delaySeconds * 1000);
}

/**
 * Stops every loop (true), or starts them again (false).
 * `resumeAfter` is the wait in seconds before the first step on resuming.
 */
export function holdLoops(on, resumeAfter) {
  if (on === held) return;
  held = on;
  for (const loop of loops) {
    if (on) loop.stop();
    else loop.schedule(resumeAfter === undefined ? loop.ms : resumeAfter * 1000);
  }
}
