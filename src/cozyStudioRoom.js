import gsap from 'gsap';

/**
 * 10 Studio Sections in exact order, populated from Sandra's resume.
 * Missing links/paper titles are clearly marked with [Placeholder: ...].
 */
const STUDIO_SECTIONS = {
  about: {
    kicker: 'PICTURE FRAME · ABOUT ME',
    title: 'Hello, I’m Sandra!',
    html: `
      <div class="cozy-about-grid cozy-about-grid--photo">
        <div class="cozy-compare-wrap">
          <div
            class="cozy-compare"
            role="slider"
            tabindex="0"
            aria-label="Slide to compare original photo and sketched portrait"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow="50"
          >
            <img src="./images/me-sketch.png" alt="Sketched portrait of Sandra" class="cozy-compare__img cozy-compare__img--sketch" />
            <div class="cozy-compare__reveal">
              <img src="./images/me.jpg" alt="Original photo of Sandra" class="cozy-compare__img cozy-compare__img--orig" />
            </div>
            <span class="cozy-compare__tag cozy-compare__tag--left">ORIGINAL</span>
            <span class="cozy-compare__tag cozy-compare__tag--right">SKETCH</span>
            <div class="cozy-compare__divider" aria-hidden="true">
              <span class="cozy-compare__handle">&#8596;</span>
            </div>
          </div>
          <p class="cozy-compare__caption">Use the slider handle or &larr; &rarr; keys to compare Original &amp; Sketch</p>
        </div>

        <div class="cozy-about-copy">
          <p>
            I&rsquo;m an MCA student with a background in Computer Applications and a growing passion for technology, software development and Artificial Intelligence.
          </p>
          <p>
            My journey into technology started with curiosity about how applications work and how technology can turn ideas into practical solutions. During my undergraduate studies, I explored programming, web development, databases and various areas of computer science.
          </p>
          <p>
            I&rsquo;ve had the opportunity to work on academic and personal projects, gain exposure through professional training and participate in technical activities that have helped me grow both personally and professionally.
          </p>
          <p>
            I&rsquo;m someone who enjoys learning new things, exploring creative ideas and challenging myself to step outside my comfort zone. Currently, I&rsquo;m strengthening my programming skills and exploring the exciting possibilities of Artificial Intelligence and Machine Learning.
          </p>
          <p>
            My goal is to become an AI Engineer and contribute to building intelligent solutions that make a meaningful difference.
          </p>
          <p><strong>Still learning, always growing, and excited about what&rsquo;s ahead.</strong></p>
        </div>
      </div>
    `,
  },
  education: {
    kicker: '03 · STUDY DESK',
    title: 'Education',
    html: `
      <div class="cozy-timeline">
        <div class="cozy-timeline__item">
          <span class="cozy-timeline__year">2026 &ndash; 2028 (Expected) &middot; Currently Pursuing</span>
          <h4>Master of Computer Applications (MCA)</h4>
          <p class="cozy-timeline__place">Rajagiri College of Social Sciences &middot; MG University</p>
        </div>
        <div class="cozy-timeline__item">
          <span class="cozy-timeline__year">2023 &ndash; 2026</span>
          <h4>Bachelor of Computer Applications (BCA)</h4>
          <p class="cozy-timeline__place">SCMS School of Technology and Management</p>
          <p class="cozy-timeline__meta"><strong>Academic Recognition:</strong> Academic Topper with a CGPA of <strong>9.03</strong> (2023&ndash;2024)</p>
        </div>
      </div>
    `,
  },
  skills: {
    kicker: '04 · BOOKSHELF',
    title: 'Technical Toolkit',
    html: `
      <div class="cozy-skills-list">
        <div class="cozy-skill-group">
          <h4>Programming</h4>
          <div class="cozy-tag-row">
            <span class="cozy-tag">Python</span>
            <span class="cozy-tag">Java</span>
            <span class="cozy-tag">C</span>
            <span class="cozy-tag">C++</span>
            <span class="cozy-tag">JavaScript</span>
            <span class="cozy-tag">PHP</span>
          </div>
        </div>
        <div class="cozy-skill-group">
          <h4>Frontend &amp; Backend</h4>
          <div class="cozy-tag-row">
            <span class="cozy-tag">HTML5</span>
            <span class="cozy-tag">CSS3</span>
            <span class="cozy-tag">JavaScript</span>
            <span class="cozy-tag">PHP</span>
            <span class="cozy-tag">Node.js</span>
            <span class="cozy-tag">Express.js</span>
          </div>
        </div>
        <div class="cozy-skill-group">
          <h4>Database &amp; AI / Data Science</h4>
          <div class="cozy-tag-row">
            <span class="cozy-tag">MySQL</span>
            <span class="cozy-tag">SQL</span>
            <span class="cozy-tag">Artificial Intelligence</span>
            <span class="cozy-tag">Machine Learning</span>
            <span class="cozy-tag">Data Science Fundamentals</span>
          </div>
        </div>
        <div class="cozy-skill-group">
          <h4>Tools &amp; Core CS</h4>
          <div class="cozy-tag-row">
            <span class="cozy-tag">Git</span>
            <span class="cozy-tag">GitHub</span>
            <span class="cozy-tag">VS Code</span>
            <span class="cozy-tag">XAMPP</span>
            <span class="cozy-tag">DSA</span>
            <span class="cozy-tag">OOP</span>
            <span class="cozy-tag">DBMS</span>
            <span class="cozy-tag">OS</span>
            <span class="cozy-tag">Computer Networks</span>
          </div>
        </div>
        <div class="cozy-info-card">
          <h4>Currently Exploring</h4>
          <p>Advanced AI concepts, Machine Learning, data analytics and intelligent application development.</p>
        </div>
      </div>
    `,
  },
  projects: {
    kicker: '05 · PINBOARD',
    title: 'Projects — Things I’ve Built',
    html: `
      <p class="cozy-panel__intro">
        I enjoy transforming ideas into practical applications that solve real-world problems.
      </p>
      <div class="cozy-cards-grid cozy-cards-grid--projects">
        <article class="cozy-card">
          <img src="./images/project-saferoad.jpg" alt="SafeRoad AI-Powered Road Safety Application UI" class="cozy-card__img" />
          <h3 class="cozy-card__title">SafeRoad</h3>
          <p class="cozy-card__desc"><strong>Individual Project &middot; AI-Powered Road Safety Application</strong><br />Identifies potholes and analyses road conditions to support safer road travel.</p>
          <ul class="cozy-project-meta">
            <li><strong>Features:</strong> Image-based pothole detection, AI road risk classification (Low/Medium/High/Severe), GPS location, heatmap visualisation, public hazard reporting.</li>
            <li><strong>My Role:</strong> Individual developer.</li>
          </ul>
          <div class="cozy-tag-row">
            <span class="cozy-tag">React Native</span>
            <span class="cozy-tag">JavaScript</span>
            <span class="cozy-tag">Node.js</span>
            <span class="cozy-tag">Express.js</span>
            <span class="cozy-tag">MySQL</span>
            <span class="cozy-tag">TensorFlow</span>
            <span class="cozy-tag">Gemini API</span>
          </div>
          <a class="cozy-action-btn" href="https://github.com/SandraLukose/saferoad" target="_blank" rel="noreferrer">GitHub Repository &#8599;</a>
        </article>

        <article class="cozy-card">
          <img src="./images/project-notezy.jpg" alt="Notezy Web-Based Note Management Application UI" class="cozy-card__img" />
          <h3 class="cozy-card__title">Notezy</h3>
          <p class="cozy-card__desc"><strong>Academic Project &middot; Web-Based Note Management Application</strong><br />Helps users create, organise and manage their personal notes in one place.</p>
          <ul class="cozy-project-meta">
            <li><strong>Features:</strong> Create, edit, save and delete notes; organise personal information; database-backed persistent storage.</li>
            <li><strong>My Role:</strong> Academic project development.</li>
          </ul>
          <div class="cozy-tag-row">
            <span class="cozy-tag">HTML</span>
            <span class="cozy-tag">CSS</span>
            <span class="cozy-tag">JavaScript</span>
            <span class="cozy-tag">PHP</span>
            <span class="cozy-tag">MySQL</span>
          </div>
          <a class="cozy-action-btn" href="https://github.com/SandraLukose/notezy" target="_blank" rel="noreferrer">GitHub Repository &#8599;</a>
        </article>
      </div>
    `,
  },
  achievements: {
    kicker: '06 · TROPHY SHELF',
    title: 'Academic Achievements',
    html: `
      <div class="cozy-stack">
        <div class="cozy-award-row">
          <span class="cozy-award-icon" aria-hidden="true">&#9733;</span>
          <div>
            <h4>Academic Topper</h4>
            <p>CGPA 9.03 &middot; 2023&ndash;2024</p>
          </div>
        </div>
        <div class="cozy-award-row">
          <span class="cozy-award-icon" aria-hidden="true">&#9733;</span>
          <div>
            <h4>Project Presentation &amp; Viva Voce Recognition</h4>
            <p>Received recognition and a prize.</p>
          </div>
        </div>
        <div class="cozy-award-row">
          <span class="cozy-award-icon" aria-hidden="true">&#9733;</span>
          <div>
            <h4>MPOWER &ndash; Best Team Champions</h4>
            <p>Part of the winning team.</p>
          </div>
        </div>
      </div>
    `,
  },
  certifications: {
    kicker: '07 · CERTIFICATE WALL',
    title: 'Certifications & Development',
    html: `
      <p class="cozy-panel__intro">
        Every new skill adds to the journey. Credentials and professional development activities from my resume.
      </p>
      <div class="cozy-cards-grid">
        <article class="cozy-card">
          <img src="./images/certs/cert-fullstack-verdant.jpg" alt="Full Stack Web Development Certificate - Verdant IT Solutions" class="cozy-card__img" />
          <h3 class="cozy-card__title">Full Stack Web Development</h3>
          <p class="cozy-card__desc">Verdant IT Solutions &middot; Dec 2024</p>
          <p class="cozy-card__desc">Training in frontend and backend development (02-12-2024 to 11-12-2024).</p>
          <a class="cozy-action-btn" href="./images/certs/cert-fullstack-verdant.jpg" target="_blank" rel="noreferrer">View Certificate &#8599;</a>
        </article>
        <article class="cozy-card">
          <iframe
            src="./images/certs/cert-r-bigdata-scms.pdf#toolbar=0&navpanes=0&scrollbar=0&view=FitH"
            title="R for Big Data Processing and Analytics Certificate - SCMS"
            class="cozy-card__img"
          ></iframe>
          <h3 class="cozy-card__title">R for Big Data Processing &amp; Analytics</h3>
          <p class="cozy-card__desc">SCMS Value Added Course &middot; 2025&ndash;2026 (22 Apr 2026)</p>
          <a class="cozy-action-btn" href="./images/certs/cert-r-bigdata-scms.pdf" target="_blank" rel="noreferrer">View Certificate (PDF) &#8599;</a>
        </article>
        <article class="cozy-card">
          <img src="./images/certs/cert-zoople-aiml.jpg" alt="Data Science, AI & Machine Learning Internship Certificate - Zoople Technologies" class="cozy-card__img" />
          <h3 class="cozy-card__title">Data Science, AI &amp; Machine Learning</h3>
          <p class="cozy-card__desc">Zoople Technologies &middot; May&ndash;Jun 2025</p>
          <p class="cozy-card__desc">Internship in Data Science, AI &amp; ML (05 May 2025 to 05 June 2025).</p>
          <a class="cozy-action-btn" href="./images/certs/cert-zoople-aiml.jpg" target="_blank" rel="noreferrer">View Certificate &#8599;</a>
        </article>
        <article class="cozy-card">
          <img src="./images/certs/cert-asap-peer-learning.jpg" alt="AI & Digital Skills Peer Learning Certificate - ASAP Kerala" class="cozy-card__img" />
          <h3 class="cozy-card__title">AI &amp; Digital Skills Peer Learning</h3>
          <p class="cozy-card__desc">ASAP Kerala &middot; World Youth Skills Day 2025</p>
          <p class="cozy-card__desc">Batch Mentor &ndash; CIRCLE CAMPAIGN peer-learning session.</p>
          <a class="cozy-action-btn" href="./images/certs/cert-asap-peer-learning.jpg" target="_blank" rel="noreferrer">View Certificate &#8599;</a>
        </article>
        <article class="cozy-card">
          <img src="./images/certs/cert-ncaics-2026.jpg" alt="National Conference Paper Presentation Certificate - NCAICS DiST 2026" class="cozy-card__img" />
          <h3 class="cozy-card__title">National Conference Paper Presentation</h3>
          <p class="cozy-card__desc">NCAICS 2026 &middot; DiST &middot; 17 Feb 2026</p>
          <p class="cozy-card__desc"><em>&ldquo;A Review on Comparative Analysis of Feature Selection Techniques Using Information Gain, Sparsity Adjusted Information Gain&rdquo;</em></p>
          <a class="cozy-action-btn" href="./images/certs/cert-ncaics-2026.jpg" target="_blank" rel="noreferrer">View Certificate &#8599;</a>
        </article>
      </div>
    `,
  },
  experience: {
    kicker: '08 · PHOTO STRING',
    title: 'Leadership & Experience',
    html: `
      <div class="cozy-stack">
        <div class="cozy-info-card">
          <h4>2025 &middot; Data Science, AI and Machine Learning Internship &mdash; Zoople Technologies</h4>
          <p>Practical exposure to Data Science fundamentals, Artificial Intelligence concepts, and Machine Learning fundamentals.</p>
        </div>
        <div class="cozy-two-col">
          <div class="cozy-info-card">
            <h4>Leadership &amp; Coordination</h4>
            <ul class="cozy-list">
              <li><strong>Invitation Coordinator</strong> &ndash; AROHA UG</li>
              <li><strong>Batch Coordinator</strong> &ndash; ASAP Circle Camp</li>
            </ul>
          </div>
          <div class="cozy-info-card">
            <h4>Events &amp; Volunteering</h4>
            <ul class="cozy-list">
              <li><strong>Technical Event Host</strong> &ndash; On-stage coordination</li>
              <li><strong>National Service Scheme (NSS)</strong> &ndash; 2023&ndash;2025</li>
            </ul>
          </div>
        </div>
        <div class="cozy-info-card">
          <h4>Moments &amp; Photos</h4>
          <div class="cozy-photo-grid">
            <img src="./images/memories/moment-01.jpg" alt="Graduation celebration with friends" class="cozy-random-photo" />
            <img src="./images/memories/moment-02.jpg" alt="Workshop group photo" class="cozy-random-photo" />
            <img src="./images/memories/moment-03.jpg" alt="Team SHVASA group photo" class="cozy-random-photo" />
          </div>
        </div>
      </div>
    `,
  },
};

export function initCozyStudioRoom(rootEl, { prefersReducedMotion = false, onReturnToLock = null, onExitStart = null, onExitZoomOut = null } = {}) {
  if (!rootEl) {
    return { open: () => {}, reset: () => {} };
  }

  const viewport = rootEl.querySelector('#cozyViewport');
  const world = rootEl.querySelector('#cozyRoomWorld');
  const walker = rootEl.querySelector('#cozyWalker');
  const walkerBubble = rootEl.querySelector('#cozyWalkerBubble');
  const navBtns = Array.from(rootEl.querySelectorAll('[data-jump-section]'));
  const stations = Array.from(rootEl.querySelectorAll('[data-cozy-section]'));
  const windowReturnBtn = rootEl.querySelector('#cozyWindowReturn');
  const dimVeil = rootEl.querySelector('#cozyDimVeil');
  const themeToggleBtn = rootEl.querySelector('#cozyThemeToggle');
  const panelModal = rootEl.querySelector('#cozyPanelModal');
  const panelKicker = rootEl.querySelector('#cozyPanelKicker');
  const panelTitle = rootEl.querySelector('#cozyPanelTitle');
  const panelBody = rootEl.querySelector('#cozyPanelBody');
  const panelCloseBtn = rootEl.querySelector('#cozyPanelClose');
  const panelCloseTriggers = Array.from(rootEl.querySelectorAll('[data-close-cozy-panel]'));

  let isOpen = false;
  let isPanelOpen = false;
  let isExiting = false;
  let exitStudioTl = null;
  let scrollX = 0;
  let lastScrollX = 0;
  let targetX = 0;
  let walkerX = 140;
  let lastWalkerX = 140;
  let povBobPhase = 0;
  let rafId = null;
  let bubbleTimer = null;
  const keysHeld = { left: false, right: false };

  const getMaxScroll = () => {
    if (!viewport || !world) return 0;
    return Math.max(0, world.offsetWidth - viewport.clientWidth);
  };

  const clampScroll = (x) => Math.max(0, Math.min(getMaxScroll(), x));
  const getStationCenterWorldX = (stationEl) => stationEl.offsetLeft + stationEl.offsetWidth * 0.5;

  const updateActiveNav = () => {
    if (!viewport || stations.length === 0) return;
    const viewCenter = scrollX + viewport.clientWidth * 0.5;
    let closestId = stations[0].dataset.cozySection;
    let closestDist = Infinity;

    for (const st of stations) {
      const dist = Math.abs(getStationCenterWorldX(st) - viewCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestId = st.dataset.cozySection;
      }
    }

    navBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.jumpSection === closestId);
    });
  };

  const renderPositions = () => {
    if (!world || !viewport) return;
    const isCharPov = rootEl.dataset.pov === 'character';
    const scrollVel = scrollX - lastScrollX;
    lastScrollX = scrollX;

    if (isCharPov && !isPanelOpen) {
      let bobY = 0;
      let leanDeg = 0;
      if (!prefersReducedMotion && Math.abs(scrollVel) > 0.25) {
        povBobPhase += Math.min(0.45, Math.abs(scrollVel) * 0.045);
        bobY = Math.sin(povBobPhase) * 4.5;
        leanDeg = Math.max(-2.2, Math.min(2.2, -scrollVel * 0.09));
      } else {
        povBobPhase = 0;
      }
      world.style.transform = `translate3d(${-scrollX.toFixed(2)}px, ${bobY.toFixed(2)}px, 65px) rotateY(${leanDeg.toFixed(2)}deg)`;
    } else {
      world.style.transform = `translate3d(${-scrollX.toFixed(2)}px, 0, 0)`;
    }

    const maxScroll = Math.max(1, getMaxScroll());
    const progress = scrollX / maxScroll;
    const minWalk = 140;
    const maxWalk = Math.max(minWalk + 120, world.offsetWidth - 200);
    const desiredWalkerX = minWalk + progress * (maxWalk - minWalk);

    walkerX += (desiredWalkerX - walkerX) * 0.22;

    if (walker) {
      walker.style.transform = `translate3d(${walkerX.toFixed(2)}px, 0, 0)`;
      const speed = walkerX - lastWalkerX;
      if (Math.abs(speed) > 0.25 && !prefersReducedMotion) {
        walker.classList.add('is-walking');
        walker.dataset.facing = speed >= 0 ? 'right' : 'left';
      } else {
        walker.classList.remove('is-walking');
      }
    }
    lastWalkerX = walkerX;
    updateActiveNav();
  };

  const tick = () => {
    if (!isOpen) {
      rafId = null;
      return;
    }
    if (!isPanelOpen) {
      const step = 15;
      if (keysHeld.left) targetX = clampScroll(targetX - step);
      if (keysHeld.right) targetX = clampScroll(targetX + step);
    }

    if (prefersReducedMotion) {
      scrollX = targetX;
    } else {
      scrollX += (targetX - scrollX) * 0.14;
      if (Math.abs(targetX - scrollX) < 0.2) scrollX = targetX;
    }

    renderPositions();
    rafId = requestAnimationFrame(tick);
  };

  const startLoop = () => {
    if (!rafId) rafId = requestAnimationFrame(tick);
  };

  const stopLoop = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const jumpToSection = (sectionId) => {
    const stationEl = stations.find((el) => el.dataset.cozySection === sectionId);
    if (!stationEl || !viewport) return;
    targetX = clampScroll(getStationCenterWorldX(stationEl) - viewport.clientWidth * 0.5);
  };

  const wirePanelInteractions = () => {
    if (!panelBody) return;

    // Original vs Sketch photo comparison slider
    const compare = panelBody.querySelector('.cozy-compare');
    if (compare) {
      const reveal = compare.querySelector('.cozy-compare__reveal');
      const divider = compare.querySelector('.cozy-compare__divider');
      let pct = 50;
      const setSplit = (nextPct) => {
        pct = Math.max(0, Math.min(100, nextPct));
        if (reveal) reveal.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
        if (divider) divider.style.left = `${pct}%`;
        compare.setAttribute('aria-valuenow', String(Math.round(pct)));
      };
      setSplit(50);

      let dragging = false;
      const updateFromClientX = (clientX) => {
        const rect = compare.getBoundingClientRect();
        if (rect.width <= 0) return;
        setSplit(((clientX - rect.left) / rect.width) * 100);
      };
      compare.addEventListener('pointerdown', (e) => {
        dragging = true;
        compare.setPointerCapture?.(e.pointerId);
        updateFromClientX(e.clientX);
      });
      compare.addEventListener('pointermove', (e) => {
        if (dragging) updateFromClientX(e.clientX);
      });
      compare.addEventListener('pointerup', () => {
        dragging = false;
      });
      compare.addEventListener('pointercancel', () => {
        dragging = false;
      });
      compare.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setSplit(pct - 5);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          setSplit(pct + 5);
        }
      });
    }

    // Project technology filtering
    const filterBtns = Array.from(panelBody.querySelectorAll('[data-tech-filter]'));
    const projectCards = Array.from(panelBody.querySelectorAll('[data-tech]'));
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const tech = btn.dataset.techFilter;
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        projectCards.forEach((card) => {
          const cardTech = card.dataset.tech || '';
          card.hidden = tech !== 'all' && !cardTech.includes(tech);
        });
      });
    });

    // Random photos uploader preview
    const photoInput = panelBody.querySelector('#cozyRandomPhotoInput');
    const photoGrid = panelBody.querySelector('#cozyRandomPhotoGrid');
    photoInput?.addEventListener('change', () => {
      const files = Array.from(photoInput.files || []);
      if (!files.length || !photoGrid) return;
      const placeholders = Array.from(photoGrid.querySelectorAll('.cozy-photo-slot-card'));
      files.forEach((file, idx) => {
        const url = URL.createObjectURL(file);
        const img = document.createElement('img');
        img.src = url;
        img.alt = file.name;
        img.className = 'cozy-random-photo';
        if (placeholders[idx]) {
          placeholders[idx].replaceWith(img);
        } else {
          photoGrid.appendChild(img);
        }
      });
    });

    // Cross-panel jump (e.g. Home -> Contact)
    panelBody.querySelectorAll('[data-jump-panel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-jump-panel');
        const targetStation = stations.find((s) => s.dataset.cozySection === targetId);
        openPanel(targetId, targetStation);
      });
    });

    // Placeholder link notice
    panelBody.querySelectorAll('[data-placeholder-action]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const label = link.getAttribute('data-placeholder-action');
        link.textContent = `Replace ${label} URL`;
      });
    });

    // Contact form feedback
    const form = panelBody.querySelector('#cozyContactForm');
    const status = panelBody.querySelector('#cozyFormStatus');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (status) {
        status.textContent = 'Note saved locally! Connect a form endpoint or mailto to send.';
      }
      form.reset();
    });
  };

  const startExitSequence = () => {
    if (isExiting) return;
    isExiting = true;
    if (isPanelOpen) closePanel();
    keysHeld.left = false;
    keysHeld.right = false;
    onExitStart?.();

    if (prefersReducedMotion) {
      onExitZoomOut?.();
      return;
    }

    const exitStation = stations.find((el) => el.dataset.cozySection === 'exit');
    const endScrollX = exitStation && viewport
      ? clampScroll(getStationCenterWorldX(exitStation) - viewport.clientWidth * 0.5)
      : getMaxScroll();

    const walkState = { x: scrollX };
    if (bubbleTimer) {
      clearTimeout(bubbleTimer);
      bubbleTimer = null;
    }

    exitStudioTl = gsap.timeline({
      onComplete: () => {
        exitStudioTl = null;
        onExitZoomOut?.();
      },
    });

    exitStudioTl
      .to(walkState, {
        x: endScrollX,
        duration: 0.9,
        ease: 'power2.inOut',
        onUpdate: () => {
          scrollX = walkState.x;
          targetX = walkState.x;
          renderPositions();
        },
        onComplete: () => {
          if (walker) {
            walker.classList.remove('is-walking');
            walker.classList.add('is-waving');
          }
          if (walkerBubble) {
            walkerBubble.textContent = 'Bye, thanks for visiting!';
            walkerBubble.classList.add('is-visible');
          }
        },
      })
      .to(dimVeil, {
        opacity: 0.72,
        duration: 0.55,
        delay: 0.35,
        ease: 'power2.inOut',
      });
  };

  const openPanel = (sectionId, stationEl) => {
    if (sectionId === 'exit') {
      startExitSequence();
      return;
    }
    const data = STUDIO_SECTIONS[sectionId];
    if (!data || !panelModal) return;
    isPanelOpen = true;
    keysHeld.left = false;
    keysHeld.right = false;

    if (stationEl && viewport) {
      const center = getStationCenterWorldX(stationEl);
      targetX = clampScroll(center - viewport.clientWidth * 0.5);
      scrollX = targetX;
      renderPositions();

      if (!prefersReducedMotion && world) {
        world.style.transformOrigin = `${center}px ${stationEl.offsetTop + stationEl.offsetHeight * 0.5}px`;
        gsap.to(world, { scale: 1.15, duration: 0.36, ease: 'power2.out' });
      }
    }

    if (panelKicker) panelKicker.textContent = data.kicker;
    if (panelTitle) panelTitle.textContent = data.title;
    if (panelBody) {
      panelBody.innerHTML = data.html;
      wirePanelInteractions();
    }
    panelModal.hidden = false;

    if (!prefersReducedMotion) {
      const card = panelModal.querySelector('.cozy-panel__card');
      if (card) {
        gsap.fromTo(
          card,
          { y: 18, scale: 0.96, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.28, ease: 'power3.out' }
        );
      }
    }

    panelCloseBtn?.focus({ preventScroll: true });
  };

  const closePanel = () => {
    if (!panelModal || panelModal.hidden) return;
    isPanelOpen = false;
    panelModal.hidden = true;

    if (!prefersReducedMotion && world) {
      gsap.to(world, {
        scale: 1,
        duration: 0.28,
        ease: 'power2.out',
        onComplete: () => {
          world.style.transformOrigin = 'center center';
        },
      });
    } else if (world) {
      gsap.set(world, { scale: 1 });
    }

    viewport?.focus({ preventScroll: true });
  };

  // Light / Dark studio mode toggle
  themeToggleBtn?.addEventListener('click', () => {
    const nextTheme = rootEl.dataset.theme === 'dark' ? 'light' : 'dark';
    rootEl.dataset.theme = nextTheme;
    const icon = themeToggleBtn.querySelector('.cozy-theme-btn__icon');
    const text = themeToggleBtn.querySelector('.cozy-theme-btn__text');
    if (icon) icon.innerHTML = nextTheme === 'dark' ? '&#9728;' : '&#9790;';
    if (text) text.textContent = nextTheme === 'dark' ? 'Light' : 'Dark';
  });

  navBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (isExiting) return;
      if (isPanelOpen) closePanel();
      if (btn.dataset.jumpSection === 'exit') {
        startExitSequence();
      } else {
        jumpToSection(btn.dataset.jumpSection);
      }
    });
  });

  stations.forEach((stationEl) => {
    stationEl.addEventListener('click', () => {
      openPanel(stationEl.dataset.cozySection, stationEl);
    });
  });

  panelCloseTriggers.forEach((el) => el.addEventListener('click', closePanel));

  windowReturnBtn?.addEventListener('click', () => {
    if (isPanelOpen) closePanel();
    onReturnToLock?.();
  });

  viewport?.addEventListener(
    'wheel',
    (e) => {
      if (!isOpen || isPanelOpen) return;
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      targetX = clampScroll(targetX + delta * 1.25);
    },
    { passive: false }
  );

  let pointerDragging = false;
  let pointerStartX = 0;
  let dragStartTarget = 0;

  viewport?.addEventListener('pointerdown', (e) => {
    if (!isOpen || isPanelOpen || e.target.closest('.cozy-station, #cozyWindowReturn')) return;
    pointerDragging = true;
    pointerStartX = e.clientX;
    dragStartTarget = targetX;
    viewport.setPointerCapture?.(e.pointerId);
  });

  viewport?.addEventListener('pointermove', (e) => {
    if (!pointerDragging) return;
    targetX = clampScroll(dragStartTarget + (pointerStartX - e.clientX));
  });

  const endSwipe = () => {
    pointerDragging = false;
  };
  viewport?.addEventListener('pointerup', endSwipe);
  viewport?.addEventListener('pointercancel', endSwipe);

  window.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    if (e.key === 'Escape' && isPanelOpen) {
      e.stopPropagation();
      closePanel();
      return;
    }
    if (isPanelOpen) return;

    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      e.preventDefault();
      keysHeld.right = true;
    } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      e.preventDefault();
      keysHeld.left = true;
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keysHeld.right = false;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keysHeld.left = false;
  });

  const open = () => {
    isOpen = true;
    isPanelOpen = false;
    scrollX = 0;
    targetX = 0;
    walkerX = 140;
    lastWalkerX = 140;
    keysHeld.left = false;
    keysHeld.right = false;

    if (panelModal) panelModal.hidden = true;
    if (world) gsap.set(world, { scale: 1, x: 0 });
    rootEl.hidden = false;

    if (walkerBubble) {
      walkerBubble.textContent = 'Hi, come look around!';
      walkerBubble.classList.add('is-visible');
      if (bubbleTimer) clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => {
        walkerBubble.classList.remove('is-visible');
      }, 4500);
    }

    if (!prefersReducedMotion && walker) {
      walker.classList.add('is-walking');
      walker.dataset.facing = 'right';
      const entrance = { x: -90 };
      gsap.to(entrance, {
        x: 140,
        duration: 0.95,
        ease: 'power2.out',
        onUpdate: () => {
          walkerX = entrance.x;
          walker.style.transform = `translate3d(${walkerX.toFixed(2)}px, 0, 0)`;
        },
        onComplete: () => {
          walker.classList.remove('is-walking');
          lastWalkerX = walkerX;
        },
      });
    } else if (walker) {
      walker.style.transform = `translate3d(140px, 0, 0)`;
    }

    renderPositions();
    startLoop();
    viewport?.focus({ preventScroll: true });
  };

  const reset = () => {
    isOpen = false;
    isPanelOpen = false;
    isExiting = false;
    if (exitStudioTl) {
      exitStudioTl.kill();
      exitStudioTl = null;
    }
    stopLoop();
    if (bubbleTimer) {
      clearTimeout(bubbleTimer);
      bubbleTimer = null;
    }
    if (walker) walker.classList.remove('is-walking', 'is-waving');
    if (dimVeil) gsap.set(dimVeil, { opacity: 0 });
    if (panelModal) panelModal.hidden = true;
    if (world) gsap.set(world, { clearProps: 'all' });
    rootEl.hidden = true;
  };

  return { open, reset };
}
