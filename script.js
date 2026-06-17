const copy = {
  zh: {
    brand: "林曜辰",
    navAbout: "關於",
    navWork: "事蹟",
    navContact: "聯絡",
    heroEyebrow: "數位產品設計師 / 前端實驗者",
    heroTitle: "把冷冰冰的介面，做成會呼吸的體驗。",
    heroText: "我是林曜辰，熱衷互動設計、聲音合成、攝影與資料視覺化。喜歡把複雜資訊整理成漂亮、快速、讓人願意停留的網站。",
    tagOne: "網頁動畫",
    tagTwo: "創意程式",
    tagThree: "產品思維",
    chipOne: "98% 好奇心",
    chipTwo: "12 個個人專案",
    marqueeOne: "介面動態",
    marqueeTwo: "生成藝術",
    marqueeThree: "AI 工具",
    marqueeFour: "城市攝影",
    marqueeFive: "爵士鋼琴",
    marqueeOneClone: "介面動態",
    marqueeTwoClone: "生成藝術",
    marqueeThreeClone: "AI 工具",
    marqueeFourClone: "城市攝影",
    marqueeFiveClone: "爵士鋼琴",
    aboutEyebrow: "關於我",
    aboutTitle: "一個介於設計、工程與故事之間的人。",
    aboutCardOneTitle: "專長",
    aboutCardOneText: "擅長建立設計系統、互動原型、響應式版面與微動畫，習慣從使用者任務反推介面節奏。",
    aboutCardTwoTitle: "個性",
    aboutCardTwoText: "冷靜但很愛玩，能在白板前拆問題，也能在凌晨三點調一個剛剛好的 easing。",
    aboutCardThreeTitle: "興趣",
    aboutCardThreeText: "底片攝影、合成器、城市散步、咖啡豆研究，以及把日常資料做成奇怪但好看的圖。",
    workEyebrow: "事蹟與計畫",
    workTitle: "一些虛構但很像真的亮點。",
    workOneTitle: "推出 Aurora Desk",
    workOneText: "一套以情緒與專注度調整色彩的個人儀表板，入選 Taipei Indie Interface Showcase。",
    workTwoTitle: "完成 30 天互動實驗",
    workTwoText: "每天發布一個使用 Canvas、Web Audio 或資料動畫的小作品，累積超過 80,000 次瀏覽。",
    workThreeTitle: "設計 FlowBank App",
    workThreeText: "替虛構金融科技產品建立原型，把新手匯款流程從 7 步縮短為 3 步。",
    statOne: "完成原型",
    statTwo: "公開演講",
    statThree: "跨域專案",
    statFour: "收藏靈感截圖",
    contactEyebrow: "聯絡我",
    contactTitle: "有很怪、很美、很難的點子嗎？一起把它做出來。"
  },
  en: {
    brand: "Yo-Chen Lin",
    navAbout: "About",
    navWork: "Milestones",
    navContact: "Contact",
    heroEyebrow: "Digital Product Designer / Front-end Experimenter",
    heroTitle: "Turning cold interfaces into experiences that breathe.",
    heroText: "I am Yo-Chen Lin, obsessed with interaction design, sound synthesis, photography, and data visualization. I turn complex information into fast, beautiful websites people actually want to explore.",
    tagOne: "Web Animation",
    tagTwo: "Creative Coding",
    tagThree: "Product Thinking",
    chipOne: "98% curiosity",
    chipTwo: "12 personal projects",
    marqueeOne: "UI Motion",
    marqueeTwo: "Generative Art",
    marqueeThree: "AI Tools",
    marqueeFour: "Urban Photo",
    marqueeFive: "Jazz Piano",
    marqueeOneClone: "UI Motion",
    marqueeTwoClone: "Generative Art",
    marqueeThreeClone: "AI Tools",
    marqueeFourClone: "Urban Photo",
    marqueeFiveClone: "Jazz Piano",
    aboutEyebrow: "About",
    aboutTitle: "A person somewhere between design, engineering, and story.",
    aboutCardOneTitle: "Craft",
    aboutCardOneText: "I build design systems, interactive prototypes, responsive layouts, and motion details shaped around real user tasks.",
    aboutCardTwoTitle: "Personality",
    aboutCardTwoText: "Calm, playful, and happy to untangle a problem at the whiteboard or tune one perfect easing curve at 3 a.m.",
    aboutCardThreeTitle: "Interests",
    aboutCardThreeText: "Film photography, synthesizers, city walks, coffee beans, and making everyday data look strange in a good way.",
    workEyebrow: "Milestones",
    workTitle: "Fictional highlights that feel oddly plausible.",
    workOneTitle: "Launched Aurora Desk",
    workOneText: "A personal dashboard that adapts color to mood and focus, selected for Taipei Indie Interface Showcase.",
    workTwoTitle: "Finished 30 Days of Interaction",
    workTwoText: "Published a daily Canvas, Web Audio, or data animation sketch and reached more than 80,000 views.",
    workThreeTitle: "Designed FlowBank App",
    workThreeText: "Prototyped a fictional fintech product and reduced the first transfer flow from seven steps to three.",
    statOne: "Prototypes",
    statTwo: "Talks",
    statThree: "Cross-field Projects",
    statFour: "Inspiration Screenshots",
    contactEyebrow: "Contact",
    contactTitle: "Have a weird, beautiful, difficult idea? Let us make it real."
  }
};

const root = document.documentElement;
const langButton = document.querySelector("#lang-toggle");
const themeButton = document.querySelector("#theme-toggle");
let currentLang = "zh";

function setLanguage(lang) {
  currentLang = lang;
  root.lang = lang === "zh" ? "zh-Hant" : "en";

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = copy[lang][key];
  });

  langButton.textContent = lang === "zh" ? "EN" : "中";
  langButton.setAttribute("aria-label", lang === "zh" ? "切換至英文" : "Switch to Traditional Chinese");
  document.title = lang === "zh" ? "林曜辰 | 互動式個人電子名片" : "Yo-Chen Lin | Interactive Profile Card";

  if (window.gsap) {
    gsap.fromTo("[data-i18n]", { y: 8, opacity: 0.35 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.012, ease: "power2.out" });
  }
}

langButton.addEventListener("click", () => setLanguage(currentLang === "zh" ? "en" : "zh"));

themeButton.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("profile-theme", next);
  burstThemeParticles();
});

const savedTheme = localStorage.getItem("profile-theme");
if (savedTheme) root.dataset.theme = savedTheme;

function setupRevealAnimation() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!window.gsap) {
    revealItems.forEach((item) => item.classList.remove("reveal"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      gsap.to(entry.target, {
        opacity: 1,
        y: 0,
        scale: 1,
        rotate: 0,
        duration: 0.85,
        ease: "back.out(1.2)"
      });
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.16 });

  revealItems.forEach((item) => observer.observe(item));

  gsap.to(".portrait-card", {
    y: -18,
    rotate: 1.4,
    duration: 3.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".floating-chip", {
    y: -12,
    duration: 1.8,
    repeat: -1,
    yoyo: true,
    stagger: 0.4,
    ease: "sine.inOut"
  });

  gsap.fromTo(".site-header", { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" });
}

function animateStats() {
  const stats = document.querySelectorAll(".stat strong");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const target = Number(entry.target.dataset.count);
      const state = { value: 0 };
      if (window.gsap) {
        gsap.to(state, {
          value: target,
          duration: 1.7,
          ease: "power3.out",
          onUpdate: () => entry.target.textContent = Math.round(state.value)
        });
      } else {
        entry.target.textContent = target;
      }
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.4 });

  stats.forEach((stat) => observer.observe(stat));
}

const backgroundCanvas = document.querySelector("#orb-canvas");
const backgroundCtx = backgroundCanvas.getContext("2d");
const particles = [];
let pointerX = 0;
let pointerY = 0;

function resizeBackground() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  backgroundCanvas.width = Math.floor(window.innerWidth * ratio);
  backgroundCanvas.height = Math.floor(window.innerHeight * ratio);
  backgroundCanvas.style.width = `${window.innerWidth}px`;
  backgroundCanvas.style.height = `${window.innerHeight}px`;
  backgroundCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function createParticles() {
  particles.length = 0;
  const count = Math.min(96, Math.max(42, Math.floor(window.innerWidth / 18)));
  for (let index = 0; index < count; index++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: Math.random() * 3 + 0.8,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      hue: [166, 218, 318, 224][Math.floor(Math.random() * 4)]
    });
  }
}

function drawBackground() {
  backgroundCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles.forEach((particle) => {
    const dx = pointerX - particle.x;
    const dy = pointerY - particle.y;
    const distance = Math.hypot(dx, dy) || 1;

    if (distance < 160) {
      particle.x -= dx / distance * 0.7;
      particle.y -= dy / distance * 0.7;
    }

    particle.x += particle.vx;
    particle.y += particle.vy;
    if (particle.x < -20) particle.x = window.innerWidth + 20;
    if (particle.x > window.innerWidth + 20) particle.x = -20;
    if (particle.y < -20) particle.y = window.innerHeight + 20;
    if (particle.y > window.innerHeight + 20) particle.y = -20;

    const gradient = backgroundCtx.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, particle.radius * 12);
    gradient.addColorStop(0, `hsla(${particle.hue}, 95%, 68%, 0.42)`);
    gradient.addColorStop(1, `hsla(${particle.hue}, 95%, 68%, 0)`);
    backgroundCtx.fillStyle = gradient;
    backgroundCtx.beginPath();
    backgroundCtx.arc(particle.x, particle.y, particle.radius * 12, 0, Math.PI * 2);
    backgroundCtx.fill();
  });
  requestAnimationFrame(drawBackground);
}

const portraitCanvas = document.querySelector("#portrait-canvas");
const portraitCtx = portraitCanvas.getContext("2d");
let portraitTime = 0;

function drawPortrait() {
  const width = portraitCanvas.width;
  const height = portraitCanvas.height;
  portraitTime += 0.012;
  portraitCtx.clearRect(0, 0, width, height);

  const background = portraitCtx.createLinearGradient(0, 0, width, height);
  background.addColorStop(0, "#11152a");
  background.addColorStop(0.48, "#20284f");
  background.addColorStop(1, "#05060d");
  portraitCtx.fillStyle = background;
  portraitCtx.fillRect(0, 0, width, height);

  for (let i = 0; i < 54; i++) {
    const x = (Math.sin(portraitTime * 0.8 + i) * 0.5 + 0.5) * width;
    const y = (i / 54) * height + Math.sin(portraitTime + i * 0.4) * 18;
    portraitCtx.strokeStyle = `hsla(${180 + i * 3}, 95%, 68%, ${0.08 + i / 680})`;
    portraitCtx.lineWidth = 2;
    portraitCtx.beginPath();
    portraitCtx.moveTo(0, y);
    portraitCtx.bezierCurveTo(width * 0.25, y - 90, x, y + 90, width, y - 30);
    portraitCtx.stroke();
  }

  portraitCtx.save();
  portraitCtx.translate(width * 0.5, height * 0.53);
  portraitCtx.rotate(Math.sin(portraitTime) * 0.03);

  const head = portraitCtx.createRadialGradient(-44, -86, 20, 0, -80, 190);
  head.addColorStop(0, "#ffe0cb");
  head.addColorStop(0.52, "#b982ff");
  head.addColorStop(1, "#1f8fff");
  portraitCtx.fillStyle = head;
  portraitCtx.beginPath();
  portraitCtx.ellipse(0, -116, 116, 146, 0, 0, Math.PI * 2);
  portraitCtx.fill();

  portraitCtx.fillStyle = "rgba(5, 6, 13, 0.86)";
  portraitCtx.beginPath();
  portraitCtx.ellipse(0, 138, 170, 220, 0, Math.PI, 0);
  portraitCtx.fill();

  portraitCtx.strokeStyle = "rgba(120, 247, 209, 0.9)";
  portraitCtx.lineWidth = 8;
  portraitCtx.beginPath();
  portraitCtx.arc(-42, -132, 28, 0, Math.PI * 2);
  portraitCtx.arc(42, -132, 28, 0, Math.PI * 2);
  portraitCtx.moveTo(-14, -132);
  portraitCtx.lineTo(14, -132);
  portraitCtx.stroke();

  portraitCtx.fillStyle = "rgba(255, 255, 255, 0.82)";
  portraitCtx.beginPath();
  portraitCtx.arc(-42, -132, 5, 0, Math.PI * 2);
  portraitCtx.arc(42, -132, 5, 0, Math.PI * 2);
  portraitCtx.fill();

  portraitCtx.strokeStyle = "rgba(255, 255, 255, 0.62)";
  portraitCtx.lineWidth = 5;
  portraitCtx.beginPath();
  portraitCtx.arc(0, -82, 34, 0.18, Math.PI - 0.18);
  portraitCtx.stroke();
  portraitCtx.restore();

  requestAnimationFrame(drawPortrait);
}

function burstThemeParticles() {
  if (!window.gsap) return;
  gsap.fromTo(".site-header", { scale: 0.98 }, { scale: 1, duration: 0.42, ease: "elastic.out(1, 0.45)" });
  gsap.fromTo(".glass-card, .timeline-item, .stat, .contact-panel", {
    borderColor: "rgba(120, 247, 209, 0.9)"
  }, {
    borderColor: "var(--line)",
    duration: 1,
    stagger: 0.025,
    ease: "power2.out"
  });
}

window.addEventListener("pointermove", (event) => {
  pointerX = event.clientX;
  pointerY = event.clientY;
});

window.addEventListener("resize", () => {
  resizeBackground();
  createParticles();
});

window.addEventListener("load", () => {
  setupRevealAnimation();
  animateStats();
});

resizeBackground();
createParticles();
drawBackground();
drawPortrait();
setLanguage("zh");
