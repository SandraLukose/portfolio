import gsap from 'gsap';

const ABOUT_ME_FILES = [
  {
    num: '01',
    id: 'who-i-am',
    title: '01_Who_I_Am.txt',
    sub: 'A short introduction about yourself, your personality and how you see yourself.',
    render: () => `
      <div class="folder-page-about">
        <div class="folder-page-about__media">
          <div class="about-compare" id="aboutCompare">
            <img src="./images/gallery-1.jpg" alt="Sandra Mariam Lukose original photo" class="about-compare__img" />
            <div class="about-compare__overlay" id="aboutCompareOverlay">
              <img src="./images/gallery-cartoon-1.jpg" alt="Sandra Mariam Lukose animated portrait" class="about-compare__img" />
            </div>
            <span class="about-compare__tag about-compare__tag--left" id="aboutTagLeft">Animated</span>
            <span class="about-compare__tag about-compare__tag--right" id="aboutTagRight">Original</span>
            <div
              class="about-compare__divider"
              id="aboutCompareDivider"
              role="slider"
              tabindex="0"
              aria-label="Slide left for original photo, right for animated portrait"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow="50"
            >
              <span class="about-compare__knob" aria-hidden="true">&#8596;</span>
            </div>
          </div>
        </div>
        <div class="folder-page-about__body">
          <span class="folder-page-eyebrow">01_WHO_I_AM.TXT</span>
          <h2 class="folder-page-title">WHO I AM</h2>
          <p class="folder-page-copy">Hi! I'm <strong>Sandra Mariam Lukose</strong>.</p>
          <p class="folder-page-copy">I'm someone who is curious about the world, passionate about learning and always looking for ways to grow. I enjoy exploring new ideas, discovering how things work and turning my imagination into something meaningful.</p>
          <p class="folder-page-copy">I may not have everything figured out yet, but I believe every experience teaches me something valuable. I'm learning to embrace challenges, trust my abilities and become more confident in the person I'm becoming.</p>
          <p class="folder-page-copy">I see myself as a work in progress — someone with dreams, curiosity and a willingness to keep moving forward.</p>
          <p class="folder-page-signoff">This little corner of the internet is a collection of my thoughts, interests, experiences and the things that make me who I am.</p>
        </div>
      </div>
    `,
  },
  {
    num: '02',
    id: 'personality',
    title: '02_My_Personality.txt',
    sub: 'Your character, the qualities that make you unique and how you approach life.',
    render: () => `
      <div class="about-doc about-doc--personality" id="personalityDoc">
        <span class="folder-page-eyebrow">02_MY_PERSONALITY.TXT</span>
        <h2 class="folder-page-title">MY PERSONALITY</h2>
        <p class="folder-page-copy">I'm a mixture of curiosity, creativity, ambition and a little bit of overthinking!</p>
        <p class="folder-page-copy">I love imagining possibilities, exploring new things and finding beauty in the little moments of everyday life.</p>
        <h3 class="about-doc-sub">A few things that describe me:</h3>
        <div class="about-doc-grid personality-grid">
          <div class="edu-card personality-card" tabindex="0" data-trait="curious">
            <svg class="trait-doodle" viewBox="0 0 36 36" aria-hidden="true">
              <circle pathLength="1" cx="15" cy="15" r="8" />
              <path pathLength="1" d="M21,21 L30,30" />
            </svg>
            <h3>Curious by Nature</h3>
            <p class="edu-card__desc">I love asking questions and learning things I haven't explored before.</p>
          </div>
          <div class="edu-card personality-card" tabindex="0" data-trait="creative">
            <svg class="trait-doodle trait-doodle--bulb" viewBox="0 0 36 36" aria-hidden="true">
              <path pathLength="1" d="M13,24 L23,24 M14.5,28 L21.5,28 M18,7 A8,8 0 0,0 13,21.5 C14,22.5 14,23.5 14,24 L22,24 C22,23.5 22,22.5 23,21.5 A8,8 0 0,0 18,7 Z" />
              <path pathLength="1" class="bulb-ray" d="M18,2 L18,4 M7,14 L4,14 M32,14 L29,14 M9,6 L7,4 M27,6 L29,4" />
            </svg>
            <h3>Creative Thinker</h3>
            <p class="edu-card__desc">I enjoy coming up with ideas and finding different ways to express them.</p>
          </div>
          <div class="edu-card personality-card" tabindex="0" data-trait="determined">
            <svg class="trait-doodle" viewBox="0 0 36 36" aria-hidden="true">
              <path pathLength="1" d="M4,29 L14,13 L21,23 L25,18 L32,29 Z" />
              <path pathLength="1" d="M14,13 L14,5 L22,8 L14,11" />
            </svg>
            <h3>Determined</h3>
            <p class="edu-card__desc">Even when something feels difficult, I try to keep going.</p>
          </div>
          <div class="edu-card personality-card" tabindex="0" data-trait="thoughtful">
            <svg class="trait-doodle" viewBox="0 0 36 36" aria-hidden="true">
              <path pathLength="1" d="M18,30 C18,30 6,22 6,13.5 A6.5,6.5 0 0,1 18,10.5 A6.5,6.5 0 0,1 30,13.5 C30,22 18,30 18,30 Z" />
            </svg>
            <h3>Thoughtful</h3>
            <p class="edu-card__desc">I value meaningful moments, relationships and experiences.</p>
          </div>
          <div class="edu-card personality-card" tabindex="0" data-trait="dreamer">
            <svg class="trait-doodle" viewBox="0 0 36 36" aria-hidden="true">
              <path pathLength="1" d="M9,26 L26,26 A5,5 0 0,0 26,16 A7,7 0 0,0 13,14 A5.5,5.5 0 0,0 9,26 Z" />
              <path pathLength="1" d="M27,7 L28,10 L31,11 L28,12 L27,15 L26,12 L23,11 L26,10 Z" />
            </svg>
            <h3>Dreamer</h3>
            <p class="edu-card__desc">I have big dreams, even if I'm still figuring out how to achieve them.</p>
          </div>
          <div class="edu-card personality-card" tabindex="0" data-trait="growing">
            <svg class="trait-doodle" viewBox="0 0 36 36" aria-hidden="true">
              <path pathLength="1" d="M18,30 L18,14" />
              <path pathLength="1" d="M18,21 C12,21 8,17 9,11 C15,11 18,15 18,21 Z" />
              <path pathLength="1" d="M18,17 C24,17 28,13 27,7 C21,7 18,11 18,17 Z" />
            </svg>
            <h3>Always Growing</h3>
            <p class="edu-card__desc">I believe there is always something new to learn about myself and the world.</p>
          </div>
        </div>
        <p class="folder-page-signoff personality-closing" id="personalityClosing">
          <span class="personality-handwriting" id="personalityHandwriting">
            I'm not perfect, and I don't try to be. I'm simply learning, evolving and becoming
            <span class="personality-underline-wrap">a better version of myself<svg class="personality-underline-svg" viewBox="0 0 220 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2,8 Q110,2 218,8" /></svg></span>.
          </span>
        </p>

        <!-- Bottom-right reactive mini character (hidden on small screens, space reserved) -->
        <div class="personality-reactor" id="personalityReactor" data-reaction="idle" aria-hidden="true">
          <div class="reactor-prop" id="reactorProp"></div>
          <img src="./images/sandra-hero-3d-cutout.png" alt="" class="reactor-img" />
        </div>
      </div>
    `,
  },
  {
    num: '03',
    id: 'interests',
    title: '03_My_Interests_And_Passions.txt',
    sub: 'Things you genuinely enjoy outside academics and technology.',
    render: () => `
      <div class="about-doc about-doc--interests">
        <span class="folder-page-eyebrow">03_MY_INTERESTS_AND_PASSIONS.TXT</span>
        <h2 class="folder-page-title">MY INTERESTS &amp; PASSIONS</h2>
        <p class="folder-page-copy">There are so many little things that make me happy and keep me inspired.</p>
        <div class="about-doc-grid">
          <div class="edu-card interest-card" tabindex="0" data-interest="tech">
            <div class="interest-fx interest-fx--code" aria-hidden="true">&lt;/&gt;</div>
            <h3>Technology &amp; Innovation</h3>
            <p class="edu-card__desc">I enjoy exploring technology, discovering new tools and understanding how digital ideas can become useful creations.</p>
          </div>
          <div class="edu-card interest-card" tabindex="0" data-interest="creativity">
            <svg class="interest-fx interest-fx--splash" viewBox="0 0 36 36" aria-hidden="true">
              <circle cx="18" cy="18" r="5" />
              <circle class="splash-dot" cx="9" cy="11" r="2.2" />
              <circle class="splash-dot" cx="27" cy="10" r="2" />
              <circle class="splash-dot" cx="28" cy="24" r="2.3" />
              <circle class="splash-dot" cx="10" cy="26" r="1.8" />
            </svg>
            <h3>Creativity &amp; Design</h3>
            <p class="edu-card__desc">I love experimenting with creative ideas, designing things and bringing imagination to life.</p>
          </div>
          <div class="edu-card interest-card" tabindex="0" data-interest="reading">
            <svg class="interest-fx interest-fx--book" viewBox="0 0 36 36" aria-hidden="true">
              <path d="M6,10 Q12,8 18,12 L18,27 Q12,24 6,26 Z" />
              <path d="M30,10 Q24,8 18,12 L18,27 Q24,24 30,26 Z" />
              <path class="book-page-flip" d="M18,12 Q24,8 29,11 L29,25 Q24,23 18,27 Z" />
            </svg>
            <h3>Reading &amp; Learning</h3>
            <p class="edu-card__desc">I enjoy discovering new perspectives through books, interesting conversations and learning experiences.</p>
          </div>
          <div class="edu-card interest-card" tabindex="0" data-interest="travel">
            <svg class="interest-fx interest-fx--travel" viewBox="0 0 42 36" aria-hidden="true">
              <path class="travel-trail" d="M4,27 Q16,26 24,16" stroke-dasharray="3 3" />
              <path class="travel-plane" d="M22,12 L36,7 L28,21 L25,16 Z" />
            </svg>
            <h3>Travel &amp; Exploration</h3>
            <p class="edu-card__desc">I would love to explore new places, experience different cultures and collect memories along the way.</p>
          </div>
          <div class="edu-card interest-card" tabindex="0" data-interest="photography">
            <svg class="interest-fx interest-fx--camera" viewBox="0 0 38 36" aria-hidden="true">
              <rect x="6" y="12" width="24" height="16" rx="3" />
              <circle cx="18" cy="20" r="4" />
              <circle class="cam-flash" cx="26" cy="15" r="2.2" />
              <rect class="cam-photo" x="11" y="5" width="14" height="9" rx="1.5" />
            </svg>
            <h3>Photography &amp; Memories</h3>
            <p class="edu-card__desc">I appreciate capturing moments, keeping photographs and preserving little pieces of life that I never want to forget.</p>
          </div>
          <div class="edu-card interest-card" tabindex="0" data-interest="growth">
            <svg class="interest-fx interest-fx--growth" viewBox="0 0 36 36" aria-hidden="true">
              <path class="growth-stem" d="M18,29 L18,14" />
              <path class="growth-leaf-l" d="M18,21 C12,21 9,17 10,12 C15,12 18,16 18,21 Z" />
              <path class="growth-leaf-r" d="M18,17 C24,17 27,13 26,8 C21,8 18,12 18,17 Z" />
            </svg>
            <h3>Personal Growth</h3>
            <p class="edu-card__desc">I enjoy discovering new interests, challenging myself and working towards becoming more confident and independent.</p>
          </div>
        </div>
        <div class="interests-quote-card">
          <p>These interests are little pieces of what makes my world interesting.</p>
        </div>
      </div>
    `,
  },
  {
    num: '04',
    id: 'strengths',
    title: '04_My_Strengths.txt',
    sub: 'Your personal strengths, such as curiosity, adaptability, creativity and determination.',
    render: () => `
      <div class="about-doc about-doc--strengths">
        <span class="folder-page-eyebrow">04_MY_STRENGTHS.TXT</span>
        <h2 class="folder-page-title" id="strengthsTitle">MY STRENGTHS</h2>
        <p class="folder-page-copy">Everyone has qualities that help them navigate life. These are some of the strengths I try to develop and carry with me.</p>
        <div class="about-doc-cards strengths-grid" id="strengthsGrid">
          <div class="edu-card strength-card" tabindex="0" data-strength="curiosity">
            <svg class="strength-fx strength-fx--scan" viewBox="0 0 36 36" aria-hidden="true">
              <circle cx="15" cy="15" r="7.5" />
              <path d="M20.5,20.5 L29,29" />
            </svg>
            <h3>1. Curiosity</h3>
            <p class="edu-card__desc">I enjoy exploring unfamiliar topics and learning how things work.</p>
          </div>
          <div class="edu-card strength-card" tabindex="0" data-strength="determination">
            <svg class="strength-fx strength-fx--mountain" viewBox="0 0 36 36" aria-hidden="true">
              <path d="M4,29 L14,13 L21,23 L25,18 L32,29 Z" />
              <path d="M14,13 L14,4" />
              <path class="strength-flag" d="M14,5 L23,8 L14,11 Z" />
            </svg>
            <h3>2. Determination</h3>
            <p class="edu-card__desc">I try to stay committed to my goals, even when the journey becomes challenging.</p>
          </div>
          <div class="edu-card strength-card" tabindex="0" data-strength="creativity">
            <svg class="strength-fx strength-fx--bulb" viewBox="0 0 36 36" aria-hidden="true">
              <path d="M13,24 L23,24 M14.5,28 L21.5,28 M18,7 A7.5,7.5 0 0,0 13,21 C14,22 14,23 14,24 L22,24 C22,23 22,22 23,21 A7.5,7.5 0 0,0 18,7 Z" />
              <path class="strength-sparks" d="M18,2 L18,4 M6,14 L3,14 M33,14 L30,14 M8,6 L6,4 M28,6 L30,4" />
            </svg>
            <h3>3. Creativity</h3>
            <p class="edu-card__desc">I enjoy thinking differently, imagining possibilities and coming up with new ideas.</p>
          </div>
          <div class="edu-card strength-card" tabindex="0" data-strength="adaptability">
            <svg class="strength-fx strength-fx--adapt" viewBox="0 0 36 36" aria-hidden="true">
              <circle class="adapt-circle" cx="18" cy="18" r="8" />
              <rect class="adapt-square" x="10" y="10" width="16" height="16" rx="2" />
              <path class="adapt-star" d="M18,7 L21,14 L29,14.5 L23,19.5 L25,27 L18,23 L11,27 L13,19.5 L7,14.5 L15,14 Z" />
            </svg>
            <h3>4. Adaptability</h3>
            <p class="edu-card__desc">I'm willing to learn, adjust and step outside my comfort zone.</p>
          </div>
          <div class="edu-card strength-card" tabindex="0" data-strength="problem-solving">
            <svg class="strength-fx strength-fx--puzzle" viewBox="0 0 40 36" aria-hidden="true">
              <path class="puzzle-l" d="M6,11 L15,11 L15,15 A2.5,2.5 0 1,1 15,20 L15,25 L6,25 Z" />
              <path class="puzzle-r" d="M19,11 L28,11 L28,25 L19,25 L19,20 A2.5,2.5 0 1,0 19,15 Z" />
            </svg>
            <h3>5. Problem-Solving</h3>
            <p class="edu-card__desc">I enjoy understanding challenges and finding ways to approach them.</p>
          </div>
          <div class="edu-card strength-card" tabindex="0" data-strength="learning">
            <svg class="strength-fx strength-fx--book" viewBox="0 0 36 36" aria-hidden="true">
              <path class="strength-book-l" d="M6,10 Q12,8 18,12 L18,27 Q12,24 6,26 Z" />
              <path class="strength-book-r" d="M30,10 Q24,8 18,12 L18,27 Q24,24 30,26 Z" />
            </svg>
            <h3>6. Willingness to Learn</h3>
            <p class="edu-card__desc">I don't expect to know everything. I'm always open to feedback, improvement and new experiences.</p>
          </div>
        </div>
        <div class="interests-quote-card strengths-quote-card" id="strengthsQuoteCard">
          <p>
            <span class="personality-underline-wrap">I'm still discovering my strengths, and I believe they will continue to grow with every experience.<svg class="personality-underline-svg" viewBox="0 0 400 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2,8 Q200,2 398,8" /></svg></span>
          </p>
        </div>
      </div>
    `,
  },
  {
    num: '05',
    id: 'dreams',
    title: '05_My_Dreams_And_Aspirations.txt',
    sub: 'Your future ambitions, personal goals and the kind of person you want to become.',
    render: () => `
      <div class="about-doc about-doc--dreams">
        <div class="dreams-sky" aria-hidden="true">
          <span class="dreams-star dreams-star--1"></span>
          <span class="dreams-star dreams-star--2"></span>
          <span class="dreams-star dreams-star--3"></span>
          <span class="dreams-star dreams-star--4"></span>
          <span class="dreams-star dreams-star--5"></span>
          <span class="dreams-star dreams-star--6"></span>
          <span class="dreams-lantern dreams-lantern--1"></span>
          <span class="dreams-lantern dreams-lantern--2"></span>
          <span class="dreams-lantern dreams-lantern--3"></span>
        </div>

        <span class="folder-page-eyebrow">05_MY_DREAMS_AND_ASPIRATIONS.TXT</span>
        <h2 class="folder-page-title">MY DREAMS &amp; ASPIRATIONS</h2>
        <p class="folder-page-copy">I have dreams that go beyond a checklist of achievements.</p>

        <div class="about-doc-cards dreams-top-row">
          <div class="edu-card dream-card dream-card--pro" tabindex="0">
            <svg class="dream-fx dream-fx--rocket" viewBox="0 0 36 36" aria-hidden="true">
              <path class="rocket-body" d="M18,5 C23,10 24,18 22,24 L14,24 C12,18 13,10 18,5 Z" />
              <path class="rocket-body" d="M14,20 L9,25 L14,24 M22,20 L27,25 L22,24" />
              <circle class="rocket-body" cx="18" cy="14" r="2.2" />
              <path class="rocket-flame" d="M16,25 L18,31 L20,25" />
            </svg>
            <h3>Professionally</h3>
            <p class="edu-card__desc">
              I aspire to become an
              <strong class="ai-underline-wrap" id="aiEngineerHighlight">AI Engineer<svg class="ai-underline-svg" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2,7 Q60,2 118,7" /></svg></strong>
              and work on meaningful technologies that can make a positive difference in the real world.
            </p>
            <p class="edu-card__desc" style="margin-top:8px;">I want to strengthen my technical knowledge, gain practical experience, build interesting projects and become confident in my abilities.</p>
          </div>

          <div class="edu-card dream-card dream-card--personal" tabindex="0">
            <svg class="dream-fx dream-fx--plane" viewBox="0 0 40 36" aria-hidden="true">
              <path class="dream-plane-trail" d="M5,26 C12,12 24,28 32,10" stroke-dasharray="3 3" />
              <path class="dream-plane-ship" d="M24,11 L35,7 L29,18 L26,14 Z" />
            </svg>
            <h3>Personally</h3>
            <p class="edu-card__desc">I want to become more independent, confident and courageous.</p>
            <p class="edu-card__desc" style="margin-top:8px;">I want to travel, explore unfamiliar places, read more books, try new experiences and create memories that I will cherish for years.</p>
          </div>
        </div>

        <div class="edu-card dream-card dream-card--life" tabindex="0" style="margin-top:14px;">
          <svg class="dream-fx dream-fx--heart" viewBox="0 0 36 36" aria-hidden="true">
            <path pathLength="1" d="M18,29 C18,29 7,21 7,13.5 A6,6 0 0,1 18,10.5 A6,6 0 0,1 29,13.5 C29,21 18,29 18,29 Z" />
          </svg>
          <h3>In Life</h3>
          <p class="edu-card__desc">I want to build a life that feels meaningful, not just successful on paper. I want to make my family proud, stay connected to the people who matter and never lose the curiosity that makes me excited about life.</p>
        </div>

        <div class="dreams-closing-wrap" id="dreamsClosingWrap">
          <span class="dreams-shooting-star" aria-hidden="true"></span>
          <div class="interests-quote-card dreams-quote-card">
            <p>I'm still figuring out the details, but I know I want to keep growing and never stop dreaming.</p>
          </div>
        </div>
      </div>
    `,
  },
  {
    num: '06',
    id: 'fun-facts',
    title: '06_Fun_Facts_About_Me.txt',
    sub: 'Small, interesting and memorable details about you.',
    render: () => `
      <div class="about-doc about-doc--funfacts">
        <span class="folder-page-eyebrow">06_FUN_FACTS_ABOUT_ME.TXT</span>
        <h2 class="folder-page-title">FUN FACTS ABOUT ME</h2>
        <p class="folder-page-copy">A few little things about me!</p>
        <div class="about-doc-grid funfacts-grid">
          <div class="edu-card funfact-card" tabindex="0">
            <span class="funfact-num">#01</span>
            <p class="edu-card__desc">I can spend a lot of time imagining creative ideas and thinking about how to bring them to life.</p>
          </div>
          <div class="edu-card funfact-card" tabindex="0">
            <span class="funfact-num">#02</span>
            <p class="edu-card__desc">I love collecting photographs and preserving memories.</p>
          </div>
          <div class="edu-card funfact-card" tabindex="0">
            <span class="funfact-num">#03</span>
            <p class="edu-card__desc">I enjoy exploring new technologies and discovering interesting digital tools.</p>
          </div>
          <div class="edu-card funfact-card" tabindex="0">
            <span class="funfact-num">#04</span>
            <p class="edu-card__desc">I sometimes overthink even the smallest decisions.</p>
          </div>
          <div class="edu-card funfact-card" tabindex="0">
            <span class="funfact-num">#05</span>
            <p class="edu-card__desc">I love the idea of travelling and experiencing different places.</p>
          </div>
          <div class="edu-card funfact-card" tabindex="0">
            <span class="funfact-num">#06</span>
            <p class="edu-card__desc">I believe small moments can become the most beautiful memories.</p>
          </div>
          <div class="edu-card funfact-card funfact-card--wide" tabindex="0">
            <span class="funfact-num">#07</span>
            <p class="edu-card__desc">I have many ideas and sometimes find myself planning several things at once!</p>
          </div>
        </div>
        <div class="interests-quote-card">
          <p>There is always something new to discover about me.</p>
        </div>
      </div>
    `,
  },
];

const JOURNEY_FILES = [
  {
    num: '01',
    id: 'academic-timeline',
    title: '01_Academic_Timeline.txt',
    sub: 'Your educational journey from school to MCA.',
    render: () => `
      <div class="folder-page-journey">
        <span class="folder-page-eyebrow">01_ACADEMIC_TIMELINE.TXT</span>
        <h2 class="folder-page-title">MY ACADEMIC JOURNEY</h2>
        <p class="folder-page-copy">Every chapter of my education has contributed something valuable to the person I am today.</p>
        <ol class="folder-timeline">
          <li class="journey-milestone">
            <span class="journey-node" aria-hidden="true">01</span>
            <div class="edu-card">
              <div class="edu-card__head"><h3>SCHOOL DAYS</h3></div>
              <p class="edu-card__place">Al Ameer English School</p>
              <p class="edu-card__desc">One of the early chapters of my educational journey.</p>
              <p class="edu-card__place" style="margin-top:10px;">Mary Rani Public School</p>
              <p class="edu-card__desc">A stage of learning, growing and building the foundation for my future.</p>
            </div>
          </li>
          <li class="journey-milestone">
            <span class="journey-node" aria-hidden="true">02</span>
            <div class="edu-card">
              <div class="edu-card__head"><h3>UNDERGRADUATE JOURNEY</h3></div>
              <p class="edu-card__place">Bachelor of Computer Applications (BCA) · 2023 – 2026</p>
              <p class="edu-card__desc">My undergraduate years introduced me to the world of computer applications, programming and technology. It was during this journey that I started developing my interest in software development and exploring different areas of computer science.</p>
            </div>
          </li>
          <li class="journey-milestone">
            <span class="journey-node" aria-hidden="true">03</span>
            <div class="edu-card">
              <div class="edu-card__head"><h3>POSTGRADUATE JOURNEY</h3></div>
              <p class="edu-card__place">Master of Computer Applications (MCA) · 2026 – 2028</p>
              <p class="edu-card__desc">Currently pursuing my MCA at Rajagiri College of Social Sciences under Mahatma Gandhi University. This is another important chapter in my journey, where I am working towards strengthening my technical foundation and exploring my interests in Artificial Intelligence and Machine Learning.</p>
            </div>
          </li>
          <li class="journey-milestone is-current">
            <span class="journey-node" aria-hidden="true">04</span>
            <div class="edu-card">
              <div class="edu-card__head">
                <h3>CURRENT CHAPTER</h3>
                <span class="journey-badge">MCA Student | Future AI Engineer</span>
              </div>
              <p class="edu-card__desc">Still learning, still exploring and still building the future I dream about.</p>
            </div>
          </li>
        </ol>
      </div>
    `,
  },
  {
    num: '02',
    id: 'achievements-recognition',
    title: '02_Achievements_And_Recognition.txt',
    sub: 'Academic achievements, awards and recognitions.',
    render: () => `
      <div class="about-doc">
        <span class="folder-page-eyebrow">02_ACHIEVEMENTS_AND_RECOGNITION.TXT</span>
        <h2 class="folder-page-title">ACHIEVEMENTS &amp; RECOGNITION</h2>
        <p class="folder-page-copy">Every achievement represents effort, learning and a moment that reminds me to keep moving forward.</p>
        <div class="about-doc-cards">
          <div class="edu-card">
            <h3>ACADEMIC ACHIEVEMENTS</h3>
            <ul class="about-doc-list" style="margin-top:8px;">
              <li>Academic Topper with a CGPA of <strong id="cgpaCountVal">9.03</strong> (2023–2024).</li>
              <li>Received recognition and a prize for project presentation and viva voce.</li>
              <li>Received a <strong>Certificate of Merit</strong> for the BCA Project and Viva Voce (2025–2026).</li>
            </ul>
          </div>
          <div class="edu-card">
            <h3>PROJECT RECOGNITION</h3>
            <ul class="about-doc-list" style="margin-top:8px;">
              <li>Secured <strong>3rd place</strong> in a project competition.</li>
            </ul>
          </div>
          <div class="edu-card">
            <h3>TEAM ACHIEVEMENT</h3>
            <ul class="about-doc-list" style="margin-top:8px;">
              <li>Became a <strong>Champion</strong> as part of the Best Team in MPOWER.</li>
            </ul>
          </div>
        </div>
        <p class="folder-page-signoff">These achievements are meaningful milestones in my journey. They remind me that consistency, teamwork and dedication can lead to rewarding experiences.</p>
      </div>
    `,
  },
  {
    num: '03',
    id: 'events-workshops',
    title: '03_Events_And_Workshops.txt',
    sub: 'Workshops, seminars, programmes and special events.',
    render: () => `
      <div class="about-doc">
        <span class="folder-page-eyebrow">03_EVENTS_AND_WORKSHOPS.TXT</span>
        <h2 class="folder-page-title">EVENTS &amp; WORKSHOPS</h2>
        <p class="folder-page-copy">Learning happens outside the classroom too.</p>
        <div class="about-doc-cards">
          <div class="edu-card">
            <h3>MPOWER PERSONA ENHANCEMENT WORKSHOP</h3>
            <p class="edu-card__desc">Participated in the MPOWER Persona Enhancement Workshop. The programme gave me opportunities to participate in group activities, explore personal development and work together with other participants.</p>
          </div>
          <div class="edu-card">
            <h3>RESPONSIBLE AI WORKSHOP – TINKERSPACE KOCHI</h3>
            <p class="edu-card__desc">Attended the Responsible AI Workshop at TinkerSpace Kochi, exploring ethical and responsible Artificial Intelligence practices.</p>
          </div>
          <div class="edu-card">
            <h3>TEAM SHVASA</h3>
            <p class="edu-card__desc">Was part of the SHVASA group during the programme. The activities and shared experiences made this a memorable part of my journey.</p>
          </div>
          <div class="edu-card">
            <h3>OTHER EVENTS</h3>
            <p class="edu-card__desc">This section will continue to grow with the seminars, workshops, college programmes and learning events I participate in.</p>
          </div>
        </div>
      </div>
    `,
  },
  {
    num: '04',
    id: 'leadership-participation',
    title: '04_Leadership_And_Participation.txt',
    sub: 'Teamwork, competitions, responsibilities and participation.',
    render: () => `
      <div class="about-doc">
        <span class="folder-page-eyebrow">04_LEADERSHIP_AND_PARTICIPATION.TXT</span>
        <h2 class="folder-page-title">LEADERSHIP &amp; PARTICIPATION</h2>
        <p class="folder-page-copy">Some of the most valuable lessons come from working with other people.</p>
        <div class="about-doc-cards">
          <div class="edu-card">
            <h3>TEAMWORK</h3>
            <p class="edu-card__desc">Participated in team-based activities and collaborative experiences during academic and extracurricular programmes.</p>
          </div>
          <div class="edu-card">
            <h3>MPOWER PARTICIPATION</h3>
            <p class="edu-card__desc">Was part of Team SHVASA during the MPOWER Persona Enhancement Workshop.</p>
          </div>
          <div class="edu-card">
            <h3>PROJECT COMPETITION</h3>
            <p class="edu-card__desc">Participated in a project competition and secured third place.</p>
          </div>
          <div class="edu-card">
            <h3>MY LEARNING</h3>
            <p class="edu-card__desc">These experiences helped me appreciate the importance of communication, cooperation, responsibility and working towards a shared goal. I look forward to taking up more responsibilities and exploring leadership opportunities in the future.</p>
          </div>
        </div>
      </div>
    `,
  },
  {
    num: '05',
    id: 'important-milestones',
    title: '05_Important_Milestones.txt',
    sub: 'Significant turning points and personal accomplishments.',
    render: () => `
      <div class="folder-page-journey">
        <span class="folder-page-eyebrow">05_IMPORTANT_MILESTONES.TXT</span>
        <h2 class="folder-page-title">IMPORTANT MILESTONES</h2>
        <p class="folder-page-copy">Some moments become turning points. They remind us how much we have grown and how far we have travelled.</p>
        <ol class="folder-timeline">
          <li class="journey-milestone"><span class="journey-node" aria-hidden="true">23</span><div class="edu-card"><p class="edu-card__place">2023</p><p class="edu-card__desc">Started my undergraduate journey in BCA.</p></div></li>
          <li class="journey-milestone"><span class="journey-node" aria-hidden="true">26</span><div class="edu-card"><p class="edu-card__place">2026</p><p class="edu-card__desc">Completed my BCA journey and achieved a CGPA of 9.03.</p></div></li>
          <li class="journey-milestone"><span class="journey-node" aria-hidden="true">26</span><div class="edu-card"><p class="edu-card__place">2026</p><p class="edu-card__desc">Started a new academic chapter by joining MCA at Rajagiri College of Social Sciences.</p></div></li>
          <li class="journey-milestone"><span class="journey-node" aria-hidden="true">26</span><div class="edu-card"><p class="edu-card__place">2026</p><p class="edu-card__desc">Participated in the MPOWER Persona Enhancement Workshop and became part of the Best Team Champion experience.</p></div></li>
          <li class="journey-milestone is-current"><span class="journey-node" aria-hidden="true">26</span><div class="edu-card"><p class="edu-card__place">2026</p><p class="edu-card__desc">Continued exploring technology, building my skills and working towards my future career aspirations.</p></div></li>
        </ol>
        <p class="folder-page-signoff"><strong>THE JOURNEY CONTINUES...</strong> Every milestone is not an ending. It is the beginning of another chapter.</p>
      </div>
    `,
  },
  {
    num: '06',
    id: 'memories-moments',
    title: '06_Memories_And_Moments.txt',
    sub: 'College memories, celebrations, friendships and photographs.',
    render: () => `
      <div class="about-doc">
        <span class="folder-page-eyebrow">06_MEMORIES_AND_MOMENTS.TXT</span>
        <h2 class="folder-page-title">MEMORIES &amp; MOMENTS</h2>
        <p class="folder-page-copy">Not every important moment comes with an award or certificate. Some of the best memories are found in the little things. This space is dedicated to the moments I want to remember long after the days have passed.</p>

        <!-- Polaroid Sketchbook -->
        <div class="memories-sketchbook" id="memoriesSketchbook">
          <div class="sketchbook-bar">
            <span class="sketchbook-bar__title">POLAROID SKETCHBOOK</span>
            <div class="sketchbook-bar__nav">
              <button type="button" class="folder-back-btn" id="sketchPrevBtn">&larr; Prev Page</button>
              <span class="sketchbook-bar__page" id="sketchPageLabel">Page 1 / 3</span>
              <button type="button" class="folder-back-btn" id="sketchNextBtn">Next Page &rarr;</button>
            </div>
          </div>

          <div class="sketchbook-spread" id="sketchbookSpread"></div>
        </div>

        <p class="folder-page-signoff">A collection of moments I never want to forget.</p>

        <div class="memory-lightbox" id="memoryLightbox" hidden role="dialog" aria-modal="true" aria-label="Memory photo preview">
          <button type="button" class="desk-win-close memory-lightbox__close" id="memoryLightboxClose" aria-label="Close photo">&times;</button>
          <img src="" alt="" class="memory-lightbox__img" id="memoryLightboxImg" />
          <p class="memory-lightbox__caption" id="memoryLightboxCap"></p>
        </div>
      </div>
    `,
  },
];

function renderDirectoryList(dirPath, files) {
  return `
    <div class="about-dir">
      <div class="about-dir__head">
        <span class="about-dir__folder-icon" aria-hidden="true">&#128193;</span>
        <span class="about-dir__path">${dirPath}</span>
      </div>
      <div class="about-dir__list" role="list">
        ${files
          .map(
            (f) => `
          <button type="button" class="about-dir__row" data-about-id="${f.id}">
            <span class="about-dir__num">${f.num}</span>
            <span class="about-dir__meta">
              <strong>${f.title}</strong>
            </span>
            <span class="about-dir__ext">TXT</span>
            <span class="about-dir__arrow" aria-hidden="true">&rsaquo;</span>
          </button>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

const OS_FOLDERS = [
  {
    id: 'about',
    title: 'About Me',
    dirPath: 'ABOUT_ME/',
    files: ABOUT_ME_FILES,
    render: () => renderDirectoryList('ABOUT_ME/', ABOUT_ME_FILES),
  },
  {
    id: 'journey',
    title: 'Journey',
    dirPath: 'MY_JOURNEY_SO_FAR/',
    files: JOURNEY_FILES,
    render: () => renderDirectoryList('MY_JOURNEY_SO_FAR/', JOURNEY_FILES),
  },
  {
    id: 'toolkit',
    title: 'Toolkit',
    render: () => `
      <div class="about-doc">
        <span class="folder-page-eyebrow">03 · MY TOOLKIT</span>
        <h2 class="folder-page-title">MY TOOLKIT</h2>
        <p class="folder-page-copy">Every developer has a set of tools that helps turn ideas into reality. This is mine.</p>
        <p class="folder-page-copy">Over time, I've explored different programming languages, technologies and development tools through my academic learning and personal projects. Not everything here is something I've mastered — some are technologies I've worked with, while others are areas I'm currently exploring.</p>

        <div class="about-doc-grid">
          <div class="edu-card toolkit-card">
            <div class="edu-card__head"><h3>1. Programming Languages</h3><span class="toolkit-tag">Practised</span></div>
            <div class="toolkit-pills">
              <span class="toolkit-pill">Python</span>
              <span class="toolkit-pill">C</span>
              <span class="toolkit-pill">C++</span>
              <span class="toolkit-pill">Java</span>
              <span class="toolkit-pill">SQL</span>
            </div>
          </div>

          <div class="edu-card toolkit-card">
            <div class="edu-card__head"><h3>2. Web Development</h3><span class="toolkit-tag">Practised</span></div>
            <div class="toolkit-pills">
              <span class="toolkit-pill">HTML5</span>
              <span class="toolkit-pill">CSS3</span>
              <span class="toolkit-pill">JavaScript</span>
              <span class="toolkit-pill">PHP</span>
              <span class="toolkit-pill">Responsive Web Design</span>
            </div>
          </div>

          <div class="edu-card toolkit-card">
            <div class="edu-card__head"><h3>3. Database Technologies</h3><span class="toolkit-tag">Practised</span></div>
            <div class="toolkit-pills">
              <span class="toolkit-pill">MySQL</span>
              <span class="toolkit-pill">SQL</span>
              <span class="toolkit-pill">Database Design</span>
              <span class="toolkit-pill">ER Diagrams</span>
              <span class="toolkit-pill">Normalization</span>
              <span class="toolkit-pill">CRUD Operations</span>
              <span class="toolkit-pill">Joins &amp; Subqueries</span>
            </div>
          </div>

          <div class="edu-card toolkit-card">
            <div class="edu-card__head"><h3>4. Developer Tools</h3><span class="toolkit-tag">Familiar With</span></div>
            <div class="toolkit-pills">
              <span class="toolkit-pill">Visual Studio Code</span>
              <span class="toolkit-pill">Git</span>
              <span class="toolkit-pill">GitHub</span>
              <span class="toolkit-pill">XAMPP</span>
              <span class="toolkit-pill">phpMyAdmin</span>
            </div>
          </div>

          <div class="edu-card toolkit-card">
            <div class="edu-card__head"><h3>5. Core Computer Science</h3><span class="toolkit-tag">Familiar With</span></div>
            <div class="toolkit-pills">
              <span class="toolkit-pill">Data Structures (Arrays, Linked Lists, Stacks, Queues, Trees, Graphs, BST)</span>
              <span class="toolkit-pill">Algorithms (Searching, Sorting, BFS, DFS, DP, Prim's &amp; Kruskal's)</span>
              <span class="toolkit-pill">DBMS</span>
              <span class="toolkit-pill">Operating Systems</span>
              <span class="toolkit-pill">Computer Networks</span>
              <span class="toolkit-pill">Computer Graphics (DDA &amp; Bresenham)</span>
            </div>
          </div>

          <div class="edu-card toolkit-card">
            <div class="edu-card__head"><h3>6. Other Technologies</h3><span class="toolkit-tag">Familiar With</span></div>
            <div class="toolkit-pills">
              <span class="toolkit-pill">Power BI</span>
              <span class="toolkit-pill">Linux</span>
              <span class="toolkit-pill">Shell Scripting</span>
              <span class="toolkit-pill">AI Fundamentals</span>
              <span class="toolkit-pill">ML Fundamentals</span>
            </div>
          </div>
        </div>

        <div class="edu-card toolkit-card toolkit-card--learning" style="margin-top:14px;">
          <div class="edu-card__head"><h3>7. Currently Exploring</h3><span class="journey-badge">Currently Learning</span></div>
          <div class="toolkit-pills">
            <span class="toolkit-pill">Advanced Python</span>
            <span class="toolkit-pill">Data Structures &amp; Algorithms</span>
            <span class="toolkit-pill">Artificial Intelligence &amp; Machine Learning</span>
            <span class="toolkit-pill">Mathematics for AI</span>
            <span class="toolkit-pill">Cloud Computing</span>
            <span class="toolkit-pill">AWS</span>
          </div>
        </div>

        <p class="folder-page-signoff">I'm still expanding my toolkit, experimenting with new technologies and learning something new every day.</p>
      </div>
    `,
  },
  {
    id: 'projects',
    title: 'Projects',
    render: () => `
      <div class="folder-page-placeholder-view">
        <span class="folder-page-eyebrow">04 · PROJECTS</span>
        <h2 class="folder-page-title">Selected Work</h2>
        <p class="folder-page-placeholder">[Placeholder: Add your projects (such as SafeRoad and academic work), descriptions, and links here.]</p>
      </div>
    `,
  },
  {
    id: 'achievements',
    title: 'Achievements',
    render: () => `
      <div class="about-doc">
        <span class="folder-page-eyebrow">05 · ACHIEVEMENTS &amp; RECOGNITION</span>
        <h2 class="folder-page-title">ACHIEVEMENTS &amp; RECOGNITION</h2>
        <p class="folder-page-copy">Academic honours, team wins, and professional development milestones from my journey so far.</p>

        <h3 class="about-doc-sub">Academic Achievements &amp; Recognition</h3>
        <div class="about-doc-cards">
          <div class="edu-card toolkit-card">
            <div class="edu-card__head"><h3>Academic Topper</h3><span class="journey-badge">CGPA <span id="achCgpaVal">9.03</span></span></div>
            <p class="edu-card__place">2023 – 2024</p>
            <p class="edu-card__desc">Academic Topper with a CGPA of 9.03 during undergraduate studies.</p>
          </div>
          <div class="edu-card toolkit-card">
            <div class="edu-card__head"><h3>Certificate of Merit</h3><span class="toolkit-tag">2025–2026</span></div>
            <p class="edu-card__place">BCA Project &amp; Viva Voce</p>
            <p class="edu-card__desc">Received a Certificate of Merit for the BCA Project and Viva Voce.</p>
          </div>
          <div class="edu-card toolkit-card">
            <div class="edu-card__head"><h3>Best Team Champions</h3><span class="toolkit-tag">MPOWER</span></div>
            <p class="edu-card__desc">Part of the team that secured the Best Team Champions title at MPOWER.</p>
          </div>
          <div class="edu-card toolkit-card">
            <div class="edu-card__head"><h3>Project Presentation Prize</h3><span class="toolkit-tag">Recognition</span></div>
            <p class="edu-card__desc">Received recognition and a prize for project presentation and viva voce.</p>
          </div>
        </div>

        <h3 class="about-doc-sub">Certifications &amp; Professional Development</h3>
        <div class="edu-card toolkit-card" style="margin-top:8px;">
          <ul class="about-doc-list" style="margin-bottom:0;">
            <li><strong>National Conference Paper Presentation</strong> – NCAICS, DiST (2026).</li>
            <li><strong>R for Big Data Processing and Analytics</strong> – SCMS Value Added Course (2025–2026).</li>
            <li><strong>Data Science, AI and Machine Learning Internship</strong> – Zoople Technologies (2025).</li>
            <li><strong>AI and Digital Skills Peer Learning</strong> – ASAP Kerala (2025).</li>
            <li><strong>Full Stack Web Development</strong> – Verdant IT Solutions (2024).</li>
            <li><strong>Responsible AI Workshop</strong> – TinkerSpace Kochi.</li>
          </ul>
        </div>
      </div>
    `,
  },
  {
    id: 'contact',
    title: 'Contact',
    render: () => `
      <div class="folder-page-placeholder-view">
        <span class="folder-page-eyebrow">06 · CONTACT</span>
        <h2 class="folder-page-title">Get In Touch</h2>
        <p class="folder-page-placeholder">[Placeholder: Add your email, GitHub, LinkedIn, and resume download link here.]</p>
      </div>
    `,
  },
];

export function initSandraFolderOs(osEl) {
  if (!osEl) return { open: () => {}, reset: () => {} };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktopStage = osEl.querySelector('#desktopStage');
  const clockEl = osEl.querySelector('#desktopClock');
  const sandraFolderBtn = osEl.querySelector('#desktopFolderSandra');
  const folderPeeker = osEl.querySelector('#folderPeeker');
  const folderPeekerPupils = osEl.querySelector('#folderPeekerPupils');
  const folderPeekerArm = osEl.querySelector('#folderPeekerArm');
  const folderPeekBubble = osEl.querySelector('#folderPeekBubble');
  const folderPeekSparkles = osEl.querySelector('#folderPeekSparkles');
  const sandraWindow = osEl.querySelector('#sandraWindow');
  const windowPrevBtn = osEl.querySelector('#windowPrevBtn');
  const windowPeeker = osEl.querySelector('#windowPeeker');
  const foldersGrid = osEl.querySelector('#sandraFoldersGrid');
  const folderTiles = Array.from(osEl.querySelectorAll('.folder-tile'));
  const detailView = osEl.querySelector('#folderDetailView');
  const detailSheet = osEl.querySelector('#folderDetailSheet');
  const detailBody = osEl.querySelector('#folderDetailBody');
  const backBtn = osEl.querySelector('#folderBackBtn');

  let clockTimer = null;
  let seqTl = null;
  let peekLoopTl = null;
  let hoverWaveTw = null;
  let isOpeningFolder = false;
  let strengthsAnimatedOnce = false;

  function startFolderPeekLoop() {
    if (!folderPeeker || !sandraFolderBtn) return;
    if (peekLoopTl) peekLoopTl.kill();
    folderPeeker.classList.remove('is-giggling');

    if (prefersReducedMotion) {
      // Reduced motion: show her peeking without movement
      gsap.set(folderPeeker, { y: 0 });
      gsap.set(folderPeekBubble, { opacity: 1, scale: 1 });
      return;
    }

    gsap.set(folderPeeker, { y: 82 });
    gsap.set(folderPeekerPupils, { x: 0 });
    gsap.set(folderPeekerArm, { rotation: 0, transformOrigin: '56px 57px' });
    gsap.set(folderPeekBubble, { opacity: 0, scale: 0.85, y: 6 });
    gsap.set(folderPeekSparkles, { opacity: 0, y: 6, scale: 0.7 });

    peekLoopTl = gsap.timeline({ repeat: -1, repeatDelay: 4 });
    peekLoopTl
      // 1. Folder gives a tiny wiggle
      .to(sandraFolderBtn, { rotation: -4, duration: 0.08, ease: 'power1.inOut' })
      .to(sandraFolderBtn, { rotation: 4, duration: 0.09, ease: 'power1.inOut' })
      .to(sandraFolderBtn, { rotation: -2, duration: 0.08, ease: 'power1.inOut' })
      .to(sandraFolderBtn, { rotation: 0, duration: 0.08, ease: 'power1.out' })
      // 2. Top of her head & eyes peek over the folder, looking left then right
      .to(folderPeeker, { y: 36, duration: 0.32, ease: 'power2.out' })
      .to(folderPeekerPupils, { x: -2.4, duration: 0.22, ease: 'power1.inOut' })
      .to(folderPeekerPupils, { x: 2.4, duration: 0.28, ease: 'power1.inOut' })
      .to(folderPeekerPupils, { x: 0, duration: 0.16, ease: 'power1.out' })
      // 3. Pops up to shoulder height with a little bounce & smiles
      .to(folderPeeker, { y: 0, duration: 0.36, ease: 'back.out(1.9)' })
      // 4. Waves twice with "Psst, open me!" bubble
      .to(folderPeekBubble, { opacity: 1, scale: 1, y: 0, duration: 0.26, ease: 'back.out(1.5)' }, '<')
      .to(folderPeekerArm, { rotation: 18, duration: 0.16, ease: 'sine.inOut' })
      .to(folderPeekerArm, { rotation: -12, duration: 0.16, ease: 'sine.inOut' })
      .to(folderPeekerArm, { rotation: 18, duration: 0.16, ease: 'sine.inOut' })
      .to(folderPeekerArm, { rotation: 0, duration: 0.16, ease: 'sine.out' })
      // 5. Giggles, ducks down quickly, and folder wiggles again
      .add(() => folderPeeker.classList.add('is-giggling'))
      .to(folderPeeker, { y: -4, duration: 0.1, repeat: 3, yoyo: true, ease: 'sine.inOut' })
      .to(folderPeekBubble, { opacity: 0, scale: 0.85, duration: 0.18 }, '<')
      .to(folderPeeker, { y: 82, duration: 0.22, ease: 'power2.in' })
      .add(() => folderPeeker.classList.remove('is-giggling'))
      .to(sandraFolderBtn, { rotation: -4, duration: 0.08, ease: 'power1.inOut' })
      .to(sandraFolderBtn, { rotation: 4, duration: 0.08, ease: 'power1.inOut' })
      .to(sandraFolderBtn, { rotation: 0, duration: 0.08, ease: 'power1.out' });
  }

  function handleFolderHoverStart() {
    if (isOpeningFolder || prefersReducedMotion || !folderPeeker) return;
    if (peekLoopTl) peekLoopTl.pause();
    folderPeeker.classList.remove('is-giggling');
    gsap.to(folderPeeker, { y: 0, duration: 0.28, ease: 'back.out(1.6)' });
    gsap.to(folderPeekerPupils, { x: 0, duration: 0.15 });
    gsap.to(folderPeekBubble, { opacity: 1, scale: 1, y: 0, duration: 0.22 });
    if (hoverWaveTw) hoverWaveTw.kill();
    hoverWaveTw = gsap.fromTo(
      folderPeekerArm,
      { rotation: -10, transformOrigin: '56px 57px' },
      { rotation: 18, duration: 0.24, repeat: -1, yoyo: true, ease: 'sine.inOut' }
    );
  }

  function handleFolderHoverEnd() {
    if (isOpeningFolder || prefersReducedMotion) return;
    if (hoverWaveTw) {
      hoverWaveTw.kill();
      hoverWaveTw = null;
    }
    gsap.set(folderPeekerArm, { rotation: 0 });
    startFolderPeekLoop();
  }

  function updateClock() {
    if (!clockEl) return;
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function showFoldersGrid() {
    if (!detailView || !foldersGrid) return;
    detailView.hidden = true;
    foldersGrid.hidden = false;
    if (windowPeeker) windowPeeker.hidden = false;
    if (!prefersReducedMotion) {
      gsap.fromTo(
        folderTiles,
        { scale: 0.88, y: 12, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.34, stagger: 0.05, ease: 'back.out(1.4)' }
      );
    }
  }

  function animateAboutSection(aboutId) {
    if (prefersReducedMotion || !detailBody) return;

    if (aboutId === 'who-i-am') {
      const photo = detailBody.querySelector('.folder-page-about__media');
      const lines = detailBody.querySelectorAll('.folder-page-about__body > *');
      if (photo) gsap.fromTo(photo, { x: -28, opacity: 0, scale: 0.94 }, { x: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' });
      if (lines.length) gsap.fromTo(lines, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.36, stagger: 0.06, delay: 0.1, ease: 'power2.out' });
    } else if (aboutId === 'personality') {
      const cards = detailBody.querySelectorAll('.edu-card');
      if (cards.length) {
        gsap.fromTo(cards, { rotateX: -24, y: 18, opacity: 0 }, { rotateX: 0, y: 0, opacity: 1, duration: 0.48, stagger: 0.09, ease: 'back.out(1.4)' });
      }
    } else if (aboutId === 'interests') {
      const cards = detailBody.querySelectorAll('.edu-card');
      if (cards.length) {
        gsap.fromTo(
          cards,
          { scale: 0.78, rotation: (i) => (i % 2 === 0 ? -3 : 3), opacity: 0 },
          { scale: 1, rotation: 0, opacity: 1, duration: 0.42, stagger: 0.07, ease: 'back.out(1.6)' }
        );
      }
    } else if (aboutId === 'drives') {
      const cards = detailBody.querySelectorAll('.edu-card');
      if (cards.length) {
        gsap.fromTo(cards, { x: -26, opacity: 0 }, { x: 0, opacity: 1, duration: 0.38, stagger: 0.09, ease: 'power3.out' });
      }
    } else if (aboutId === 'strengths') {
      // Handled by initStrengthsPage() so entrance animates only once!
    } else if (aboutId === 'dreams') {
      const pro = detailBody.querySelector('.dream-card--pro');
      const personal = detailBody.querySelector('.dream-card--personal');
      const life = detailBody.querySelector('.dream-card--life');
      const aiHighlight = detailBody.querySelector('#aiEngineerHighlight');
      const closingWrap = detailBody.querySelector('#dreamsClosingWrap');

      const tl = gsap.timeline({
        onComplete: () => {
          [pro, personal, life].filter(Boolean).forEach((el) => gsap.set(el, { clearProps: 'all' }));
          if (aiHighlight) aiHighlight.classList.add('is-drawn');
          if (closingWrap) closingWrap.classList.add('is-shown');
        },
      });
      if (pro) tl.fromTo(pro, { x: -36, opacity: 0 }, { x: 0, opacity: 1, duration: 0.44, ease: 'power3.out' }, 0);
      if (personal) tl.fromTo(personal, { x: 36, opacity: 0 }, { x: 0, opacity: 1, duration: 0.44, ease: 'power3.out' }, 0.08);
      if (life) tl.fromTo(life, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.44, ease: 'power3.out' }, 0.16);
    } else if (aboutId === 'fun-facts') {
      const cards = detailBody.querySelectorAll('.funfact-card');
      if (cards.length) {
        gsap.fromTo(
          cards,
          { y: 18, scale: 0.94, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.4,
            stagger: 0.06,
            ease: 'back.out(1.4)',
            onComplete: () => gsap.set(cards, { clearProps: 'all' }),
          }
        );
      }
    } else if (aboutId === 'academic-timeline' || aboutId === 'important-milestones') {
      const milestones = detailBody.querySelectorAll('.journey-milestone');
      if (milestones.length) {
        gsap.fromTo(milestones, { x: -18, opacity: 0 }, { x: 0, opacity: 1, duration: 0.38, stagger: 0.09, ease: 'power2.out' });
      }
    } else if (aboutId === 'achievements-recognition') {
      const cards = detailBody.querySelectorAll('.edu-card');
      const cgpaEl = detailBody.querySelector('#cgpaCountVal');
      if (cards.length) {
        gsap.fromTo(cards, { rotateX: -20, y: 18, opacity: 0 }, { rotateX: 0, y: 0, opacity: 1, duration: 0.48, stagger: 0.12, ease: 'back.out(1.4)' });
      }
      if (cgpaEl) {
        const counter = { v: 0 };
        gsap.to(counter, {
          v: 9.03,
          duration: 1.0,
          delay: 0.22,
          ease: 'power2.out',
          onUpdate: () => {
            cgpaEl.textContent = counter.v.toFixed(2);
          },
        });
      }
    } else if (aboutId === 'events-workshops' || aboutId === 'memories-moments') {
      const cards = detailBody.querySelectorAll('.edu-card');
      if (cards.length) {
        gsap.fromTo(
          cards,
          { scale: 0.84, rotation: (i) => (i % 2 === 0 ? -2.5 : 2.5), opacity: 0 },
          { scale: 1, rotation: 0, opacity: 1, duration: 0.42, stagger: 0.08, ease: 'back.out(1.5)' }
        );
      }
    } else if (aboutId === 'leadership-participation') {
      const cards = detailBody.querySelectorAll('.edu-card');
      if (cards.length) {
        gsap.fromTo(cards, { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.38, stagger: 0.08, ease: 'power3.out' });
      }
    } else if (aboutId === 'motto') {
      const mottos = detailBody.querySelectorAll('.about-motto-card');
      if (mottos.length) {
        gsap.fromTo(mottos, { scale: 0.9, y: 18, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.5, stagger: 0.14, ease: 'back.out(1.4)' });
      }
    }
  }

  function openDirSection(folder, fileId) {
    const idx = folder.files.findIndex((f) => f.id === fileId);
    const file = folder.files[idx];
    if (!file || !detailBody) return;

    const prevFile = idx > 0 ? folder.files[idx - 1] : null;
    const nextFile = idx < folder.files.length - 1 ? folder.files[idx + 1] : null;

    detailBody.innerHTML = `
      <div class="about-doc-nav">
        <button type="button" class="folder-back-btn about-back-dir" id="aboutBackDirBtn" data-back-folder="${folder.id}">&larr; Back to ${folder.dirPath}</button>
        <div class="about-doc-pager">
          ${prevFile ? `<button type="button" class="folder-back-btn" data-about-id="${prevFile.id}">&larr; ${prevFile.num}</button>` : ''}
          ${nextFile ? `<button type="button" class="folder-back-btn" data-about-id="${nextFile.id}">${nextFile.num} &rarr;</button>` : ''}
        </div>
      </div>
      ${file.render()}
    `;

    detailBody.querySelector('#aboutBackDirBtn')?.addEventListener('click', () => openSubFolder(folder.id));
    detailBody.querySelectorAll('[data-about-id]').forEach((btn) => {
      btn.addEventListener('click', () => openDirSection(folder, btn.dataset.aboutId));
    });
    detailView.scrollTop = 0;
    if (fileId === 'who-i-am') initAboutCompare();
    if (fileId === 'personality') initPersonalityReactions();
    if (fileId === 'strengths') initStrengthsPage();
    if (fileId === 'dreams' && prefersReducedMotion) {
      detailBody.querySelector('#aiEngineerHighlight')?.classList.add('is-drawn');
      detailBody.querySelector('#dreamsClosingWrap')?.classList.add('is-shown');
    }
    if (fileId === 'memories-moments') initMemoriesSketchbook();
    if (fileId === 'interests') {
      const iCards = Array.from(detailBody.querySelectorAll('.interest-card'));
      iCards.forEach((c) => {
        c.addEventListener('click', () => {
          iCards.forEach((other) => other.classList.toggle('is-active', other === c));
        });
      });
    }
    animateAboutSection(fileId);
    detailBody.querySelector('#aboutBackDirBtn')?.focus({ preventScroll: true });
  }

  function initStrengthsPage() {
    const titleEl = detailBody.querySelector('#strengthsTitle');
    const gridEl = detailBody.querySelector('#strengthsGrid');
    const cards = Array.from(detailBody.querySelectorAll('.strength-card'));
    const quoteCard = detailBody.querySelector('#strengthsQuoteCard');
    if (!gridEl || !cards.length) return;

    function setActiveStrength(card) {
      gridEl.classList.add('has-active');
      cards.forEach((c) => c.classList.toggle('is-active', c === card));
    }

    function clearActiveStrength() {
      gridEl.classList.remove('has-active');
      cards.forEach((c) => c.classList.remove('is-active'));
    }

    cards.forEach((card) => {
      card.addEventListener('pointerenter', () => setActiveStrength(card));
      card.addEventListener('focus', () => setActiveStrength(card));
      card.addEventListener('click', () => setActiveStrength(card));
    });
    gridEl.addEventListener('pointerleave', clearActiveStrength);

    if (prefersReducedMotion || strengthsAnimatedOnce) {
      if (quoteCard) quoteCard.classList.add('is-drawn');
      return;
    }

    strengthsAnimatedOnce = true;

    // 1. Heading types in, then 6 cards flip up one by one with soft orange border glow
    const fullText = 'MY STRENGTHS';
    if (titleEl) titleEl.textContent = '';
    gsap.set(cards, { rotateX: -28, y: 20, opacity: 0, transformOrigin: '50% 100%' });

    const tl = gsap.timeline();
    if (titleEl) {
      const typer = { n: 0 };
      tl.to(typer, {
        n: fullText.length,
        duration: 0.45,
        ease: 'none',
        onUpdate: () => {
          titleEl.textContent = fullText.slice(0, Math.round(typer.n));
        },
      });
    }
    tl.to(cards, {
      rotateX: 0,
      y: 0,
      opacity: 1,
      duration: 0.45,
      stagger: 0.08,
      ease: 'back.out(1.4)',
      onStart: function () {
        cards.forEach((c) => c.classList.add('is-flip-glow'));
      },
      onComplete: () => {
        cards.forEach((c) => c.classList.remove('is-flip-glow'));
        gsap.set(cards, { clearProps: 'all' });
      },
    }).add(() => {
      if (quoteCard) quoteCard.classList.add('is-drawn');
    });
  }

  function initMemoriesSketchbook() {
    const spreadEl = detailBody.querySelector('#sketchbookSpread');
    const prevBtn = detailBody.querySelector('#sketchPrevBtn');
    const nextBtn = detailBody.querySelector('#sketchNextBtn');
    const pageLabel = detailBody.querySelector('#sketchPageLabel');
    const lightbox = detailBody.querySelector('#memoryLightbox');
    const lightboxImg = detailBody.querySelector('#memoryLightboxImg');
    const lightboxCap = detailBody.querySelector('#memoryLightboxCap');
    const lightboxClose = detailBody.querySelector('#memoryLightboxClose');
    if (!spreadEl) return;

    const MEMORY_PHOTOS = [
      { src: './images/memories/memory-01.jpg', cap: 'Comfort zones ♡', tilt: -2.5 },
      { src: './images/memories/memory-02.jpg', cap: 'Celebration smiles', tilt: 2.2 },
      { src: './images/memories/memory-03.jpg', cap: 'Chai & conversations', tilt: -1.8 },
      { src: './images/memories/memory-04.jpg', cap: 'Campus days', tilt: 2.6 },
      { src: './images/memories/memory-05.jpg', cap: 'Sunny afternoons', tilt: -2.2 },
      { src: './images/memories/memory-06.jpg', cap: 'Farewell & forever', tilt: 1.9 },
      { src: './images/memories/memory-07.jpg', cap: 'Best friends', tilt: -2.4 },
      { src: './images/memories/memory-08.jpg', cap: 'All smiles', tilt: 2.3 },
      { src: './images/memories/memory-09.jpg', cap: 'MPOWER · Team SHVASA', tilt: -1.6 },
      { src: './images/memories/memory-10.jpg', cap: 'Little moments', tilt: 2.4 },
      { src: './images/memories/memory-11.jpg', cap: 'Café laughs', tilt: -2.1 },
      { src: './images/memories/memory-12.jpg', cap: 'Rajagiri memories', tilt: 1.8 },
    ];

    const perPage = 4;
    const totalPages = Math.ceil(MEMORY_PHOTOS.length / perPage);
    let page = 0;

    function renderSpread() {
      const slice = MEMORY_PHOTOS.slice(page * perPage, page * perPage + perPage);
      const left = slice.slice(0, 2);
      const right = slice.slice(2, 4);

      const renderCard = (p) => `
        <button type="button" class="polaroid-card" data-photo-src="${p.src}" data-photo-cap="${p.cap}" style="--tilt:${p.tilt}deg;">
          <span class="polaroid-tape" aria-hidden="true"></span>
          <span class="polaroid-frame">
            <img src="${p.src}" alt="${p.cap}" loading="lazy" />
          </span>
          <span class="polaroid-cap">${p.cap}</span>
        </button>
      `;

      spreadEl.innerHTML = `
        <div class="sketchbook-leaf sketchbook-leaf--left">${left.map(renderCard).join('')}</div>
        <div class="sketchbook-gutter" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
        <div class="sketchbook-leaf sketchbook-leaf--right">${right.map(renderCard).join('')}</div>
      `;

      if (pageLabel) pageLabel.textContent = `Page ${page + 1} / ${totalPages}`;
      if (prevBtn) prevBtn.disabled = page === 0;
      if (nextBtn) nextBtn.disabled = page === totalPages - 1;

      spreadEl.querySelectorAll('.polaroid-card').forEach((card) => {
        card.addEventListener('click', () => {
          if (!lightbox || !lightboxImg || !lightboxCap) return;
          lightboxImg.src = card.dataset.photoSrc;
          lightboxImg.alt = card.dataset.photoCap;
          lightboxCap.textContent = card.dataset.photoCap;
          lightbox.hidden = false;
          lightboxClose?.focus({ preventScroll: true });
        });
      });

      if (!prefersReducedMotion) {
        gsap.fromTo(
          spreadEl.querySelectorAll('.polaroid-card'),
          { y: 14, opacity: 0, scale: 0.94 },
          { y: 0, opacity: 1, scale: 1, duration: 0.36, stagger: 0.06, ease: 'back.out(1.4)' }
        );
      }
    }

    prevBtn?.addEventListener('click', () => {
      if (page > 0) {
        page -= 1;
        renderSpread();
      }
    });

    nextBtn?.addEventListener('click', () => {
      if (page < totalPages - 1) {
        page += 1;
        renderSpread();
      }
    });

    lightboxClose?.addEventListener('click', () => {
      if (lightbox) lightbox.hidden = true;
    });
    lightbox?.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.hidden = true;
    });

    renderSpread();
  }

  function initPersonalityReactions() {
    const cards = Array.from(detailBody.querySelectorAll('.personality-card'));
    const reactor = detailBody.querySelector('#personalityReactor');
    const propEl = detailBody.querySelector('#reactorProp');
    const closingEl = detailBody.querySelector('#personalityClosing');
    if (!cards.length || !reactor || !propEl) return;

    const TRAIT_ICONS = {
      curious: '<svg viewBox="0 0 28 28"><circle cx="12" cy="12" r="6.5"/><path d="M17,17 L24,24"/></svg>',
      creative: '<svg viewBox="0 0 28 28"><path d="M10,20 L18,20 M14,5 A6,6 0 0,0 10,17 L18,17 A6,6 0 0,0 14,5 Z"/></svg>',
      determined: '<svg viewBox="0 0 28 28"><path d="M5,23 L13,10 L19,18 L23,14 L26,23 Z"/></svg>',
      thoughtful: '<svg viewBox="0 0 28 28"><path d="M14,24 C14,24 5,18 5,11 A5,5 0 0,1 14,8.5 A5,5 0 0,1 23,11 C23,18 14,24 14,24 Z"/></svg>',
      dreamer: '<svg viewBox="0 0 28 28"><path d="M7,20 L21,20 A4,4 0 0,0 21,12 A5.5,5.5 0 0,0 11,10.5 A4.5,4.5 0 0,0 7,20 Z"/></svg>',
      growing: '<svg viewBox="0 0 28 28"><path d="M14,24 L14,11 M14,17 C9,17 6,14 7,9 C12,9 14,12 14,17 Z M14,14 C19,14 22,11 21,6 C16,6 14,9 14,14 Z"/></svg>',
    };

    function activateTrait(card) {
      const trait = card.dataset.trait || 'idle';
      cards.forEach((c) => c.classList.toggle('is-active', c === card));
      reactor.dataset.reaction = trait;
      propEl.innerHTML = TRAIT_ICONS[trait] || '';
    }

    cards.forEach((card) => {
      card.addEventListener('pointerenter', () => activateTrait(card));
      card.addEventListener('focus', () => activateTrait(card));
      card.addEventListener('click', () => activateTrait(card));
    });

    if (closingEl) {
      if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        closingEl.classList.add('is-drawn');
      } else {
        const obs = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              closingEl.classList.add('is-drawn');
              obs.disconnect();
            }
          },
          { root: detailView, threshold: 0.2 }
        );
        obs.observe(closingEl);
      }
    }
  }

  function initAboutCompare() {
    const compareEl = detailBody.querySelector('#aboutCompare');
    const overlay = detailBody.querySelector('#aboutCompareOverlay');
    const divider = detailBody.querySelector('#aboutCompareDivider');
    const tagLeft = detailBody.querySelector('#aboutTagLeft');
    const tagRight = detailBody.querySelector('#aboutTagRight');
    if (!compareEl || !overlay || !divider) return;

    let pct = 50;
    let dragging = false;

    function apply(val) {
      pct = Math.max(0, Math.min(100, val));
      overlay.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      divider.style.left = `${pct}%`;
      divider.setAttribute('aria-valuenow', String(Math.round(pct)));
      if (tagLeft) tagLeft.style.opacity = pct < 20 ? '0' : '1';
      if (tagRight) tagRight.style.opacity = pct > 80 ? '0' : '1';
    }

    function updateFromClientX(clientX) {
      const rect = compareEl.getBoundingClientRect();
      if (!rect.width) return;
      apply(((clientX - rect.left) / rect.width) * 100);
    }

    apply(50);

    compareEl.addEventListener('pointerdown', (e) => {
      dragging = true;
      compareEl.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });
    compareEl.addEventListener('pointermove', (e) => {
      if (dragging) updateFromClientX(e.clientX);
    });
    compareEl.addEventListener('pointerup', () => {
      dragging = false;
    });
    compareEl.addEventListener('pointercancel', () => {
      dragging = false;
    });
    divider.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopPropagation();
        apply(pct - 8);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopPropagation();
        apply(pct + 8);
      }
    });
  }

  function openSubFolder(folderId) {
    const folder = OS_FOLDERS.find((f) => f.id === folderId);
    if (!folder || !detailView || !detailBody || !foldersGrid) return;

    detailBody.innerHTML = folder.render();
    foldersGrid.hidden = true;
    if (windowPeeker) windowPeeker.hidden = true;
    detailView.hidden = false;
    detailView.scrollTop = 0;

    if (folder.files) {
      const rows = Array.from(detailBody.querySelectorAll('[data-about-id]'));
      rows.forEach((btn) => {
        btn.addEventListener('click', () => openDirSection(folder, btn.dataset.aboutId));
      });
      if (!prefersReducedMotion && rows.length) {
        gsap.fromTo(rows, { x: -18, opacity: 0 }, { x: 0, opacity: 1, duration: 0.34, stagger: 0.05, delay: 0.14, ease: 'power2.out' });
      }
      setTimeout(() => rows[0]?.focus({ preventScroll: true }), 50);
    }

    if (!prefersReducedMotion && detailSheet) {
      gsap.fromTo(
        detailSheet,
        { y: 26, scaleY: 0.25, scaleX: 0.82, opacity: 0, transformOrigin: '50% 0%' },
        { y: 0, scaleY: 1, scaleX: 1, opacity: 1, duration: 0.44, ease: 'power3.out' }
      );
      const toolkitCards = detailSheet.querySelectorAll('.toolkit-card');
      if (toolkitCards.length) {
        gsap.fromTo(toolkitCards, { y: 18, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 0.4, stagger: 0.06, delay: 0.14, ease: 'back.out(1.4)' });
      }
      const achCgpaEl = detailSheet.querySelector('#achCgpaVal');
      if (achCgpaEl) {
        const c = { v: 0 };
        gsap.to(c, {
          v: 9.03,
          duration: 1.0,
          delay: 0.22,
          ease: 'power2.out',
          onUpdate: () => {
            achCgpaEl.textContent = c.v.toFixed(2);
          },
        });
      }
    }
    if (!folder.files) backBtn?.focus({ preventScroll: true });
  }

  function openSandraFolder() {
    if (isOpeningFolder || !sandraFolderBtn || !sandraWindow || !desktopStage) return;
    isOpeningFolder = true;

    if (prefersReducedMotion) {
      desktopStage.hidden = true;
      sandraWindow.hidden = false;
      foldersGrid.hidden = false;
      detailView.hidden = true;
      isOpeningFolder = false;
      return;
    }

    if (peekLoopTl) {
      peekLoopTl.kill();
      peekLoopTl = null;
    }
    if (hoverWaveTw) {
      hoverWaveTw.kill();
      hoverWaveTw = null;
    }

    sandraFolderBtn.classList.add('is-opening');
    gsap.set(sandraWindow, { scale: 0.22, opacity: 0, transformOrigin: '50% 50%' });
    gsap.set(windowPeeker, { x: 80, opacity: 0 });
    gsap.set(folderTiles, { scale: 0.55, y: 24, opacity: 0 });

    seqTl = gsap.timeline({
      onComplete: () => {
        seqTl = null;
        isOpeningFolder = false;
      },
    });

    seqTl
      // On click: she jumps up with sparkles before the folder opens
      .to(folderPeekBubble, { opacity: 0, duration: 0.12 }, 0)
      .to(folderPeeker, { y: -18, duration: 0.22, ease: 'back.out(2)' }, 0)
      .to(folderPeekSparkles, { opacity: 1, y: -10, scale: 1.15, duration: 0.24, ease: 'power2.out' }, 0)
      .to(folderPeeker, { y: 4, duration: 0.18, ease: 'power2.in' }, 0.24)
      .to(folderPeekSparkles, { opacity: 0, duration: 0.18 }, 0.28)
      // 3. Wiggle, swing folder open with warm golden light, then grow into a large window
      .to(sandraFolderBtn, { rotation: -7, duration: 0.08, ease: 'power1.inOut' })
      .to(sandraFolderBtn, { rotation: 7, duration: 0.09, ease: 'power1.inOut' })
      .to(sandraFolderBtn, { rotation: -5, duration: 0.08, ease: 'power1.inOut' })
      .to(sandraFolderBtn, { rotation: 0, scale: 1.18, duration: 0.34, ease: 'power2.out' })
      .add(() => {
        desktopStage.hidden = true;
        sandraWindow.hidden = false;
        foldersGrid.hidden = false;
        detailView.hidden = true;
      })
      .to(sandraWindow, { scale: 1, opacity: 1, duration: 0.48, ease: 'back.out(1.25)' })
      // 4. Mini character peeks in from the side
      .to(windowPeeker, { x: 0, opacity: 1, duration: 0.42, ease: 'back.out(1.5)' }, '-=0.12')
      // 5. Six folders pop out one by one
      .to(
        folderTiles,
        { scale: 1, y: 0, opacity: 1, duration: 0.38, stagger: 0.08, ease: 'back.out(1.6)' },
        '-=0.1'
      );
  }

  function returnToDesktop() {
    if (seqTl) {
      seqTl.kill();
      seqTl = null;
    }
    isOpeningFolder = false;
    if (sandraFolderBtn) {
      sandraFolderBtn.classList.remove('is-opening');
      gsap.set(sandraFolderBtn, { clearProps: 'transform,opacity' });
    }
    if (sandraWindow) {
      sandraWindow.hidden = true;
      gsap.set(sandraWindow, { clearProps: 'all' });
    }
    if (detailView) detailView.hidden = true;
    if (foldersGrid) foldersGrid.hidden = false;
    if (windowPeeker) windowPeeker.hidden = false;
    if (desktopStage) desktopStage.hidden = false;
    startFolderPeekLoop();
  }

  sandraFolderBtn?.addEventListener('click', openSandraFolder);
  sandraFolderBtn?.addEventListener('pointerenter', handleFolderHoverStart);
  sandraFolderBtn?.addEventListener('pointerleave', handleFolderHoverEnd);
  sandraFolderBtn?.addEventListener('focus', handleFolderHoverStart);
  sandraFolderBtn?.addEventListener('blur', handleFolderHoverEnd);

  windowPrevBtn?.addEventListener('click', returnToDesktop);

  folderTiles.forEach((btn) => {
    btn.addEventListener('click', () => openSubFolder(btn.dataset.folderId));
  });

  backBtn?.addEventListener('click', showFoldersGrid);

  osEl.addEventListener('keydown', (e) => {
    if (!sandraWindow || sandraWindow.hidden) return;

    // Inside open folder detail view
    if (detailView && !detailView.hidden) {
      const dirRows = Array.from(detailBody.querySelectorAll('.about-dir__row'));
      const aboutBackDir = detailBody.querySelector('#aboutBackDirBtn');

      if (e.key === 'Escape' || e.key === 'Backspace') {
        e.preventDefault();
        e.stopPropagation();
        if (aboutBackDir) {
          openSubFolder(aboutBackDir.dataset.backFolder || 'about');
        } else {
          showFoldersGrid();
        }
        return;
      }

      // 8-file ABOUT_ME/ directory navigation with Up / Down
      if (dirRows.length) {
        const curIdx = dirRows.indexOf(document.activeElement);
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          const delta = e.key === 'ArrowDown' ? 1 : -1;
          const nextIdx = curIdx === -1 ? 0 : (curIdx + delta + dirRows.length) % dirRows.length;
          dirRows[nextIdx].focus({ preventScroll: true });
          dirRows[nextIdx].scrollIntoView({ block: 'nearest', behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
        return;
      }

      // Inside a section page: Up / Down scrolls smoothly, Left / Right switches About Me sections
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const step = e.key === 'ArrowDown' ? 120 : -120;
        detailView.scrollBy({ top: step, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const pagerBtns = Array.from(detailBody.querySelectorAll('.about-doc-pager [data-about-id]'));
        if (pagerBtns.length) {
          const targetBtn =
            e.key === 'ArrowLeft'
              ? pagerBtns.find((b) => b.textContent.includes('←'))
              : pagerBtns.find((b) => b.textContent.includes('→'));
          if (targetBtn) {
            e.preventDefault();
            targetBtn.click();
          }
        }
      }
      return;
    }

    // Inside 6-folders grid
    if (e.key === 'Escape' || e.key === 'Backspace') {
      e.preventDefault();
      e.stopPropagation();
      returnToDesktop();
      return;
    }

    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
      e.preventDefault();
      const curIdx = folderTiles.indexOf(document.activeElement);
      if (curIdx === -1) {
        folderTiles[0]?.focus({ preventScroll: true });
        return;
      }
      const cols = window.innerWidth <= 820 ? 2 : 3;
      let nextIdx = curIdx;
      if (e.key === 'ArrowRight') nextIdx = (curIdx + 1) % folderTiles.length;
      if (e.key === 'ArrowLeft') nextIdx = (curIdx - 1 + folderTiles.length) % folderTiles.length;
      if (e.key === 'ArrowDown') nextIdx = (curIdx + cols) % folderTiles.length;
      if (e.key === 'ArrowUp') nextIdx = (curIdx - cols + folderTiles.length) % folderTiles.length;
      folderTiles[nextIdx]?.focus({ preventScroll: true });
    }
  });

  function open() {
    reset();
    osEl.hidden = false;
    desktopStage.hidden = false;
    updateClock();
    clockTimer = setInterval(updateClock, 1000);

    if (prefersReducedMotion) {
      startFolderPeekLoop();
      return;
    }

    gsap.fromTo(osEl, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.out' });
    gsap.fromTo(
      sandraFolderBtn,
      { scale: 0.78, y: 18, opacity: 0 },
      {
        scale: 1,
        y: 0,
        opacity: 1,
        duration: 0.45,
        delay: 0.12,
        ease: 'back.out(1.5)',
        onComplete: startFolderPeekLoop,
      }
    );
  }

  function reset() {
    if (seqTl) {
      seqTl.kill();
      seqTl = null;
    }
    if (peekLoopTl) {
      peekLoopTl.kill();
      peekLoopTl = null;
    }
    if (hoverWaveTw) {
      hoverWaveTw.kill();
      hoverWaveTw = null;
    }
    if (clockTimer) {
      clearInterval(clockTimer);
      clockTimer = null;
    }
    isOpeningFolder = false;
    if (sandraFolderBtn) {
      sandraFolderBtn.classList.remove('is-opening');
      gsap.set(sandraFolderBtn, { clearProps: 'all' });
    }
    if (sandraWindow) {
      sandraWindow.hidden = true;
      gsap.set(sandraWindow, { clearProps: 'all' });
    }
    if (windowPeeker) {
      windowPeeker.hidden = false;
      gsap.set(windowPeeker, { clearProps: 'all' });
    }
    folderTiles.forEach((t) => gsap.set(t, { clearProps: 'all' }));
    if (foldersGrid) foldersGrid.hidden = false;
    if (detailView) detailView.hidden = true;
    if (desktopStage) desktopStage.hidden = false;
    gsap.set(osEl, { clearProps: 'all' });
    osEl.hidden = true;
  }

  return { open, reset };
}
