/**
 * snake-engine.js
 * ============================================================================
 * High-performance HTML5 Canvas2D Interactive Background Engine
 *
 * Core Engineering Architecture:
 *  1. Precision Blueprint Grid + Dynamic Luminance Blending:
 *     - Renders a subtle ambient grid across pure deep black (#020204).
 *     - Projects a seamless, bead-free warm-blue bioluminescent aura (~5 grid units)
 *       around the snake spine via a half-resolution offscreen lighting buffer.
 *     - Ignites the blueprint grid lines inside the aura using 'overlay' compositing
 *       (mathematically zero contribution on pure black, vivid cyan inside the aura).
 *
 *  2. Pitch-Black "Shadow" Snake with Fluid Kinematics:
 *     - Continuous distance-constrained inverse-kinematics spine (no grid snapping).
 *     - Organic lateral slither oscillation damped near targets and sharp turns.
 *     - Tapered anatomical silhouette rendered as a smooth normal-extruded ribbon
 *       in pure #000000, revealing the snake purely through negative space.
 *
 *  3. Autonomous 10-Second Paced AI (A* Pathfinding + Closed-Loop Velocity Control):
 *     - Binary-heap A* search over the technical grid with soft self-body avoidance.
 *     - Scenic detour injection + real-time speed modulation calibrate arrival at
 *       each radiant yellow energy node to ~10.0 seconds per cycle.
 *
 *  4. Seamless Manual Override:
 *     - Smooth directional vector steering via WASD / Arrow Keys with responsive
 *       turn interpolation and graceful boundary gliding.
 * ============================================================================
 */

const TWO_PI = Math.PI * 2;

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function normalizeAngle(angle) {
  while (angle > Math.PI) angle -= TWO_PI;
  while (angle < -Math.PI) angle += TWO_PI;
  return angle;
}

function angleDiff(from, to) {
  return normalizeAngle(to - from);
}

/**
 * Lightweight Binary Min-Heap for O(log N) A* priority queue operations
 * with minimal garbage collection overhead.
 */
class MinHeap {
  constructor() {
    this.items = [];
  }

  get size() {
    return this.items.length;
  }

  push(nodeIndex, priority) {
    this.items.push({ index: nodeIndex, priority });
    this._bubbleUp(this.items.length - 1);
  }

  pop() {
    const top = this.items[0];
    const last = this.items.pop();
    if (this.items.length > 0) {
      this.items[0] = last;
      this._sinkDown(0);
    }
    return top;
  }

  _bubbleUp(idx) {
    while (idx > 0) {
      const parent = (idx - 1) >> 1;
      if (this.items[idx].priority >= this.items[parent].priority) break;
      [this.items[idx], this.items[parent]] = [this.items[parent], this.items[idx]];
      idx = parent;
    }
  }

  _sinkDown(idx) {
    const len = this.items.length;
    while (true) {
      const left = (idx << 1) + 1;
      const right = left + 1;
      let smallest = idx;

      if (left < len && this.items[left].priority < this.items[smallest].priority) {
        smallest = left;
      }
      if (right < len && this.items[right].priority < this.items[smallest].priority) {
        smallest = right;
      }
      if (smallest === idx) break;
      [this.items[idx], this.items[smallest]] = [this.items[smallest], this.items[idx]];
      idx = smallest;
    }
  }
}

export class SnakeBackgroundEngine {
  /**
   * @param {HTMLCanvasElement} canvas
   * @param {Object} options
   */
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });

    // Offscreen half-res lighting buffer for ultra-smooth, zero-banding 5-unit aura
    this.lightCanvas = document.createElement('canvas');
    this.lightCtx = this.lightCanvas.getContext('2d');
    this.lightScale = 0.5;
    

    // Configurable visual & physics constants
    this.config = {
      gridSize: options.gridSize ?? 36,         // 1 technical grid unit in CSS px
      auraUnits: options.auraUnits ?? 5,        // Warm-blue aura radius in grid units
      segmentSpacing: 7,                        // Arc-length spacing between spine joints
      initialSegments: 28,                      // Starting spine node count
      growthPerNode: 5,                         // Spine joints added per consumed yellow orb
      maxSegments: 140,                         // Cap length to preserve clean visual readability
      aiCycleDuration: 10.0,                    // Target seconds between orb consumptions in AI mode
      playerSpeed: 245,                         // Player cruising speed (px/s)
      playerTurnRate: 7.2,                      // Player smooth steering responsiveness (rad/s)
      aiTurnRate: 5.4,                          // Organic AI steering responsiveness (rad/s)
      bgColor: '#020204',
      onStateChange: options.onStateChange || null,
      onTelemetry: options.onTelemetry || null
    };

    // Viewport & Grid Metrics
    this.dpr = 1;
    this.width = 0;
    this.height = 0;
    this.cols = 0;
    this.rows = 0;

    // Engine Lifecycle State
    this.mode = 'ai'; // 'ai' | 'player'
    this.rafId = null;
    this.lastTimestamp = 0;
    this.elapsedTime = 0;
    this.telemetryAccum = 0;

    // Snake Kinematic State
    this.segments = [];
    this.targetSegmentCount = this.config.initialSegments;
    this.growthProgress = 0;
    this.heading = 0;
    this.speed = 165;
    this.slitherPhase = 0;
    this.consumePulse = 0; // 0..1 bioluminescent surge decaying after eating an orb

    // Target Energy Node ("Apple")
    this.node = { x: 0, y: 0, radius: 7, pulsePhase: 0, spawnAnim: 0 };
    this.nodesConsumed = 0;

    // AI 10-Second Pacing & Pathfinding State
    this.aiCycleElapsed = 0;
    this.waypoints = [];
    this.detourPoint = null;
    this.replanTimer = 0;

    // Manual Input Vector State
    this.activeKeys = new Set();

    // Visual FX Pools
    this.particles = [];
    this.shockwaves = [];

    // Bind methods
    this._loop = this._loop.bind(this);
    this._handleResize = this._handleResize.bind(this);

    // Initialize viewport, snake, and first target
    this._resize();
    this._initSnake();
    this._spawnNode(true);
    this._planAIPath();

    window.addEventListener('resize', this._handleResize, { passive: true });
  }

  /* =========================================================================
     PUBLIC API (Cleanly decoupled from DOM/UI layer)
     ========================================================================= */

  start() {
    if (this.rafId !== null) return;
    this.lastTimestamp = performance.now();
    this.rafId = requestAnimationFrame(this._loop);
    this._emitStateChange();
  }

  destroy() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    window.removeEventListener('resize', this._handleResize);
  }

  setMode(newMode) {
    if (newMode !== 'ai' && newMode !== 'player') return;
    if (this.mode === newMode) return;

    this.mode = newMode;
    this.activeKeys.clear();

    if (this.mode === 'ai') {
      // Recalibrate AI timer cleanly from the snake's current position
      this.aiCycleElapsed = 0;
      this.detourPoint = null;
      this._planAIPath();
    }

    this._emitStateChange();
    this._emitTelemetry();
  }

  toggleMode() {
    this.setMode(this.mode === 'ai' ? 'player' : 'ai');
  }

  setKeyState(key, isPressed) {
    const normalized = key.toLowerCase();
    if (isPressed) {
      this.activeKeys.add(normalized);
    } else {
      this.activeKeys.delete(normalized);
    }
  }

  getState() {
    return {
      mode: this.mode,
      nodesConsumed: this.nodesConsumed,
      timeRemaining: Math.max(0, this.config.aiCycleDuration - this.aiCycleElapsed)
    };
  }

  /* =========================================================================
     INITIALIZATION & RESPONSIVE RESIZE
     ========================================================================= */

  _handleResize() {
    clearTimeout(this._resizeTimeout);
    this._resizeTimeout = setTimeout(() => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;

      // Ignore iOS Safari address bar expand/collapse height jitters
      if (nextWidth === this.width && Math.abs(nextHeight - this.height) < 120) {
        return;
      }

      this._resize();
      const margin = this.config.gridSize * 2;
      this.node.x = clamp(this.node.x, margin, Math.max(margin, this.width - margin));
      this.node.y = clamp(this.node.y, margin, Math.max(margin, this.height - margin));

      if (this.mode === 'ai') {
        this.detourPoint = null;
        this._planAIPath();
      }
    }, 100);
  }

  _resize() {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    // Resize half-res offscreen lighting buffer
    this.lightCanvas.width = Math.max(1, Math.ceil(this.width * this.lightScale));
    this.lightCanvas.height = Math.max(1, Math.ceil(this.height * this.lightScale));
    this.lightCtx.setTransform(this.lightScale, 0, 0, this.lightScale, 0, 0);

    this.cols = Math.max(6, Math.floor(this.width / this.config.gridSize));
    this.rows = Math.max(6, Math.floor(this.height / this.config.gridSize));
  }

  _initSnake() {
    const startX = this.width * 0.28;
    const startY = this.height * 0.52;
    this.heading = -0.25;
    this.segments = [];

    for (let i = 0; i < this.config.initialSegments; i++) {
      this.segments.push({
        x: startX - Math.cos(this.heading) * i * this.config.segmentSpacing,
        y: startY - Math.sin(this.heading) * i * this.config.segmentSpacing
      });
    }
  }

  /* =========================================================================
     ENERGY NODE SPAWNING & ABSORPTION FX
     ========================================================================= */

  _spawnNode(isInitial = false) {
    const g = this.config.gridSize;
    const marginX = Math.min(g * 2.5, this.width * 0.14);
    const marginY = Math.min(g * 2.5, this.height * 0.14);
    const head = this.segments[0] || { x: this.width * 0.5, y: this.height * 0.5 };

    // Target a scenic distance across the viewport so the 10s AI path glides gracefully
    const diag = Math.hypot(this.width, this.height);
    const minDist = isInitial ? diag * 0.35 : diag * 0.32;
    const maxDist = diag * 0.78;

    let bestCandidate = { x: this.width * 0.72, y: this.height * 0.45 };
    let bestScore = -Infinity;

    for (let attempt = 0; attempt < 36; attempt++) {
      // Snap spawn lightly to technical grid intersections for architectural crispness
      const col = Math.floor(lerp(2, Math.max(3, this.cols - 2), Math.random()));
      const row = Math.floor(lerp(2, Math.max(3, this.rows - 2), Math.random()));
      const cx = clamp(col * g + g * 0.5, marginX, this.width - marginX);
      const cy = clamp(row * g + g * 0.5, marginY, this.height - marginY);

      // Avoid bottom-right HUD pill area
      if (cx > this.width - 390 && cy > this.height - 95) continue;

      const distToHead = Math.hypot(cx - head.x, cy - head.y);

      // Penalize spawning directly on top of the snake's own body
      let minBodyDist = Infinity;
      for (let i = 0; i < this.segments.length; i += 3) {
        const d = Math.hypot(cx - this.segments[i].x, cy - this.segments[i].y);
        if (d < minBodyDist) minBodyDist = d;
      }

      if (minBodyDist < g * 2.5) continue;

      // Prefer ideal distance band for smooth 10-second ambient pacing
      const idealDist = (minDist + maxDist) * 0.5;
      const score = -Math.abs(distToHead - idealDist) + Math.min(minBodyDist, g * 6);

      if (score > bestScore) {
        bestScore = score;
        bestCandidate = { x: cx, y: cy };
      }
    }

    this.node.x = bestCandidate.x;
    this.node.y = bestCandidate.y;
    this.node.spawnAnim = 0;
    this.aiCycleElapsed = 0;
    this.detourPoint = null;
  }

  _onConsumeNode() {
    this.nodesConsumed += 1;
    this.consumePulse = 1.0;

    // Smoothly queue spine elongation
    this.targetSegmentCount = Math.min(
      this.config.maxSegments,
      this.targetSegmentCount + this.config.growthPerNode
    );

    // Trigger solar-yellow absorption shockwave + particle burst
    this.shockwaves.push({
      x: this.node.x,
      y: this.node.y,
      radius: 8,
      maxRadius: this.config.gridSize * 3.4,
      alpha: 0.95
    });

    const particleCount = 24;
    for (let i = 0; i < particleCount; i++) {
      const angle = (TWO_PI * i) / particleCount + (Math.random() - 0.5) * 0.45;
      const speed = 55 + Math.random() * 165;
      this.particles.push({
        x: this.node.x,
        y: this.node.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 1.4 + Math.random() * 2.4,
        life: 1.0,
        decay: 1.1 + Math.random() * 0.9,
        color: Math.random() > 0.35 ? '#facc15' : '#fef08a'
      });
    }

    // Spawn next energy node & plan next 10-second AI route
    this._spawnNode(false);
    if (this.mode === 'ai') {
      this._planAIPath();
    }

    this._emitTelemetry();
  }

  /* =========================================================================
     A* GRID PATHFINDING & 10-SECOND SCENIC PACING CONTROLLER
     ========================================================================= */

  _worldToCell(x, y) {
    return {
      col: clamp(Math.floor(x / this.config.gridSize), 1, Math.max(1, this.cols - 2)),
      row: clamp(Math.floor(y / this.config.gridSize), 1, Math.max(1, this.rows - 2))
    };
  }

  _cellToWorld(col, row) {
    return {
      x: col * this.config.gridSize + this.config.gridSize * 0.5,
      y: row * this.config.gridSize + this.config.gridSize * 0.5
    };
  }

/**
   * Returns live viewport coordinates (CSS px) for the snake head and solar star
   * so external guides can track them accurately without touching engine physics.
   */
  getVisualTargets() {
    const head = this.segments[0] || { x: this.width * 0.5, y: this.height * 0.5 };
    return {
      snake: {
        x: head.x,
        y: head.y,
        heading: this.heading
      },
      star: {
        x: this.node.x,
        y: this.node.y,
        radius: this.config.gridSize * 0.45
      },
      mode: this.mode
    };
  }



  /**
   * Computes an 8-directional A* path with soft body-avoidance penalties
   * so the snake weaves organically around its own silhouette.
   */
  _computeAStarPath(startWorld, goalWorld) {
    const cols = this.cols;
    const rows = this.rows;
    const total = cols * rows;

    const start = this._worldToCell(startWorld.x, startWorld.y);
    const goal = this._worldToCell(goalWorld.x, goalWorld.y);

    const startIdx = start.row * cols + start.col;
    const goalIdx = goal.row * cols + goal.col;

    if (startIdx === goalIdx) {
      return [{ x: goalWorld.x, y: goalWorld.y }];
    }

    // Build soft obstacle cost field from the snake's trailing segments
    const bodyPenalty = new Float32Array(total);
    for (let i = 7; i < this.segments.length; i += 2) {
      const c = this._worldToCell(this.segments[i].x, this.segments[i].y);
      const idx = c.row * cols + c.col;
      bodyPenalty[idx] = 5.5;
    }

    const gScore = new Float32Array(total).fill(Infinity);
    const cameFrom = new Int32Array(total).fill(-1);
    const closed = new Uint8Array(total);
    const open = new MinHeap();

    gScore[startIdx] = 0;
    open.push(startIdx, Math.hypot(goal.col - start.col, goal.row - start.row));

    // 8-neighbor offsets (cardinal + diagonal)
    const dirs = [
      [1, 0, 1.0],
      [-1, 0, 1.0],
      [0, 1, 1.0],
      [0, -1, 1.0],
      [1, 1, 1.4142],
      [-1, 1, 1.4142],
      [1, -1, 1.4142],
      [-1, -1, 1.4142]
    ];

    let iterations = 0;
    const maxIterations = total * 2;

    while (open.size > 0 && iterations < maxIterations) {
      iterations++;
      const current = open.pop().index;

      if (current === goalIdx) break;
      if (closed[current]) continue;
      closed[current] = 1;

      const cx = current % cols;
      const cy = Math.floor(current / cols);

      for (let d = 0; d < dirs.length; d++) {
        const nx = cx + dirs[d][0];
        const ny = cy + dirs[d][1];

        // Keep 1-cell architectural padding inside viewport edges
        if (nx < 1 || nx >= cols - 1 || ny < 1 || ny >= rows - 1) continue;

        const nIdx = ny * cols + nx;
        if (closed[nIdx]) continue;

        const tentativeG = gScore[current] + dirs[d][2] + bodyPenalty[nIdx];
        if (tentativeG < gScore[nIdx]) {
          cameFrom[nIdx] = current;
          gScore[nIdx] = tentativeG;
          const h = Math.hypot(goal.col - nx, goal.row - ny);
          open.push(nIdx, tentativeG + h);
        }
      }
    }

    // Reconstruct path & thin waypoints for smooth pure-pursuit steering
    const rawPath = [];
    let curr = goalIdx;
    if (cameFrom[curr] === -1) {
      return [{ x: goalWorld.x, y: goalWorld.y }];
    }

    while (curr !== -1 && curr !== startIdx) {
      const cx = curr % cols;
      const cy = Math.floor(curr / cols);
      rawPath.push(this._cellToWorld(cx, cy));
      curr = cameFrom[curr];
    }

    rawPath.reverse();
    // Ensure final waypoint is the exact sub-pixel energy node center
    if (rawPath.length > 0) {
      rawPath[rawPath.length - 1] = { x: goalWorld.x, y: goalWorld.y };
    } else {
      rawPath.push({ x: goalWorld.x, y: goalWorld.y });
    }

    return rawPath;
  }

  _computePathLength(head, waypoints) {
    let total = 0;
    let prev = head;
    for (let i = 0; i < waypoints.length; i++) {
      total += Math.hypot(waypoints[i].x - prev.x, waypoints[i].y - prev.y);
      prev = waypoints[i];
    }
    return total;
  }

  /**
   * Plans the active AI path, injecting a scenic detour waypoint if the direct
   * route is too short to gracefully fill the 10-second ambient timer window.
   */
  _planAIPath() {
    const head = this.segments[0];
    const timeRemaining = Math.max(0.2, this.config.aiCycleDuration - this.aiCycleElapsed);
    const directPath = this._computeAStarPath(head, this.node);
    const directLen = this._computePathLength(head, directPath);

    // Desired ambient cruise band (~150 px/s)
    const idealTravelDist = timeRemaining * 155;

    // If we have ample time and direct distance is much shorter than ideal, inject a scenic detour
    if (!this.detourPoint && timeRemaining > 4.2 && directLen < idealTravelDist * 0.68) {
      const midX = (head.x + this.node.x) * 0.5;
      const midY = (head.y + this.node.y) * 0.5;
      const dx = this.node.x - head.x;
      const dy = this.node.y - head.y;
      const len = Math.max(1, Math.hypot(dx, dy));

      // Offset perpendicular to direct line to form an elegant sweeping arc
      const side = Math.random() > 0.5 ? 1 : -1;
      const offset = clamp((idealTravelDist - directLen) * 0.42, 120, Math.min(this.width, this.height) * 0.36);
      const margin = this.config.gridSize * 2.5;

      const detourX = clamp(midX + (-dy / len) * offset * side, margin, this.width - margin);
      const detourY = clamp(midY + (dx / len) * offset * side, margin, this.height - margin);

      this.detourPoint = { x: detourX, y: detourY };
      this.waypoints = this._computeAStarPath(head, this.detourPoint);
    } else if (this.detourPoint) {
      this.waypoints = this._computeAStarPath(head, this.detourPoint);
    } else {
      this.waypoints = directPath;
    }

    this.replanTimer = 0.65;
  }

  /* =========================================================================
     PHYSICS & KINEMATICS UPDATE LOOP (Delta-Time Normalized)
     ========================================================================= */

  _loop(timestamp) {
    // Clamp dt to prevent giant physics leaps when tab loses/regains focus
    const dt = Math.min((timestamp - this.lastTimestamp) / 1000, 0.05);
    this.lastTimestamp = timestamp;
    this.elapsedTime += dt;

    this._update(dt);
    this._render();

    this.rafId = requestAnimationFrame(this._loop);
  }

  _update(dt) {
    // Animate energy node & decay post-consumption aura pulse
    this.node.pulsePhase += dt * 3.4;
    this.node.spawnAnim = Math.min(1, this.node.spawnAnim + dt * 3.0);
    this.consumePulse = Math.max(0, this.consumePulse - dt * 1.15);

    if (this.mode === 'ai') {
      this._updateAI(dt);
    } else {
      this._updatePlayer(dt);
    }

    // Advance head & solve distance-constrained spine kinematics
    this._updateSnakeKinematics(dt);

    // Check energy node absorption
    const head = this.segments[0];
    const distToNode = Math.hypot(this.node.x - head.x, this.node.y - head.y);
    if (distToNode < this.config.gridSize * 0.65) {
      this._onConsumeNode();
    }

    // Update absorption particles & shockwaves
    this._updateFX(dt);

    // Throttled telemetry emission (~15Hz) for smooth HUD countdown without DOM thrash
    this.telemetryAccum += dt;
    if (this.telemetryAccum >= 0.066) {
      this.telemetryAccum = 0;
      this._emitTelemetry();
    }
  }

  _updateAI(dt) {
    const head = this.segments[0];
    this.aiCycleElapsed += dt;
    this.replanTimer -= dt;

    const timeRemaining = Math.max(0.08, this.config.aiCycleDuration - this.aiCycleElapsed);

    // Check if we've reached our scenic detour or need to lock onto final intercept
    if (this.detourPoint) {
      const distToDetour = Math.hypot(this.detourPoint.x - head.x, this.detourPoint.y - head.y);
      const directDist = Math.hypot(this.node.x - head.x, this.node.y - head.y);
      if (distToDetour < this.config.gridSize * 2.2 || directDist / 165 >= timeRemaining * 0.92) {
        this.detourPoint = null;
        this._planAIPath();
      }
    } else if (this.replanTimer <= 0 && timeRemaining > 1.2) {
      this._planAIPath();
    }

    // Consume passed waypoints via lookahead radius
    const lookahead = this.config.gridSize * 1.25;
    while (this.waypoints.length > 1) {
      const wp = this.waypoints[0];
      if (Math.hypot(wp.x - head.x, wp.y - head.y) < lookahead) {
        this.waypoints.shift();
      } else {
        break;
      }
    }

    // Direct terminal homing in the final stretch ensures crisp, reliable capture
    const targetPoint =
      !this.detourPoint && (this.waypoints.length === 0 || timeRemaining < 1.3)
        ? this.node
        : this.waypoints[0];

    const desiredAngle = Math.atan2(targetPoint.y - head.y, targetPoint.x - head.x);
    const distToGoal = Math.hypot(this.node.x - head.x, this.node.y - head.y);

    // Subtle organic sinusoidal slither that smoothly fades out on final node strike
    this.slitherPhase += dt * (3.6 + this.speed * 0.008);
    const slitherDamp = this.detourPoint ? 1.0 : clamp((distToGoal - 55) / 140, 0, 1);
    const slitherBias = Math.sin(this.slitherPhase) * 0.24 * slitherDamp;

    // Smooth angle interpolation
    const diff = angleDiff(this.heading, desiredAngle + slitherBias);
    const turnRate = timeRemaining < 1.5 ? this.config.aiTurnRate * 1.45 : this.config.aiTurnRate;
    this.heading = normalizeAngle(this.heading + clamp(diff, -turnRate * dt, turnRate * dt));

    // Closed-loop velocity pacing to consume the energy node right at ~10.0s
    let remainingTravel = this._computePathLength(head, this.waypoints);
    if (this.detourPoint) {
      remainingTravel += Math.hypot(this.node.x - this.detourPoint.x, this.node.y - this.detourPoint.y);
    }

    const requiredSpeed = remainingTravel / timeRemaining;
    const minSpeed = timeRemaining < 2.0 ? 55 : 95;
    const maxSpeed = timeRemaining < 1.5 ? 460 : 340;
    const targetSpeed = clamp(requiredSpeed, minSpeed, maxSpeed);

    this.speed = lerp(this.speed, targetSpeed, 1 - Math.exp(-4.5 * dt));
  }

  _updatePlayer(dt) {
    let ix = 0;
    let iy = 0;

    if (this.activeKeys.has('w') || this.activeKeys.has('arrowup')) iy -= 1;
    if (this.activeKeys.has('s') || this.activeKeys.has('arrowdown')) iy += 1;
    if (this.activeKeys.has('a') || this.activeKeys.has('arrowleft')) ix -= 1;
    if (this.activeKeys.has('d') || this.activeKeys.has('arrowright')) ix += 1;

    // Gentle organic slither while cruising manually
    this.slitherPhase += dt * 4.5;

    if (ix !== 0 || iy !== 0) {
      const targetAngle = Math.atan2(iy, ix);
      let diff = angleDiff(this.heading, targetAngle);

      // Prevent dead-zone stall on exact 180-degree reversal by biasing into a fluid U-turn
      if (Math.abs(diff) > Math.PI - 0.12) {
        diff = Math.PI - 0.12;
      }

      const maxTurn = this.config.playerTurnRate * dt;
      this.heading = normalizeAngle(this.heading + clamp(diff, -maxTurn, maxTurn));
    } else {
      // Micro organic sway when coasting without directional input
      this.heading = normalizeAngle(this.heading + Math.sin(this.slitherPhase) * 0.25 * dt);
    }

    this.speed = lerp(this.speed, this.config.playerSpeed, 1 - Math.exp(-6 * dt));
  }

  _updateSnakeKinematics(dt) {
    const head = this.segments[0];
    const padding = 20;

    // Integrate head velocity
    let nextX = head.x + Math.cos(this.heading) * this.speed * dt;
    let nextY = head.y + Math.sin(this.heading) * this.speed * dt;

    // Smooth boundary glide so the snake never clips offscreen or breaks spline continuity
    if (nextX < padding) {
      nextX = padding;
      this.heading = Math.atan2(Math.sin(this.heading), Math.abs(Math.cos(this.heading)) * 0.5 + 0.35);
    } else if (nextX > this.width - padding) {
      nextX = this.width - padding;
      this.heading = Math.atan2(Math.sin(this.heading), -Math.abs(Math.cos(this.heading)) * 0.5 - 0.35);
    }

    if (nextY < padding) {
      nextY = padding;
      this.heading = Math.atan2(Math.abs(Math.sin(this.heading)) * 0.5 + 0.35, Math.cos(this.heading));
    } else if (nextY > this.height - padding) {
      nextY = this.height - padding;
      this.heading = Math.atan2(-Math.abs(Math.sin(this.heading)) * 0.5 - 0.35, Math.cos(this.heading));
    }

    head.x = nextX;
    head.y = nextY;

    // Follow-the-leader distance constraints along the entire spine
    const spacing = this.config.segmentSpacing;
    for (let i = 1; i < this.segments.length; i++) {
      const prev = this.segments[i - 1];
      const curr = this.segments[i];
      const dx = prev.x - curr.x;
      const dy = prev.y - curr.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 0.0001) {
        const ratio = spacing / dist;
        curr.x = prev.x - dx * ratio;
        curr.y = prev.y - dy * ratio;
      }
    }

    // Smooth gradual elongation after consuming an energy node
    if (this.segments.length < this.targetSegmentCount) {
      this.growthProgress += dt * 14;
      while (this.growthProgress >= 1 && this.segments.length < this.targetSegmentCount) {
        this.growthProgress -= 1;
        const tail = this.segments[this.segments.length - 1];
        this.segments.push({ x: tail.x, y: tail.y });
      }
    }
  }

  _updateFX(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= Math.pow(0.18, dt);
      p.vy *= Math.pow(0.18, dt);
      p.life -= p.decay * dt;
      if (p.life <= 0) this.particles.splice(i, 1);
    }

    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.radius = lerp(sw.radius, sw.maxRadius, 1 - Math.exp(-5.5 * dt));
      sw.alpha -= dt * 1.45;
      if (sw.alpha <= 0.01) this.shockwaves.splice(i, 1);
    }
  }

  /* =========================================================================
     MULTI-PASS RENDER PIPELINE (60FPS)
     ========================================================================= */

  _render() {
    const ctx = this.ctx;

    // 1. Deep Void Background
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = this.config.bgColor;
    ctx.fillRect(0, 0, this.width, this.height);

    // 2. Subtle Base Architectural Grid (always faintly legible across the dark void)
    this._drawTechnicalGrid(ctx, 'rgba(148, 163, 184, 0.032)', 'rgba(148, 163, 184, 0.065)');

    // 3. Dynamic Warm-Blue Bioluminescent Aura (~5-Grid-Unit Radius around Spine)
    this._renderBioluminescentAura(ctx);

    // 4. Illuminated Grid Overlay (ignites blueprint coordinates inside the blue aura;
    //    mathematically invisible on pure #020204 void due to 'overlay' blend equation)
    ctx.save();
    ctx.globalCompositeOperation = 'overlay';
    this._drawTechnicalGrid(ctx, 'rgba(186, 230, 253, 0.58)', 'rgba(224, 242, 254, 0.85)');
    ctx.restore();

    // 5. Radiant Solar-Yellow Energy Node & Absorption Particles
    this._renderEnergyNode(ctx);
    this._renderFX(ctx);

    // 6. Pitch-Black "Shadow" Snake Silhouette (rendered LAST for crisp negative-space drama)
    this._renderShadowSnake(ctx);
  }

  _drawTechnicalGrid(ctx, minorColor, majorCrossColor) {
    const g = this.config.gridSize;

    // Fine coordinate grid lines
    ctx.beginPath();
    ctx.strokeStyle = minorColor;
    ctx.lineWidth = 1;

    for (let x = 0; x <= this.width; x += g) {
      const px = Math.floor(x) + 0.5;
      ctx.moveTo(px, 0);
      ctx.lineTo(px, this.height);
    }
    for (let y = 0; y <= this.height; y += g) {
      const py = Math.floor(y) + 0.5;
      ctx.moveTo(0, py);
      ctx.lineTo(this.width, py);
    }
    ctx.stroke();

    // Precision architectural '+' reticles at every 5-unit major intersection
    ctx.beginPath();
    ctx.strokeStyle = majorCrossColor;
    const majorStep = g * 5;
    const tick = 4;

    for (let x = majorStep; x < this.width; x += majorStep) {
      for (let y = majorStep; y < this.height; y += majorStep) {
        const px = Math.floor(x) + 0.5;
        const py = Math.floor(y) + 0.5;
        ctx.moveTo(px - tick, py);
        ctx.lineTo(px + tick, py);
        ctx.moveTo(px, py - tick);
        ctx.lineTo(px, py + tick);
      }
    }
    ctx.stroke();
  }

  /**
   * Builds a smooth quadratic midpoint spline path from the snake's spine.
   */
  _traceSpinePath(ctx) {
    const pts = this.segments;
    if (pts.length < 2) return;

    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);

    for (let i = 1; i < pts.length - 1; i++) {
      const midX = (pts[i].x + pts[i + 1].x) * 0.5;
      const midY = (pts[i].y + pts[i + 1].y) * 0.5;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
    }

    const last = pts[pts.length - 1];
    ctx.lineTo(last.x, last.y);
  }

  /**
   * Renders a continuous, artifact-free warm-blue bioluminescent halo extending
   * ~5 grid units outward from the snake body via concentric spine strokes on a
   * half-resolution offscreen buffer.
   */
  _renderBioluminescentAura(mainCtx) {
    const lctx = this.lightCtx;
    const auraRadius = this.config.gridSize * this.config.auraUnits; // Exact 5-unit radius
    const surge = this.consumePulse; // Brief glow intensification on orb absorption

    lctx.clearRect(0, 0, this.width, this.height);
    lctx.lineCap = 'round';
    lctx.lineJoin = 'round';

    // Concentric multi-band falloff from 5.0 grid units down to the inner cyan core
    const bands = [
      { radiusMult: 1.00, color: `rgba(2, 132, 199, ${0.045 + surge * 0.025})` },
      { radiusMult: 0.82, color: `rgba(2, 132, 199, ${0.060 + surge * 0.030})` },
      { radiusMult: 0.65, color: `rgba(14, 165, 233, ${0.080 + surge * 0.035})` },
      { radiusMult: 0.48, color: `rgba(56, 189, 248, ${0.110 + surge * 0.045})` },
      { radiusMult: 0.33, color: `rgba(56, 189, 248, ${0.145 + surge * 0.055})` },
      { radiusMult: 0.20, color: `rgba(125, 211, 252, ${0.185 + surge * 0.070})` },
      { radiusMult: 0.11, color: `rgba(186, 230, 253, ${0.220 + surge * 0.085})` }
    ];

    this._traceSpinePath(lctx);
    for (let i = 0; i < bands.length; i++) {
      lctx.strokeStyle = bands[i].color;
      lctx.lineWidth = auraRadius * 2 * bands[i].radiusMult;
      lctx.stroke();
    }

    // Subtle directional bioluminescent head lantern boost
    const head = this.segments[0];
    const headGlow = lctx.createRadialGradient(
      head.x,
      head.y,
      4,
      head.x,
      head.y,
      auraRadius * 0.95
    );
    headGlow.addColorStop(0, `rgba(186, 230, 253, ${0.28 + surge * 0.18})`);
    headGlow.addColorStop(0.35, `rgba(56, 189, 248, ${0.16 + surge * 0.10})`);
    headGlow.addColorStop(0.75, 'rgba(2, 132, 199, 0.05)');
    headGlow.addColorStop(1, 'rgba(2, 132, 199, 0)');

    lctx.fillStyle = headGlow;
    lctx.beginPath();
    lctx.arc(head.x, head.y, auraRadius * 0.95, 0, TWO_PI);
    lctx.fill();

    // Composite half-res smooth aura onto main canvas
    mainCtx.save();
    mainCtx.globalCompositeOperation = 'screen';
    mainCtx.imageSmoothingEnabled = true;
    mainCtx.drawImage(this.lightCanvas, 0, 0, this.width, this.height);
    mainCtx.restore();
  }

/**
   * Renders the energy node as a blazing star/sun with intense brightness,
   * shooting radial rays, fiery solar surface, and coronal prominence loops.
   */
  _renderEnergyNode(ctx) {
    const { x, y, pulsePhase, spawnAnim } = this.node;
    const scale = 0.2 + 0.8 * (1 - Math.pow(1 - spawnAnim, 3));
    const t = this.elapsedTime;
    const breathe = 1 + Math.sin(pulsePhase) * 0.06;
    const sunR = this.config.gridSize * 0.45 * breathe * scale;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    // 1. Intense Wide Solar Bloom
    const haloR = sunR * 5.2;
    const haloGrad = ctx.createRadialGradient(x, y, sunR * 0.3, x, y, haloR);
    haloGrad.addColorStop(0, 'rgba(255, 252, 220, 0.90)');
    haloGrad.addColorStop(0.18, 'rgba(253, 224, 71, 0.58)');
    haloGrad.addColorStop(0.42, 'rgba(249, 115, 22, 0.26)');
    haloGrad.addColorStop(0.72, 'rgba(194, 65, 12, 0.08)');
    haloGrad.addColorStop(1, 'rgba(124, 45, 18, 0)');

    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(x, y, haloR, 0, TWO_PI);
    ctx.fill();

    // 2. Shooting Star / Sun Rays (pulsing tapered light beams)
    const rayCount = 20;
    for (let i = 0; i < rayCount; i++) {
      const isPrimary = i % 5 === 0;
      const baseAngle = (i / rayCount) * TWO_PI + t * 0.08;
      const pulse = 0.78 + 0.32 * Math.sin(t * 2.8 + i * 1.9);
      const rayLen = sunR * (isPrimary ? 4.4 : 2.75) * pulse;
      const halfSpread = isPrimary ? 0.095 : 0.065;

      const x1 = x + Math.cos(baseAngle - halfSpread) * (sunR * 0.55);
      const y1 = y + Math.sin(baseAngle - halfSpread) * (sunR * 0.55);
      const x2 = x + Math.cos(baseAngle + halfSpread) * (sunR * 0.55);
      const y2 = y + Math.sin(baseAngle + halfSpread) * (sunR * 0.55);
      const tipX = x + Math.cos(baseAngle) * rayLen;
      const tipY = y + Math.sin(baseAngle) * rayLen;

      const rayGrad = ctx.createRadialGradient(x, y, sunR * 0.4, x, y, rayLen);
      rayGrad.addColorStop(0, isPrimary ? 'rgba(255, 255, 240, 0.85)' : 'rgba(254, 240, 138, 0.62)');
      rayGrad.addColorStop(0.45, isPrimary ? 'rgba(250, 204, 21, 0.42)' : 'rgba(249, 115, 22, 0.24)');
      rayGrad.addColorStop(1, 'rgba(234, 88, 12, 0)');

      ctx.fillStyle = rayGrad;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(tipX, tipY);
      ctx.lineTo(x2, y2);
      ctx.closePath();
      ctx.fill();
    }

    // 3. Looping Solar Prominences (Coronal Arcs)
    const loops = [
      { angle: -2.45 + Math.sin(t * 0.35) * 0.08, reach: 1.85, spread: 0.42 },
      { angle: 0.72 + Math.cos(t * 0.3) * 0.08, reach: 1.78, spread: 0.38 }
    ];

    for (let i = 0; i < loops.length; i++) {
      const lp = loops[i];
      const flutter = Math.sin(t * 2.1 + i * 2.4) * 0.08;
      const a1 = lp.angle - lp.spread * 0.5;
      const a2 = lp.angle + lp.spread * 0.5;

      const sx = x + Math.cos(a1) * (sunR * 0.95);
      const sy = y + Math.sin(a1) * (sunR * 0.95);
      const ex = x + Math.cos(a2) * (sunR * 0.95);
      const ey = y + Math.sin(a2) * (sunR * 0.95);

      const c1x = x + Math.cos(a1 - 0.18 + flutter) * (sunR * lp.reach);
      const c1y = y + Math.sin(a1 - 0.18 + flutter) * (sunR * lp.reach);
      const c2x = x + Math.cos(a2 + 0.18 - flutter) * (sunR * lp.reach);
      const c2y = y + Math.sin(a2 + 0.18 - flutter) * (sunR * lp.reach);

      ctx.strokeStyle = 'rgba(239, 68, 68, 0.65)';
      ctx.lineWidth = Math.max(2.2, sunR * 0.24);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.bezierCurveTo(c1x, c1y, c2x, c2y, ex, ey);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)';
      ctx.lineWidth = Math.max(1.0, sunR * 0.09);
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.bezierCurveTo(c1x, c1y, c2x, c2y, ex, ey);
      ctx.stroke();
    }

    // 4. Clipped Bright Textured Solar Disc
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    ctx.beginPath();
    ctx.arc(x, y, sunR, 0, TWO_PI);
    ctx.clip();

    const discGrad = ctx.createRadialGradient(x, y, sunR * 0.05, x, y, sunR);
    discGrad.addColorStop(0, '#fef9c3');
    discGrad.addColorStop(0.45, '#facc15');
    discGrad.addColorStop(0.82, '#f97316');
    discGrad.addColorStop(1, '#fef08a');
    ctx.fillStyle = discGrad;
    ctx.fillRect(x - sunR, y - sunR, sunR * 2, sunR * 2);

    // Subtle fiery granulation cells
    for (let i = 0; i < 9; i++) {
      const a = i * 2.39996 + t * 0.18;
      const dist = ((i * 0.37) % 0.75) * sunR;
      const cx = x + Math.cos(a) * dist;
      const cy = y + Math.sin(a) * dist;
      const cellR = sunR * (0.2 + (i % 3) * 0.07);

      const cellGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, cellR);
      cellGrad.addColorStop(0, 'rgba(194, 65, 12, 0.42)');
      cellGrad.addColorStop(1, 'rgba(194, 65, 12, 0)');
      ctx.fillStyle = cellGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, cellR, 0, TWO_PI);
      ctx.fill();
    }

    // White-hot surface flares
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 8; i++) {
      const a = i * 1.9 + Math.sin(t * 0.6 + i) * 0.25;
      const dist = (0.1 + ((i * 0.28) % 0.58)) * sunR;
      const fx = x + Math.cos(a) * dist;
      const fy = y + Math.sin(a) * dist;
      const flareR = sunR * (0.18 + (i % 3) * 0.07);

      const flareGrad = ctx.createRadialGradient(fx, fy, 0, fx, fy, flareR);
      flareGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      flareGrad.addColorStop(0.45, 'rgba(254, 240, 138, 0.65)');
      flareGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');

      ctx.fillStyle = flareGrad;
      ctx.beginPath();
      ctx.arc(fx, fy, flareR, 0, TWO_PI);
      ctx.fill();
    }
    ctx.restore();

    // 5. Blazing Core Glare & Glowing Rim
    const coreGrad = ctx.createRadialGradient(x, y, 0, x, y, sunR * 0.95);
    coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
    coreGrad.addColorStop(0.4, 'rgba(254, 249, 195, 0.35)');
    coreGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(x, y, sunR * 0.95, 0, TWO_PI);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 255, 240, 0.95)';
    ctx.lineWidth = 1.6;
    ctx.shadowColor = '#facc15';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.arc(x, y, sunR, 0, TWO_PI);
    ctx.stroke();

    ctx.restore();
  }


  _renderFX(ctx) {
    if (this.particles.length === 0 && this.shockwaves.length === 0) return;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    // Absorption shockwaves
    for (let i = 0; i < this.shockwaves.length; i++) {
      const sw = this.shockwaves[i];
      ctx.strokeStyle = `rgba(250, 204, 21, ${sw.alpha * 0.65})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.radius, 0, TWO_PI);
      ctx.stroke();
    }

    // Dispersing solar sparks
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      ctx.globalAlpha = clamp(p.life, 0, 1);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * p.life, 0, TWO_PI);
      ctx.fill();
    }

    ctx.restore();
  }
  /**
   * Computes anatomical body radius at normalized spine position t in [0, 1].
   * Creates a sculpted head, subtle neck taper, full torso, and pointed tail.
   */
  _getBodyHalfWidth(t) {
    const baseRadius = 11.5;
    if (t < 0.04) {
      // Sculpted snout rounding
      return baseRadius * lerp(0.55, 1.12, t / 0.04);
    }
    if (t < 0.11) {
      // Subtle organic neck pinch behind the head
      return baseRadius * lerp(1.12, 0.92, (t - 0.04) / 0.07);
    }
    if (t < 0.35) {
      // Full muscular mid-body
      return baseRadius * lerp(0.92, 1.0, (t - 0.11) / 0.24);
    }
    // Smooth organic taper down to a fine tail tip
    const tailT = (t - 0.35) / 0.65;
    return baseRadius * Math.pow(1 - tailT, 1.35);
  }

  /**
   * Renders the snake as a continuous pure pitch-black (#000000) normal-extruded
   * organic silhouette cutting dramatically through the warm-blue aura and lit grid.
   */
  _renderShadowSnake(ctx) {
    const pts = this.segments;
    const count = pts.length;
    if (count < 3) return;

    const leftEdge = new Array(count);
    const rightEdge = new Array(count);

    for (let i = 0; i < count; i++) {
      const prev = pts[Math.max(0, i - 1)];
      const next = pts[Math.min(count - 1, i + 1)];

      let tx = prev.x - next.x;
      let ty = prev.y - next.y;
      const len = Math.hypot(tx, ty) || 1;
      tx /= len;
      ty /= len;

      // Unit normal perpendicular to spine tangent
      const nx = -ty;
      const ny = tx;

      const halfWidth = this._getBodyHalfWidth(i / (count - 1));
      leftEdge[i] = { x: pts[i].x + nx * halfWidth, y: pts[i].y + ny * halfWidth };
      rightEdge[i] = { x: pts[i].x - nx * halfWidth, y: pts[i].y - ny * halfWidth };
    }

    // Extend organic rounded snout ahead of segment 0
    const head = pts[0];
    const snoutX = head.x + Math.cos(this.heading) * 12;
    const snoutY = head.y + Math.sin(this.heading) * 12;

    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#000000';

    ctx.beginPath();
    ctx.moveTo(snoutX, snoutY);

    // Smooth left contour (head -> tail)
    ctx.quadraticCurveTo(leftEdge[0].x, leftEdge[0].y, leftEdge[1].x, leftEdge[1].y);
    for (let i = 1; i < count - 1; i++) {
      const mx = (leftEdge[i].x + leftEdge[i + 1].x) * 0.5;
      const my = (leftEdge[i].y + leftEdge[i + 1].y) * 0.5;
      ctx.quadraticCurveTo(leftEdge[i].x, leftEdge[i].y, mx, my);
    }

    // Tail tip
    const tail = pts[count - 1];
    ctx.lineTo(tail.x, tail.y);

    // Smooth right contour (tail -> head)
    for (let i = count - 2; i >= 1; i--) {
      const mx = (rightEdge[i].x + rightEdge[i - 1].x) * 0.5;
      const my = (rightEdge[i].y + rightEdge[i - 1].y) * 0.5;
      ctx.quadraticCurveTo(rightEdge[i].x, rightEdge[i].y, mx, my);
    }

    ctx.quadraticCurveTo(rightEdge[0].x, rightEdge[0].y, snoutX, snoutY);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /* =========================================================================
     INTERNAL CALLBACK DISPATCHERS
     ========================================================================= */

  _emitStateChange() {
    if (typeof this.config.onStateChange === 'function') {
      this.config.onStateChange(this.getState());
    }
  }

  _emitTelemetry() {
    if (typeof this.config.onTelemetry === 'function') {
      this.config.onTelemetry(this.getState());
    }
  }
}