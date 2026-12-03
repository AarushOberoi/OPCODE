(() => {
  const initStarfield = () => {
    const canvas = document.getElementById("starfield");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let stars = [];
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(180, Math.floor((canvas.width * canvas.height) / 9000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.4,
        a: Math.random() * 0.7 + 0.2,
        vx: (Math.random() - 0.5) * 0.15,
        vy: Math.random() * 0.25 + 0.08,
      }));
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.y > canvas.height) {
          s.y = 0;
          s.x = Math.random() * canvas.width;
        }
        if (s.x < 0) s.x = canvas.width;
        if (s.x > canvas.width) s.x = 0;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.a})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  };

  const initNavOverlay = () => {
    const trigger = document.querySelector(".nav-trigger");
    const overlay = document.querySelector(".nav-overlay");
    const backdrop = document.querySelector(".nav-overlay__backdrop");
    const closeBtn = document.querySelector(".nav-overlay__close");
    if (!trigger || !overlay) return;

    const open = () => {
      overlay.classList.add("nav-overlay--open");
      overlay.style.clipPath = "circle(150% at 100% 0)";
      overlay.setAttribute("aria-hidden", "false");
      if (backdrop) {
        backdrop.classList.add("nav-overlay__backdrop--open");
        backdrop.style.opacity = "1";
        backdrop.setAttribute("aria-hidden", "false");
      }
      trigger.setAttribute("aria-expanded", "true");
    };

    const close = () => {
      overlay.classList.remove("nav-overlay--open");
      overlay.style.clipPath = "";
      overlay.setAttribute("aria-hidden", "true");
      if (backdrop) {
        backdrop.classList.remove("nav-overlay__backdrop--open");
        backdrop.style.opacity = "0";
        backdrop.setAttribute("aria-hidden", "true");
      }
      trigger.setAttribute("aria-expanded", "false");
    };

    trigger.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    if (backdrop) backdrop.addEventListener("click", close);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  };

  const initReveals = () => {
    const heroLogo = document.querySelector(".hero__logo");
    if (heroLogo) {
      heroLogo.style.visibility = "visible";
      heroLogo.style.opacity = "1";
    }

    const revealEl = (el, delay = 0) => {
      el.style.transition = `opacity 0.6s ease ${delay}ms, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`;
      el.style.opacity = "1";
      el.style.transform = "none";
    };

    const targets = document.querySelectorAll(
      ".who-char, .who__right p, .h-panel .h-reveal, .xenium-highlight, .stats-section__inner"
    );

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              revealEl(entry.target);
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      targets.forEach((el) => io.observe(el));
    } else {
      targets.forEach((el) => revealEl(el));
    }
  };

  const initCounters = () => {
    const counters = document.querySelectorAll(".stat__count[data-target]");
    if (!counters.length) return;

    const animateCounter = (el) => {
      if (el.dataset.animated) return;
      el.dataset.animated = "1";
      const target = parseInt(el.dataset.target, 10) || 0;
      const duration = 1200;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased);
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      counters.forEach((el) => io.observe(el));
    } else {
      counters.forEach(animateCounter);
    }
  };

  const initTerminal = () => {
    const body = document.getElementById("terminal-body");
    if (!body || body.children.length > 0) return;

    const lines = [
      { prompt: "$", text: " opcode --init --collective=ipws", cls: "" },
      { prompt: ">", text: " Loading modules: [Design, Film, Robotics, AI/ML, Code]", cls: "" },
      { prompt: ">", text: " Members active: 40+ | Wins: 250+ | Xenium '26: 600+", cls: "" },
      { prompt: "✓", text: " SCIO · CREO · DOMINOR — System Online.", cls: "" },
    ];

    lines.forEach((line) => {
      const row = document.createElement("div");
      row.style.marginBottom = "0.5rem";
      row.style.fontFamily = "var(--font-mono, monospace)";
      const p = document.createElement("span");
      p.textContent = line.prompt;
      p.style.color = "#fd5c11";
      const t = document.createElement("span");
      t.textContent = line.text;
      row.appendChild(p);
      row.appendChild(t);
      body.appendChild(row);
    });
  };

  const boot = () => {
    initStarfield();
    initNavOverlay();
    initReveals();
    initCounters();
    initTerminal();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
