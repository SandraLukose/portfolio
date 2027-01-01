// 3D Curved-Wall Photo Gallery Walkthrough ("Entry / 01")
import gsap from 'gsap';

export const GALLERY_ITEMS = [
  {
    id: 'photo-01',
    num: '01',
    title: 'Golden Hour Drive',
    subtitle: 'PORTRAIT 01 · SKY BLUE',
    note: 'Sunlit candid portrait in embroidered pastel blue.',
    src: './images/gallery-cartoon-1.jpg',
    imgPos: 'center 35%',
    color: '#7EB8DA',
    glowRgba: 'rgba(126, 184, 218, 0.42)',
    side: -1,
    defaultSize: 'medium',
    defaultFrame: 'brass',
  },
  {
    id: 'photo-02',
    num: '02',
    title: 'Courtyard Walk',
    subtitle: 'PORTRAIT 02 · DAYLIGHT',
    note: 'Full-length outdoor portrait framed against warm stone and greenery.',
    src: './images/gallery-cartoon-2.jpg',
    imgPos: '54% 38%',
    color: '#E29578',
    glowRgba: 'rgba(226, 149, 120, 0.40)',
    side: 1,
    defaultSize: 'medium',
    defaultFrame: 'cream',
  },
  {
    id: 'photo-03',
    num: '03',
    title: 'Garden Light',
    subtitle: 'PORTRAIT 03 · WARM AMBER',
    note: 'Late-afternoon sunlight catching crimson blooms and warm tones.',
    src: './images/gallery-cartoon-3.jpg',
    imgPos: 'center 32%',
    color: '#FFB86C',
    glowRgba: 'rgba(255, 184, 108, 0.44)',
    side: -1,
    defaultSize: 'large',
    defaultFrame: 'black',
  },
  {
    id: 'photo-04',
    num: '04',
    title: 'Under the Blossoms',
    subtitle: 'PORTRAIT 04 · ROSE MAGENTA',
    note: 'Bright pink canopy glow and warm indoor reflections.',
    src: './images/gallery-cartoon-4.jpg',
    imgPos: '62% 24%',
    color: '#FF6B9D',
    glowRgba: 'rgba(255, 107, 157, 0.42)',
    side: 1,
    defaultSize: 'medium',
    defaultFrame: 'frameless',
  },
  {
    id: 'photo-05',
    num: '05',
    title: 'Oxblood & Waves',
    subtitle: 'PORTRAIT 05 · DEEP BURGUNDY',
    note: 'Deep burgundy attire echoing the signature accent of the studio.',
    src: './images/gallery-cartoon-5.jpg',
    imgPos: 'center 20%',
    color: '#A62639',
    glowRgba: 'rgba(166, 38, 57, 0.46)',
    side: -1,
    defaultSize: 'medium',
    defaultFrame: 'brass',
  },
  {
    id: 'photo-06',
    num: '06',
    title: 'Off-Duty Mirror',
    subtitle: 'PORTRAIT 06 · SOFT VIOLET',
    note: 'Casual monochrome-and-denim mirror frame before entering the room.',
    src: './images/gallery-cartoon-6.jpg',
    imgPos: 'center 38%',
    color: '#C9A7EB',
    glowRgba: 'rgba(201, 167, 235, 0.40)',
    side: 1,
    defaultSize: 'large',
    defaultFrame: 'cream',
  },
];

export function initGallery3D({ onEnterRoom }) {
  const root = document.getElementById('galleryView');
  const world = document.getElementById('galleryWorld');
  const progressBar = document.getElementById('galleryProgressFill');
  const plaque = document.getElementById('artworkPlaque');
  const plaqueNum = document.getElementById('plaqueNum');
  const plaqueTitle = document.getElementById('plaqueTitle');
  const plaqueSub = document.getElementById('plaqueSub');
  const plaqueNote = document.getElementById('plaqueNote');
  const sizeBtns = document.querySelectorAll('[data-art-size]');
  const frameBtns = document.querySelectorAll('[data-art-frame]');
  const stepBackBtn = document.getElementById('stepBackBtn');
  const prevArtBtn = document.getElementById('prevArtBtn');
  const nextArtBtn = document.getElementById('nextArtBtn');
  const enterRoomBtns = document.querySelectorAll('[data-enter-room]');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const SPACING = 450;
  const MAX_SCROLL = (GALLERY_ITEMS.length - 1) * SPACING + 320;
  const WALL_HALF = 330;

  function curveX(z) {
    return Math.sin(z * 0.0017) * 135;
  }

  function curveSlope(z) {
    return Math.cos(z * 0.0017) * 135 * 0.0017;
  }

  // State per artwork (live mutable size + frame!)
  const itemState = GALLERY_ITEMS.map((item) => ({
    ...item,
    size: item.defaultSize,
    frame: item.defaultFrame,
    el: null,
    wallGlowEl: null,
    floorGlowEl: null,
    x: 0,
    z: 0,
    yaw: 0,
  }));

  // Build 3D curved wall segments, floor reflections, and framed paintings
  world.innerHTML = '';

  // Curved corridor floor & wall guide rails
  for (let s = 0; s < 26; s++) {
    const z0 = -s * 120 - 40;
    const cx = curveX(z0);
    const slope = curveSlope(z0);
    const yawDeg = Math.atan(slope) * (180 / Math.PI);

    // Left curved wall panel
    const lw = document.createElement('div');
    lw.className = 'corridor-wall corridor-wall--left';
    lw.style.transform = `translate3d(${cx - WALL_HALF - 40}px, 0px, ${z0}px) rotateY(${84 + yawDeg}deg)`;
    world.appendChild(lw);

    // Right curved wall panel
    const rw = document.createElement('div');
    rw.className = 'corridor-wall corridor-wall--right';
    rw.style.transform = `translate3d(${cx + WALL_HALF + 40}px, 0px, ${z0}px) rotateY(${-84 + yawDeg}deg)`;
    world.appendChild(rw);
  }

  // Build each artwork + its wall color wash + floor color pool
  itemState.forEach((item, idx) => {
    const zPos = -idx * SPACING - 320;
    const cx = curveX(zPos);
    const slope = curveSlope(zPos);
    const wallYaw = Math.atan(slope) * (180 / Math.PI);
    const xPos = cx + item.side * (WALL_HALF - 28);
    const faceYaw = (item.side === -1 ? 78 : -78) + wallYaw;

    item.x = xPos;
    item.z = zPos;
    item.yaw = faceYaw;

    // 1. Wall Color Wash behind painting
    const wallGlow = document.createElement('div');
    wallGlow.className = 'wall-color-wash';
    wallGlow.style.background = `radial-gradient(circle, ${item.glowRgba} 0%, transparent 70%)`;
    wallGlow.style.transform = `translate3d(${cx + item.side * (WALL_HALF + 8)}px, -10px, ${zPos}px) rotateY(${faceYaw}deg)`;
    world.appendChild(wallGlow);
    item.wallGlowEl = wallGlow;

    // 2. Floor Color Reflection Pool below painting
    const floorGlow = document.createElement('div');
    floorGlow.className = 'floor-color-wash';
    floorGlow.style.background = `radial-gradient(ellipse, ${item.glowRgba} 0%, transparent 72%)`;
    floorGlow.style.transform = `translate3d(${xPos - item.side * 120}px, 235px, ${zPos}px) rotateX(90deg)`;
    world.appendChild(floorGlow);
    item.floorGlowEl = floorGlow;

    // 3. Framed Artwork on the 3D Wall
    const art = document.createElement('button');
    art.type = 'button';
    art.className = `gallery-art size-${item.size} frame-${item.frame}`;
    art.setAttribute('aria-label', `Stand in front of ${item.title}`);
    art.style.setProperty('--art-color', item.color);
    art.style.transform = `translate3d(${xPos}px, -16px, ${zPos}px) rotateY(${faceYaw}deg)`;

    art.innerHTML = `
      <div class="gallery-art__frame">
        <div class="gallery-art__mat">
          <img src="${item.src}" alt="${item.title}" class="gallery-art__img" style="object-position: ${item.imgPos || 'center 25%'};" loading="eager" />
        </div>
      </div>
      <span class="gallery-art__caption">
        <span class="label-mono">${item.num}</span>
        <span>${item.title}</span>
      </span>
    `;

    art.addEventListener('click', () => standInFront(idx));
    world.appendChild(art);
    item.el = art;
  });

  // End-of-corridor portal card ("Enter Studio Room")
  const endZ = -(GALLERY_ITEMS.length * SPACING + 160);
  const endX = curveX(endZ);
  const portal = document.createElement('div');
  portal.className = 'corridor-portal';
  portal.style.transform = `translate3d(${endX}px, -10px, ${endZ}px)`;
  portal.innerHTML = `
    <span class="label-mono">END OF GALLERY</span>
    <h3>READY TO<br/>STEP INSIDE?</h3>
    <button type="button" class="pill-btn-amber" data-enter-room>Let's go &rarr;</button>
  `;
  portal.querySelector('[data-enter-room]').addEventListener('click', () => onEnterRoom());
  world.appendChild(portal);

  // Camera state
  const cam = {
    scroll: 0,
    targetScroll: 0,
    x: 0,
    y: 0,
    z: 0,
    yaw: 0,
    inspectingIdx: -1,
    active: true,
  };

  function updateWorldTransform() {
    // Update corridor scroll progress bar
    const pct = Math.max(0, Math.min(100, (cam.scroll / MAX_SCROLL) * 100));
    if (progressBar) progressBar.style.width = `${pct}%`;

    const heroCopy = document.getElementById('galleryHeroCopy');
    if (heroCopy) {
      const fade = Math.max(0, 1 - cam.scroll / 380);
      heroCopy.style.opacity = fade.toFixed(2);
      heroCopy.style.transform = `translateY(${((1 - fade) * 16).toFixed(1)}px)`;
    }

    // Spread each painting's color over wall & floor based on proximity to camera
    itemState.forEach((item, idx) => {
      const dist = Math.abs(item.z - cam.z);
      const proximity = Math.max(0, 1 - dist / 950);
      const boosted = cam.inspectingIdx === idx ? 1 : proximity;
      item.wallGlowEl.style.opacity = (0.12 + boosted * 0.85).toFixed(3);
      item.floorGlowEl.style.opacity = (0.1 + boosted * 0.82).toFixed(3);
    });

    // Camera inverse transform on #galleryWorld
    world.style.transform = `rotateY(${(-cam.yaw).toFixed(2)}deg) translate3d(${(-cam.x).toFixed(1)}px, ${(-cam.y).toFixed(1)}px, ${(-cam.z).toFixed(1)}px)`;
  }

  // Animation loop when walking freely
  let rafId = null;
  function tick() {
    if (cam.active && cam.inspectingIdx === -1) {
      cam.scroll += (cam.targetScroll - cam.scroll) * (prefersReduced ? 1 : 0.1);
      const z = -cam.scroll;
      cam.z = z;
      cam.x = curveX(z);
      cam.y = 0;
      cam.yaw = Math.atan(curveSlope(z)) * (180 / Math.PI) * 0.65;
      updateWorldTransform();
    }
    rafId = requestAnimationFrame(tick);
  }
  rafId = requestAnimationFrame(tick);

  // Wheel / Trackpad / Touch / Keyboard walking
  function onWheel(e) {
    if (!cam.active || root.hidden) return;
    if (cam.inspectingIdx !== -1) {
      // Scrolling while standing in front steps back gently if scrolling away
      if (Math.abs(e.deltaY) > 25) stepBack();
      return;
    }
    e.preventDefault();
    cam.targetScroll = Math.max(0, Math.min(MAX_SCROLL, cam.targetScroll + e.deltaY * 1.15));
  }

  let touchStartY = 0;
  function onTouchStart(e) {
    touchStartY = e.touches[0].clientY;
  }
  function onTouchMove(e) {
    if (!cam.active || root.hidden || cam.inspectingIdx !== -1) return;
    const dy = touchStartY - e.touches[0].clientY;
    touchStartY = e.touches[0].clientY;
    cam.targetScroll = Math.max(0, Math.min(MAX_SCROLL, cam.targetScroll + dy * 2.2));
  }

  root.addEventListener('wheel', onWheel, { passive: false });
  root.addEventListener('touchstart', onTouchStart, { passive: true });
  root.addEventListener('touchmove', onTouchMove, { passive: true });

  // Stand right in front of a clicked painting
  function standInFront(idx) {
    cam.inspectingIdx = idx;
    const item = itemState[idx];

    // Calculate perpendicular position 370px directly in front of the painting's face
    const rad = (item.yaw * Math.PI) / 180;
    const viewDist = 375;
    const targetX = item.x + Math.sin(rad) * viewDist;
    const targetZ = item.z + Math.cos(rad) * viewDist;

    // Update plaque & controls
    plaqueNum.textContent = `${item.num} / 0${itemState.length}`;
    plaqueTitle.textContent = item.title;
    plaqueSub.textContent = item.subtitle;
    plaqueNote.textContent = item.note;
    plaque.style.setProperty('--plaque-accent', item.color);
    syncControlButtons(item);
    plaque.hidden = false;

    itemState.forEach((it, i) => it.el.classList.toggle('is-focused', i === idx));

    gsap.to(cam, {
      x: targetX,
      y: -16,
      z: targetZ,
      yaw: item.yaw,
      duration: prefersReduced ? 0.01 : 0.85,
      ease: 'power3.out',
      onUpdate: updateWorldTransform,
    });
  }

  function stepBack() {
    if (cam.inspectingIdx === -1) return;
    const item = itemState[cam.inspectingIdx];
    cam.inspectingIdx = -1;
    plaque.hidden = true;
    itemState.forEach((it) => it.el.classList.remove('is-focused'));

    const backScroll = Math.max(0, Math.min(MAX_SCROLL, -item.z - 320));
    cam.targetScroll = backScroll;
    cam.scroll = backScroll;

    const z = -backScroll;
    gsap.to(cam, {
      x: curveX(z),
      y: 0,
      z,
      yaw: Math.atan(curveSlope(z)) * (180 / Math.PI) * 0.65,
      duration: prefersReduced ? 0.01 : 0.7,
      ease: 'power3.out',
      onUpdate: updateWorldTransform,
    });
  }

  function syncControlButtons(item) {
    sizeBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.artSize === item.size);
    });
    frameBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.artFrame === item.frame);
    });
  }

  // Live size & frame changes directly on the 3D wall
  sizeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (cam.inspectingIdx === -1) return;
      const item = itemState[cam.inspectingIdx];
      item.el.classList.remove(`size-${item.size}`);
      item.size = btn.dataset.artSize;
      item.el.classList.add(`size-${item.size}`);
      syncControlButtons(item);
    });
  });

  frameBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (cam.inspectingIdx === -1) return;
      const item = itemState[cam.inspectingIdx];
      item.el.classList.remove(`frame-${item.frame}`);
      item.frame = btn.dataset.artFrame;
      item.el.classList.add(`frame-${item.frame}`);
      syncControlButtons(item);
    });
  });

  stepBackBtn.addEventListener('click', stepBack);
  prevArtBtn.addEventListener('click', () => {
    if (cam.inspectingIdx === -1) return;
    standInFront((cam.inspectingIdx - 1 + itemState.length) % itemState.length);
  });
  nextArtBtn.addEventListener('click', () => {
    if (cam.inspectingIdx === -1) return;
    standInFront((cam.inspectingIdx + 1) % itemState.length);
  });

  enterRoomBtns.forEach((btn) => {
    btn.addEventListener('click', () => onEnterRoom());
  });

  window.addEventListener('keydown', (e) => {
    if (!cam.active || root.hidden) return;
    if (e.key === 'Escape' && cam.inspectingIdx !== -1) {
      stepBack();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      if (cam.inspectingIdx === -1) {
        cam.targetScroll = Math.min(MAX_SCROLL, cam.targetScroll + 260);
      }
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      if (cam.inspectingIdx === -1) {
        cam.targetScroll = Math.max(0, cam.targetScroll - 260);
      }
    }
  });

  return {
    setActive(active) {
      cam.active = active;
      root.hidden = !active;
      if (!active) {
        plaque.hidden = true;
        cam.inspectingIdx = -1;
      }
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
    },
  };
}
