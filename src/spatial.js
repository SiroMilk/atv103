/*
 * AnimeVietsub TV - Pure Geometric 4-Way Spatial Navigation (ES5)
 * Kept pure (operates on plain {left, top, right, bottom, width, height} rects)
 * so navigation math can be unit-tested cleanly outside the TV browser.
 */

var AVS_SPATIAL = (function () {
  function rectCenter(r) {
    return {
      x: r.left + r.width / 2,
      y: r.top + r.height / 2
    };
  }

  // Returns index of best candidate rect in direction ('left'|'right'|'up'|'down'), or -1
  function findNextIndex(currentRect, candidateRects, direction) {
    if (!currentRect || !candidateRects || !candidateRects.length) return -1;

    var cur = rectCenter(currentRect);
    var bestIndex = -1;
    var bestScore = Infinity;

    for (var i = 0; i < candidateRects.length; i++) {
      var r = candidateRects[i];
      if (!r || r.width <= 0 || r.height <= 0) continue;

      var c = rectCenter(r);
      var dx = c.x - cur.x;
      var dy = c.y - cur.y;

      var primary = 0;
      var secondary = 0;
      var overlapsCrossAxis = false;

      if (direction === 'right') {
        if (dx <= 4) continue;
        primary = r.left >= currentRect.right - 8 ? (r.left - currentRect.right + 8) : dx;
        secondary = Math.abs(dy);
        overlapsCrossAxis = !(r.bottom <= currentRect.top + 4 || r.top >= currentRect.bottom - 4);
      } else if (direction === 'left') {
        if (dx >= -4) continue;
        primary = currentRect.left >= r.right - 8 ? (currentRect.left - r.right + 8) : -dx;
        secondary = Math.abs(dy);
        overlapsCrossAxis = !(r.bottom <= currentRect.top + 4 || r.top >= currentRect.bottom - 4);
      } else if (direction === 'down') {
        if (dy <= 4) continue;
        primary = r.top >= currentRect.bottom - 8 ? (r.top - currentRect.bottom + 8) : dy;
        secondary = Math.abs(dx);
        overlapsCrossAxis = !(r.right <= currentRect.left + 4 || r.left >= currentRect.right - 4);
      } else if (direction === 'up') {
        if (dy >= -4) continue;
        primary = currentRect.top >= r.bottom - 8 ? (currentRect.top - r.bottom + 8) : -dy;
        secondary = Math.abs(dx);
        overlapsCrossAxis = !(r.right <= currentRect.left + 4 || r.left >= currentRect.right - 4);
      } else {
        return -1;
      }

      if (primary < 0) primary = 0;

      // Strongly prefer candidates aligned in the same row (left/right) or same column (up/down)
      var crossPenalty = overlapsCrossAxis ? 1.2 : 3.2;
      var score = primary + secondary * crossPenalty;

      // Reject extreme diagonal jumps for horizontal movement when moving left/right
      if ((direction === 'left' || direction === 'right') && !overlapsCrossAxis && secondary > Math.max(currentRect.height, r.height) * 0.9) {
        score += 10000;
      }

      if (score < bestScore) {
        bestScore = score;
        bestIndex = i;
      }
    }

    return bestIndex;
  }

  return {
    findNextIndex: findNextIndex
  };
})();
