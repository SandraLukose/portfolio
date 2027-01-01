import './style.css';
import gsap from 'gsap';
import { PROJECTS } from './wireframes.js';
import { initGallery3D } from './gallery3d.js';
import { initSandraFolderOs } from './sandraFolderOs.js';
import { initCozyStudioRoom } from './cozyStudioRoom.js';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const roomIntro = document.getElementById('roomIntro');
const roomView = document.getElementById('roomView');
const studioScene = document.getElementById('studioScene');
const characterRig = document.getElementById('characterRig');
const studioBio = document.getElementById('studioBio');
const studioWordmarks = document.querySelectorAll('.studio-wordmark');
const backToGalleryBtn = document.getElementById('backToGalleryBtn');
const zoomToggleBtn = document.getElementById('zoomToggleBtn');
const laptopTrigger = document.getElementById('laptopTrigger');
const studioTop = document.querySelector('.studio-top');
const laptopScreenSurface = document.getElementById('laptopScreenSurface');
const laptopActiveScreen = document.getElementById('laptopActiveScreen');
const laptopHelloText = document.getElementById('laptopHelloText');
const laptopHelloCursor = document.getElementById('laptopHelloCursor');
const laptopScreenContent = document.getElementById('laptopScreenContent');
const laptopTypedText = document.getElementById('laptopTypedText');
const laptopCursor = document.getElementById('laptopCursor');
const bootStage = document.getElementById('bootStage');
const glowLine = document.getElementById('glowLine');
const powerBootWrap = document.getElementById('powerBootWrap');
const swipeUnlockTrack = document.getElementById('swipeUnlockTrack');
const swipeUnlockLabel = document.getElementById('swipeUnlockLabel');
const swipeMiniPusher = document.getElementById('swipeMiniPusher');
const pusherBubble = document.getElementById('pusherBubble');
const startPowerBtn = document.getElementById('startPowerBtn');
const activeHelloText = document.getElementById('activeHelloText');
const lockClock = document.getElementById('lockClock');
const lockDate = document.getElementById('lockDate');
const floatingWorld = document.getElementById('sandraOs');
const cozyRoomEl = document.getElementById('cozyStudioRoom');
const cozyExitSkipBtn = document.getElementById('cozyExitSkipBtn');
const cozyEndCard = document.getElementById('cozyEndCard');
const cozyVisitAgainBtn = document.getElementById('cozyVisitAgainBtn');
const laptopMount = document.getElementById('laptopMount');
const zoomOutBtn = document.getElementById('zoomOutBtn');

const cornerModal = document.getElementById('cornerModal');
const modalKicker = document.getElementById('modalKicker');
const modalHeading = document.getElementById('modalHeading');
const modalBody = document.getElementById('modalBody');
const prevCornerBtn = document.getElementById('prevCornerBtn');
const nextCornerBtn = document.getElementById('nextCornerBtn');

// -------------------- Opening Title Curtain --------------------
if (prefersReducedMotion) {
  roomIntro.style.display = 'none';
} else {
  gsap
    .timeline()
    .from('.room-intro__inner > *', {
      y: 18,
      opacity: 0,
      duration: 0.55,
      stagger: 0.1,
      ease: 'power2.out',
    })
    .to(roomIntro, {
      opacity: 0,
      duration: 0.75,
      delay: 0.75,
      ease: 'power2.inOut',
      onComplete: () => {
        roomIntro.style.display = 'none';
      },
    });
}

// -------------------- 3D Curved Gallery (Entry 01) --------------------
const galleryCtrl = initGallery3D({
  onEnterRoom: () => {
    galleryCtrl.setActive(false);
    roomView.hidden = false;
    setZoom(0, true);
    if (!prefersReducedMotion) {
      gsap.fromTo(roomView, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'power2.out' });
    }
  },
});

backToGalleryBtn.addEventListener('click', () => {
  closeCorner();
  setZoom(0, true);
  roomView.hidden = true;
  galleryCtrl.setActive(true);
});

// -------------------- Subtle Body & Head Motion (Static Original Eyes) --------------------
let targetHeadYaw = 0;
let targetHeadPitch = 0;
let curHeadYaw = 0;
let curHeadPitch = 0;
let lastPointerAt = 0;

if (!prefersReducedMotion && characterRig) {
  window.addEventListener('pointermove', (e) => {
    if (roomView.hidden) return;
    lastPointerAt = performance.now();
    if (zoomProgress > 0.35) {
      targetHeadYaw = 0;
      targetHeadPitch = 0;
      return;
    }
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    targetHeadYaw = nx * 6.5;
    targetHeadPitch = -ny * 3.8;
  });

  gsap.ticker.add(() => {
    if (roomView.hidden) return;
    const now = performance.now();
    const isIdle = now - lastPointerAt > 1800;
    const t = now * 0.001;

    const idleYaw = isIdle && zoomProgress <= 0.35 ? Math.sin(t * 0.75) * 2.2 : 0;
    const idlePitch = isIdle && zoomProgress <= 0.35 ? Math.cos(t * 0.55) * 1.2 : 0;
    const breathY = zoomProgress <= 0.35 ? Math.sin(t * 1.35) * 1.8 : 0;

    const goalYaw = zoomProgress > 0.35 ? 0 : (isIdle ? idleYaw : targetHeadYaw);
    const goalPitch = zoomProgress > 0.35 ? 0 : (isIdle ? idlePitch : targetHeadPitch);

    curHeadYaw += (goalYaw - curHeadYaw) * 0.065;
    curHeadPitch += (goalPitch - curHeadPitch) * 0.065;

    if (zoomProgress > 0.35 && Math.abs(curHeadYaw) < 0.03 && Math.abs(curHeadPitch) < 0.03) {
      if (characterRig.style.transform !== 'none') {
        characterRig.style.transform = 'none';
      }
      return;
    }

    characterRig.style.transform = `rotateY(${curHeadYaw.toFixed(2)}deg) rotateX(${curHeadPitch.toFixed(2)}deg) translate3d(${(curHeadYaw * 0.75).toFixed(1)}px, ${(breathY - curHeadPitch * 0.5).toFixed(1)}px, 0)`;
  });
}

// -------------------- Scroll / Click Zoom Into Laptop --------------------
let zoomProgress = 0;
let targetZoom = 0;
let isZoomedIn = false;
let zoomTween = null;

const sequenceTimers = [];
let idleHelloTimer = null;
const HELLO_TEXT = "Guess Who's Behind the Portfolio?";
const TYPED_NAME = 'Sandra.';

function stopIdleHelloLoop() {
  if (idleHelloTimer) {
    clearTimeout(idleHelloTimer);
    idleHelloTimer = null;
  }
  if (laptopHelloText) laptopHelloText.textContent = HELLO_TEXT;
  if (laptopHelloCursor) laptopHelloCursor.hidden = true;
}

function startIdleHelloLoop() {
  stopIdleHelloLoop();
  if (!laptopHelloText || !laptopHelloCursor || prefersReducedMotion || targetZoom > 0) return;

  laptopHelloCursor.hidden = false;
  let count = 0;
  let deleting = false;

  function tick() {
    if (targetZoom > 0 || roomView.hidden) return;
    if (!deleting) {
      count += 1;
      laptopHelloText.textContent = HELLO_TEXT.slice(0, count);
      if (count >= HELLO_TEXT.length) {
        deleting = true;
        idleHelloTimer = setTimeout(tick, 1400);
      } else {
        idleHelloTimer = setTimeout(tick, 85);
      }
    } else {
      count -= 1;
      laptopHelloText.textContent = HELLO_TEXT.slice(0, count);
      if (count <= 0) {
        deleting = false;
        idleHelloTimer = setTimeout(tick, 420);
      } else {
        idleHelloTimer = setTimeout(tick, 42);
      }
    }
  }

  laptopHelloText.textContent = '';
  idleHelloTimer = setTimeout(tick, 280);
}

function clearSequenceTimers() {
  while (sequenceTimers.length) {
    clearTimeout(sequenceTimers.pop());
  }
}

function scheduleSeq(fn, delay) {
  const id = setTimeout(fn, delay);
  sequenceTimers.push(id);
  return id;
}

function finishQuestionThenPeel(onReady) {
  if (!laptopHelloText || !laptopHelloCursor || prefersReducedMotion) {
    stopIdleHelloLoop();
    onReady();
    return;
  }
  if (idleHelloTimer) {
    clearTimeout(idleHelloTimer);
    idleHelloTimer = null;
  }
  const current = laptopHelloText.textContent || '';
  if (current === HELLO_TEXT) {
    laptopHelloCursor.hidden = true;
    onReady();
    return;
  }
  let count = current.length;
  laptopHelloCursor.hidden = false;
  function completeStep() {
    if (targetZoom === 0) return;
    count += 1;
    laptopHelloText.textContent = HELLO_TEXT.slice(0, count);
    if (count < HELLO_TEXT.length) {
      scheduleSeq(completeStep, 24);
    } else {
      scheduleSeq(() => {
        laptopHelloCursor.hidden = true;
        onReady();
      }, 220);
    }
  }
  scheduleSeq(completeStep, 24);
}

let exitOuterTl = null;

function showEndCardNow() {
  if (exitOuterTl) {
    exitOuterTl.kill();
    exitOuterTl = null;
  }
  if (cozyExitSkipBtn) cozyExitSkipBtn.hidden = true;
  if (laptopActiveScreen) {
    laptopActiveScreen.hidden = true;
    gsap.set(laptopActiveScreen, { clearProps: 'all' });
  }
  if (laptopMount) gsap.set(laptopMount, { clearProps: 'all' });
  cozyRoomCtrl.reset();
  zoomProgress = 0;
  isZoomedIn = false;
  applyZoomVisuals(0);

  if (cozyEndCard) {
    cozyEndCard.hidden = false;
    if (!prefersReducedMotion) {
      gsap.fromTo(cozyEndCard, { opacity: 0 }, { opacity: 1, duration: 0.38, ease: 'power2.out' });
    } else {
      gsap.set(cozyEndCard, { opacity: 1 });
    }
    cozyVisitAgainBtn?.focus({ preventScroll: true });
  }
}

const floatingWorldCtrl = initSandraFolderOs(floatingWorld);
const cozyRoomCtrl = initCozyStudioRoom(cozyRoomEl, {
  prefersReducedMotion,
  onExitStart: () => {
    if (cozyExitSkipBtn) cozyExitSkipBtn.hidden = false;
  },
  onExitZoomOut: () => {
    if (prefersReducedMotion || !laptopActiveScreen || !laptopScreenSurface) {
      showEndCardNow();
      return;
    }

    const r = laptopScreenSurface.getBoundingClientRect();
    if (exitOuterTl) exitOuterTl.kill();

    exitOuterTl = gsap.timeline({
      onComplete: () => {
        exitOuterTl = null;
      },
    });

    exitOuterTl
      .to(laptopActiveScreen, {
        left: r.left,
        top: r.top,
        width: r.width,
        height: r.height,
        borderRadius: '6px',
        duration: 0.65,
        ease: 'power3.inOut',
        onComplete: () => {
          cozyRoomCtrl.reset();
          laptopActiveScreen.hidden = true;
          gsap.set(laptopActiveScreen, { clearProps: 'all' });
          zoomProgress = 0;
          isZoomedIn = false;
          applyZoomVisuals(0);
        },
      })
      .to(laptopMount, {
        transformOrigin: '50% 100%',
        rotateX: -78,
        scaleY: 0.22,
        opacity: 0.65,
        duration: 0.42,
        ease: 'power2.in',
      })
      .add(() => {
        if (cozyExitSkipBtn) cozyExitSkipBtn.hidden = true;
        if (cozyEndCard) {
          cozyEndCard.hidden = false;
          gsap.fromTo(cozyEndCard, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' });
          cozyVisitAgainBtn?.focus({ preventScroll: true });
        }
      });
  },
  onReturnToLock: () => {
    if (!laptopScreenContent) return;
    swipeUnlocked = false;
    setPushProgressState(0);
    if (startPowerBtn) {
      gsap.set(startPowerBtn, { x: 0 });
      startPowerBtn.setAttribute('aria-valuenow', '0');
    }
    if (swipeMiniPusher) gsap.set(swipeMiniPusher, { x: 0 });
    if (swipeUnlockLabel) swipeUnlockLabel.style.opacity = '1';
    if (pusherBubble) pusherBubble.textContent = 'Help me push!';
    updateLockClock();
    if (!lockClockTimer) {
      lockClockTimer = setInterval(updateLockClock, 15000);
    }

    laptopScreenContent.hidden = false;
    if (prefersReducedMotion) {
      gsap.set(laptopScreenContent, { yPercent: 0, opacity: 1, scale: 1 });
      cozyRoomCtrl.reset();
      startPowerBtn?.focus({ preventScroll: true });
      return;
    }

    gsap.fromTo(
      laptopScreenContent,
      { yPercent: -100, opacity: 1, scale: 1 },
      {
        yPercent: 0,
        duration: 0.6,
        ease: 'power3.out',
        onComplete: () => {
          cozyRoomCtrl.reset();
          startPowerBtn?.focus({ preventScroll: true });
        },
      }
    );
  },
});
let bootTimeline = null;
let lockClockTimer = null;

function updateLockClock() {
  const now = new Date();
  if (lockClock) {
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    lockClock.textContent = `${hh}:${mm}`;
  }
  if (lockDate) {
    lockDate.textContent = now.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    });
  }
}

function resetLaptopScreenState() {
  clearSequenceTimers();
  if (bootTimeline) {
    bootTimeline.kill();
    bootTimeline = null;
  }
  if (lockClockTimer) {
    clearInterval(lockClockTimer);
    lockClockTimer = null;
  }
  if (laptopScreenContent) {
    laptopScreenContent.hidden = false;
    gsap.set(laptopScreenContent, { opacity: 0, y: 0, yPercent: 0 });
  }
  if (activeHelloText) {
    activeHelloText.hidden = true;
    gsap.set(activeHelloText, { opacity: 0, y: 12 });
  }
  if (laptopTypedText) laptopTypedText.textContent = '';
  if (laptopCursor) laptopCursor.hidden = true;
  if (bootStage) bootStage.hidden = true;
  if (glowLine) gsap.set(glowLine, { scaleX: 0, opacity: 1 });
  if (powerBootWrap) {
    powerBootWrap.hidden = true;
    gsap.set(powerBootWrap, { scale: 1, opacity: 1 });
  }
  if (startPowerBtn) {
    gsap.set(startPowerBtn, { x: 0 });
    startPowerBtn.setAttribute('aria-valuenow', '0');
  }
  if (swipeMiniPusher) gsap.set(swipeMiniPusher, { x: 0 });
  if (swipeUnlockTrack) swipeUnlockTrack.dataset.pushState = 'resting';
  if (pusherBubble) pusherBubble.textContent = 'Help me push!';
  if (swipeUnlockLabel) swipeUnlockLabel.style.opacity = '1';
  if (laptopActiveScreen) {
    laptopActiveScreen.hidden = true;
    gsap.set(laptopActiveScreen, { clearProps: 'all' });
  }
  if (laptopMount) gsap.set(laptopMount, { clearProps: 'all' });
  if (cozyExitSkipBtn) cozyExitSkipBtn.hidden = true;
  if (cozyEndCard) cozyEndCard.hidden = true;
  floatingWorldCtrl.reset();
  cozyRoomCtrl.reset();
}

cozyExitSkipBtn?.addEventListener('click', () => {
  showEndCardNow();
});

cozyVisitAgainBtn?.addEventListener('click', () => {
  if (cozyEndCard) cozyEndCard.hidden = true;
  if (laptopMount) gsap.set(laptopMount, { clearProps: 'all' });
  zoomProgress = 1;
  isZoomedIn = true;
  applyZoomVisuals(1);
  syncActiveScreenRect();
  if (laptopActiveScreen) laptopActiveScreen.hidden = false;
  if (laptopScreenContent) {
    laptopScreenContent.hidden = false;
    gsap.set(laptopScreenContent, { opacity: 1, y: 0, yPercent: 0, scale: 1 });
  }
  swipeUnlocked = false;
  setPushProgressState(0);
  if (startPowerBtn) {
    gsap.set(startPowerBtn, { x: 0 });
    startPowerBtn.setAttribute('aria-valuenow', '0');
  }
  if (swipeMiniPusher) gsap.set(swipeMiniPusher, { x: 0 });
  if (swipeUnlockLabel) swipeUnlockLabel.style.opacity = '1';
  if (pusherBubble) pusherBubble.textContent = 'Help me push!';
  updateLockClock();
  if (!lockClockTimer) {
    lockClockTimer = setInterval(updateLockClock, 1000);
  }
  startPowerBtn?.focus({ preventScroll: true });
});

function syncActiveScreenRect() {
  if (!laptopActiveScreen) return;
  laptopActiveScreen.style.left = '0px';
  laptopActiveScreen.style.top = '0px';
  laptopActiveScreen.style.width = `${window.innerWidth}px`;
  laptopActiveScreen.style.height = `${window.innerHeight}px`;
}

window.addEventListener('resize', () => {
  if (isZoomedIn && laptopActiveScreen && !laptopActiveScreen.hidden) {
    syncActiveScreenRect();
  }
});

function runState2Entrance() {
  if (!laptopScreenContent || !activeHelloText || !laptopTypedText || !laptopCursor) return;

  updateLockClock();
  lockClockTimer = setInterval(updateLockClock, 1000);

  if (prefersReducedMotion) {
    gsap.set(laptopScreenContent, { opacity: 1 });
    activeHelloText.hidden = false;
    gsap.set(activeHelloText, { opacity: 1, y: 0 });
    laptopTypedText.textContent = TYPED_NAME;
    if (bootStage) bootStage.hidden = false;
    if (powerBootWrap) powerBootWrap.hidden = false;
    return;
  }

  gsap.to(laptopScreenContent, { opacity: 1, duration: 0.35, ease: 'power2.out' });

  // Reveal "Hi," then type "Sandra."
  activeHelloText.hidden = false;
  gsap.fromTo(activeHelloText, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' });

  scheduleSeq(() => {
    if (!isZoomedIn) return;
    laptopCursor.hidden = false;
    let idx = 0;

    function typeNext() {
      if (!isZoomedIn) return;
      if (idx < TYPED_NAME.length) {
        idx += 1;
        laptopTypedText.textContent = TYPED_NAME.slice(0, idx);
        scheduleSeq(typeNext, 95);
        return;
      }

      // Fine line draws under "Sandra.", shrinks to center, and reveals restrained power-button cue
      scheduleSeq(() => {
        if (!isZoomedIn) return;
        laptopCursor.hidden = true;
        if (!bootStage || !glowLine || !powerBootWrap) return;
        bootStage.hidden = false;

        bootTimeline = gsap.timeline({
          onComplete: () => {
            bootTimeline = null;
          },
        });
        bootTimeline
          .fromTo(glowLine, { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.85, ease: 'power2.out' })
          .to(glowLine, { scaleX: 0, duration: 0.55, delay: 0.15, ease: 'power2.inOut' })
          .set(glowLine, { opacity: 0 })
          .set(powerBootWrap, { hidden: false })
          .fromTo(
            powerBootWrap,
            { scale: 0.4, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.5)' }
          );
      }, 650);
    }

    scheduleSeq(typeNext, 260);
  }, 380);
}

function peelScreenOut() {
  if (!laptopActiveScreen || !laptopScreenSurface) return;
  resetLaptopScreenState();

  if (prefersReducedMotion) {
    syncActiveScreenRect();
    laptopActiveScreen.hidden = false;
    runState2Entrance();
    return;
  }

  const r = laptopScreenSurface.getBoundingClientRect();
  laptopActiveScreen.hidden = false;
  gsap.set(laptopActiveScreen, {
    left: r.left,
    top: r.top,
    width: r.width,
    height: r.height,
    borderRadius: '6px',
    boxShadow: '0 28px 70px rgba(15, 8, 24, 0.52)',
  });

  // Lift slightly off the laptop bezel, then unfold smoothly to fill the whole page
  zoomTween = gsap
    .timeline({
      onComplete: () => {
        zoomTween = null;
        runState2Entrance();
      },
    })
    .to(laptopActiveScreen, {
      y: -12,
      scale: 1.03,
      duration: 0.28,
      ease: 'power2.out',
    })
    .to(laptopActiveScreen, {
      left: 0,
      top: 0,
      width: window.innerWidth,
      height: window.innerHeight,
      y: 0,
      scale: 1,
      borderRadius: '0px',
      boxShadow: 'none',
      duration: 0.95,
      ease: 'power3.inOut',
    });
}

function applyZoomVisuals(z) {
  zoomProgress = Math.max(0, Math.min(1, z));
  if (studioTop) {
    const hideTop = zoomProgress > 0.5;
    studioTop.hidden = hideTop;
    studioTop.style.opacity = hideTop ? '0' : '1';
    studioTop.style.pointerEvents = hideTop ? 'none' : 'auto';
  }
  if (zoomOutBtn) {
    zoomOutBtn.hidden = zoomProgress < 0.85;
  }
}

function setZoom(val, instant = false) {
  const next = Math.max(0, Math.min(1, val));
  if (zoomTween) {
    zoomTween.kill();
    zoomTween = null;
  }
  targetZoom = next;

  if (next === 0) {
    zoomProgress = 0;
    isZoomedIn = false;
    applyZoomVisuals(0);
    resetLaptopScreenState();
    startIdleHelloLoop();
    return;
  }

  if (instant || prefersReducedMotion) {
    stopIdleHelloLoop();
    zoomProgress = 1;
    isZoomedIn = true;
    applyZoomVisuals(1);
    syncActiveScreenRect();
    if (laptopActiveScreen) laptopActiveScreen.hidden = false;
    runState2Entrance();
    return;
  }

  finishQuestionThenPeel(() => {
    if (targetZoom !== 1) return;
    zoomProgress = 1;
    isZoomedIn = true;
    applyZoomVisuals(1);
    peelScreenOut();
  });
}

// State 2 -> Portal opens & camera dives into the Floating World
let swipeUnlocked = false;

function setPushProgressState(pct) {
  if (!swipeUnlockTrack) return;
  if (pct <= 0) {
    swipeUnlockTrack.dataset.pushState = 'resting';
    if (pusherBubble) pusherBubble.textContent = 'Help me push!';
  } else if (pct < 40) {
    swipeUnlockTrack.dataset.pushState = 'push-1';
  } else if (pct < 80) {
    swipeUnlockTrack.dataset.pushState = 'push-2';
  } else if (pct < 100) {
    swipeUnlockTrack.dataset.pushState = 'push-3';
  } else {
    swipeUnlockTrack.dataset.pushState = 'celebrate';
    if (pusherBubble) pusherBubble.textContent = 'Yay!';
  }
}

function triggerSwipeUnlock(fromDrag = false) {
  if (swipeUnlocked || !isZoomedIn || !laptopScreenContent || !floatingWorld) return;
  swipeUnlocked = true;

  if (lockClockTimer) {
    clearInterval(lockClockTimer);
    lockClockTimer = null;
  }

  const maxX = swipeUnlockTrack
    ? Math.max(0, swipeUnlockTrack.clientWidth - startPowerBtn.offsetLeft - startPowerBtn.offsetWidth - 8)
    : 240;

  if (prefersReducedMotion) {
    laptopScreenContent.hidden = true;
    cozyRoomCtrl.open();
    return;
  }

  const finalizeUnlock = () => {
    setPushProgressState(100);
    if (swipeUnlockLabel) swipeUnlockLabel.style.opacity = '0';

    // Reveal the cozy studio room underneath, then slide the lock screen up
    cozyRoomCtrl.open();

    gsap.to(laptopScreenContent, {
      yPercent: -100,
      duration: 0.65,
      delay: 0.42,
      ease: 'power3.inOut',
      onComplete: () => {
        swipeUnlocked = false;
        setPushProgressState(0);
        if (swipeMiniPusher) gsap.set(swipeMiniPusher, { x: 0 });
        gsap.set(startPowerBtn, { x: 0 });
        gsap.set(laptopScreenContent, { yPercent: 0, scale: 1 });
        laptopScreenContent.hidden = true;
      },
    });
  };

  if (fromDrag) {
    gsap.to([startPowerBtn, swipeMiniPusher], {
      x: maxX,
      duration: 0.16,
      ease: 'power2.out',
      onComplete: finalizeUnlock,
    });
    return;
  }

  // Click / Enter / Swipe-up: animate mini Sandra pushing through all effort stages
  const animState = { x: 0 };
  gsap.to(animState, {
    x: maxX,
    duration: 0.65,
    ease: 'power1.inOut',
    onUpdate: () => {
      gsap.set([startPowerBtn, swipeMiniPusher], { x: animState.x });
      const pct = Math.min(99, Math.max(1, Math.round((animState.x / maxX) * 100)));
      startPowerBtn.setAttribute('aria-valuenow', String(pct));
      setPushProgressState(pct);
      if (swipeUnlockLabel) swipeUnlockLabel.style.opacity = String(Math.max(0, 1 - animState.x / (maxX * 0.65)));
    },
    onComplete: finalizeUnlock,
  });
}

// Support swiping up anywhere on the lock screen as well as dragging/clicking/Enter on the pill
if (laptopScreenContent) {
  let lockTouchStartY = 0;
  let lockSwiping = false;
  laptopScreenContent.addEventListener('pointerdown', (e) => {
    if (!isZoomedIn || swipeUnlocked || e.target.closest('#startPowerBtn')) return;
    lockSwiping = true;
    lockTouchStartY = e.clientY;
  });
  laptopScreenContent.addEventListener('pointerup', (e) => {
    if (!lockSwiping) return;
    lockSwiping = false;
    if (lockTouchStartY - e.clientY > 36) triggerSwipeUnlock();
  });
  laptopScreenContent.addEventListener('pointercancel', () => {
    lockSwiping = false;
  });
}

if (startPowerBtn && swipeUnlockTrack) {
  let dragging = false;
  let startX = 0;
  let currentX = 0;
  let moved = false;

  const getMaxX = () =>
    Math.max(1, swipeUnlockTrack.clientWidth - startPowerBtn.offsetLeft - startPowerBtn.offsetWidth - 8);

  let stumbleTimer = null;

  startPowerBtn.addEventListener('pointerdown', (e) => {
    if (!isZoomedIn || swipeUnlocked) return;
    e.stopPropagation();
    if (stumbleTimer) {
      clearTimeout(stumbleTimer);
      stumbleTimer = null;
    }
    dragging = true;
    moved = false;
    startX = e.clientX - currentX;
    startPowerBtn.setPointerCapture(e.pointerId);
  });

  startPowerBtn.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const maxX = getMaxX();
    const nextX = Math.max(0, Math.min(maxX, e.clientX - startX));
    if (Math.abs(nextX - currentX) > 4) moved = true;
    currentX = nextX;
    gsap.set([startPowerBtn, swipeMiniPusher], { x: currentX });
    const pct = Math.round((currentX / maxX) * 100);
    startPowerBtn.setAttribute('aria-valuenow', String(pct));
    setPushProgressState(pct);
    if (swipeUnlockLabel) swipeUnlockLabel.style.opacity = String(Math.max(0, 1 - currentX / (maxX * 0.65)));
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    const maxX = getMaxX();
    if (currentX >= maxX * 0.85) {
      currentX = 0;
      triggerSwipeUnlock(true);
    } else {
      const wasDragged = moved && currentX > 6;
      currentX = 0;
      startPowerBtn.setAttribute('aria-valuenow', '0');
      gsap.to([startPowerBtn, swipeMiniPusher], { x: 0, duration: 0.3, ease: 'power2.out' });
      if (swipeUnlockLabel) swipeUnlockLabel.style.opacity = '1';

      if (wasDragged && !prefersReducedMotion) {
        swipeUnlockTrack.dataset.pushState = 'stumble';
        stumbleTimer = setTimeout(() => {
          swipeUnlockTrack.dataset.pushState = 'giggle';
          stumbleTimer = setTimeout(() => {
            setPushProgressState(0);
          }, 550);
        }, 320);
      } else {
        setPushProgressState(0);
      }
    }
  };

  startPowerBtn.addEventListener('pointerup', endDrag);
  startPowerBtn.addEventListener('pointercancel', endDrag);

  startPowerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!moved) triggerSwipeUnlock();
  });

  startPowerBtn.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerSwipeUnlock();
    }
  });
}

// Smooth wheel zoom in/out on the 3D stage (disabled while reading inside #sandraWindow)
const sandraWindowEl = document.getElementById('sandraWindow');
roomView.addEventListener(
  'wheel',
  (e) => {
    if (roomView.hidden || !cornerModal.hidden) return;
    if (sandraWindowEl && !sandraWindowEl.hidden) return;
    if (isZoomedIn && targetZoom >= 1 && e.deltaY > 0) return;

    e.preventDefault();
    if (e.deltaY > 8 && targetZoom < 1) {
      setZoom(1);
    } else if (e.deltaY < -6 && targetZoom > 0) {
      setZoom(0);
    }
  },
  { passive: false }
);

laptopTrigger?.addEventListener('click', () => {
  if (targetZoom < 1) setZoom(1);
});
zoomToggleBtn?.addEventListener('click', () => setZoom(zoomProgress > 0.5 ? 0 : 1));
zoomOutBtn?.addEventListener('click', () => setZoom(0));

// -------------------- Shared Section Content Renderer --------------------
function initCompareSlider(sliderEl) {
  const sketchLayer = sliderEl.querySelector('.compare-layer--sketch');
  const divider = sliderEl.querySelector('.compare-divider');
  const leftTag = sliderEl.querySelector('.compare-tag--left');
  const rightTag = sliderEl.querySelector('.compare-tag--right');
  let current = 44;
  let dragging = false;

  function apply(val) {
    const clamped = Math.max(2, Math.min(98, val));
    current = clamped;
    sketchLayer.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    divider.style.left = `${clamped}%`;
    sliderEl.setAttribute('aria-valuenow', String(Math.round(clamped)));
    if (leftTag) leftTag.style.opacity = clamped < 24 ? '0' : '1';
    if (rightTag) rightTag.style.opacity = clamped > 76 ? '0' : '1';
  }

  function updateFromX(clientX) {
    const rect = sliderEl.getBoundingClientRect();
    if (!rect.width) return;
    apply(((clientX - rect.left) / rect.width) * 100);
  }

  apply(44);

  sliderEl.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    dragging = true;
    sliderEl.setPointerCapture(e.pointerId);
    updateFromX(e.clientX);
  });
  sliderEl.addEventListener('pointermove', (e) => {
    if (dragging) updateFromX(e.clientX);
  });
  sliderEl.addEventListener('pointerup', () => (dragging = false));
  sliderEl.addEventListener('pointercancel', () => (dragging = false));
  sliderEl.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      apply(current - 6);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      apply(current + 6);
    }
  });
}

function getSectionMarkup(key) {
  if (key === 'about') {
    return {
      kicker: '00 / ABOUT ME',
      heading: 'SANDRA MARIAM LUKOSE.',
      html: `
        <div class="about-panel">
          <figure class="about-panel__frame">
            <img src="./images/me-cutout.png" alt="Sandra Mariam Lukose portrait" />
            <figcaption class="about-panel__cap">PURSUING MCA &middot; WEB DEVELOPER</figcaption>
          </figure>
          <div>
            <p class="project-panel__desc">
              Pursuing MCA &middot; Web Developer &middot; Aspiring AI Engineer. Building thoughtful web experiences where clear structure meets expressive visual craft.
            </p>
            <div class="about-stats">
              <div class="about-stat"><strong>3+</strong><span>Years of BCA academic journey</span></div>
              <div class="about-stat"><strong>5+</strong><span>Programming languages explored</span></div>
              <div class="about-stat"><strong>1</strong><span>Academic project developed</span></div>
            </div>
          </div>
        </div>`,
    };
  }
  if (key === 'projects') {
    const proj = PROJECTS.notesharing;
    return {
      kicker: `01 / ${proj.type} · ${proj.year}`,
      heading: proj.title.toUpperCase(),
      html: `
        <p class="project-panel__desc">${proj.description} Drag across the frame to compare the early sketch and final product.</p>
        <div class="compare-slider" role="slider" tabindex="0" aria-label="Compare sketch and final product" aria-valuemin="0" aria-valuemax="100" aria-valuenow="44">
          <div class="compare-layer compare-layer--live">${proj.liveSvg}</div>
          <div class="compare-layer compare-layer--sketch">${proj.sketchSvg}</div>
          <span class="compare-tag compare-tag--left">SKETCH</span>
          <span class="compare-tag compare-tag--right">FINAL</span>
          <div class="compare-divider" aria-hidden="true"><span class="compare-handle">&#8596;</span></div>
        </div>`,
    };
  }
  if (key === 'journey') {
    return {
      kicker: '02 / TIMELINE',
      heading: 'JOURNEY.',
      html: `
        <ol class="journey-list">
          <li class="journey-item"><span class="journey-item__year">2023</span><div><strong>Completed BCA Journey</strong><span>CGPA: 9.03 &middot; Computer applications, web development, and programming.</span></div><span class="label-mono">BCA &middot; 9.03</span></li>
          <li class="journey-item"><span class="journey-item__year">2026</span><div><strong>Pursuing MCA Journey</strong><span>Software engineering, full-stack systems, and artificial intelligence.</span></div><span class="label-mono">MCA</span></li>
          <li class="journey-item"><span class="journey-item__year">NEXT</span><div><strong>Web Developer &amp; Aspiring AI Engineer</strong><span>Bringing thoughtful interfaces together with intelligent systems.</span></div><span class="label-mono">GOAL</span></li>
        </ol>`,
    };
  }
  return {
    kicker: '03 / SAY HELLO',
    heading: 'CONTACT.',
    html: `
      <div class="contact-list">
        <a class="contact-item" href="mailto:sandralukose140@gmail.com" data-copy="sandralukose140@gmail.com">
          <span class="label-mono contact-item__label">01 / EMAIL</span><span class="contact-item__val">sandralukose140@gmail.com</span><span class="label-mono">COPY &#8599;</span>
        </a>
        <a class="contact-item" href="https://www.linkedin.com/in/sandra-lukose" target="_blank" rel="noreferrer">
          <span class="label-mono contact-item__label">02 / LINKEDIN</span><span class="contact-item__val">www.linkedin.com/in/sandra-lukose</span><span class="label-mono">OPEN &#8599;</span>
        </a>
        <a class="contact-item" href="https://github.com/SandraLukose" target="_blank" rel="noreferrer">
          <span class="label-mono contact-item__label">03 / GITHUB</span><span class="contact-item__val">https://github.com/SandraLukose</span><span class="label-mono">OPEN &#8599;</span>
        </a>
      </div>`,
  };
}

function wireDynamicContent(container) {
  const slider = container.querySelector('.compare-slider');
  if (slider) initCompareSlider(slider);
  container.querySelectorAll('[data-copy]').forEach((row) => {
    row.addEventListener('click', (e) => {
      const val = row.getAttribute('data-copy');
      if (navigator.clipboard && val) {
        e.preventDefault();
        navigator.clipboard.writeText(val).catch(() => {});
        row.classList.add('is-copied');
        setTimeout(() => row.classList.remove('is-copied'), 2000);
      }
    });
  });
}

// Laptop OS content is strictly the scrapbook typing greeting (no Online Note Sharing System)

// -------------------- Mini iPod Quick Corner Modal --------------------
const CORNER_ORDER = ['about', 'projects', 'journey', 'contact'];
let currentCornerIdx = 0;

function openCorner(cornerKey) {
  currentCornerIdx = Math.max(0, CORNER_ORDER.indexOf(cornerKey));
  const data = getSectionMarkup(cornerKey);
  modalKicker.textContent = data.kicker;
  modalHeading.textContent = data.heading;
  modalBody.innerHTML = data.html;
  wireDynamicContent(modalBody);
  cornerModal.hidden = false;
  if (!prefersReducedMotion) {
    gsap.fromTo(
      cornerModal.querySelector('.corner-modal__card'),
      { y: 20, scale: 0.97, opacity: 0 },
      { y: 0, scale: 1, opacity: 1, duration: 0.3, ease: 'power3.out' }
    );
  }
}

function closeCorner() {
  cornerModal.hidden = true;
}

document.querySelectorAll('[data-open-corner]').forEach((el) => {
  el.addEventListener('click', () => openCorner(el.getAttribute('data-open-corner')));
});

prevCornerBtn.addEventListener('click', () => {
  openCorner(CORNER_ORDER[(currentCornerIdx - 1 + CORNER_ORDER.length) % CORNER_ORDER.length]);
});

nextCornerBtn.addEventListener('click', () => {
  openCorner(CORNER_ORDER[(currentCornerIdx + 1) % CORNER_ORDER.length]);
});

document.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeCorner));

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const cozyPanel = document.getElementById('cozyPanelModal');
    if (cozyPanel && !cozyPanel.hidden) return;
    if (!cornerModal.hidden) closeCorner();
    else if (zoomProgress > 0.2) setZoom(0);
  }
});
