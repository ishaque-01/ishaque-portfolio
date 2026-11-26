/**
 * Muhammad Ishaque — Portfolio Interactive Logic
 * Features:
 * 1. Background particle/constellation canvas with Web Worker fallback to keep animating across tab switches.
 * 2. Draggable & floating skills physics in About section with delta-time continuity.
 * 3. Beautiful Tech Stack cards with proficiency tiers, status pips, and live project cross-highlighting (zero percentage bars).
 * 4. Continuous marquee with interactive glow on hover.
 * 5. Interactive 3D tilt project cards with category filtering.
 * 6. Contact form validation and smooth scroll progress.
 */

document.addEventListener("DOMContentLoaded", () => {
  /* ==========================================================================
     1. CONTINUOUS BACKGROUND CANVAS ANIMATION (WORKS ACROSS TAB SWITCHES)
     ========================================================================== */
  const canvas = document.getElementById("bg-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    // Particle nodes
    const particleCount = Math.min(50, Math.floor((width * height) / 22000));
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 1.8 + 1,
        alpha: Math.random() * 0.45 + 0.2,
        color: Math.random() > 0.45 ? "49, 121, 198" : "136, 189, 223", // #3179C6 & #88BDDF
      });
    }

    // Interactive mouse glow
    const mouse = { x: -1000, y: -1000, radius: 140 };
    window.addEventListener("pointermove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    window.addEventListener("pointerleave", () => {
      mouse.x = -1000;
      mouse.y = -1000;
    });

    let lastTime = performance.now();

    function updateSimulation(dt) {
      // Step all particles based on wall-clock delta time
      const speedFactor = Math.min(dt / 16.67, 3); // normalized to ~60fps step

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx * speedFactor;
        p.y += p.vy * speedFactor;

        // Wrap edges seamlessly
        if (p.x < 0) p.x = width;
        else if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        else if (p.y > height) p.y = 0;

        // Mouse gentle repel
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius && dist > 0) {
          const force = (mouse.radius - dist) / mouse.radius;
          p.x += (dx / dist) * force * 2;
          p.y += (dy / dist) * force * 2;
        }
      }
    }

    function renderCanvas() {
      ctx.clearRect(0, 0, width, height);

      // Draw constellation connections
      const maxDist = 130;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * 0.2;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(136, 189, 223, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw particle nodes (flat, no glow)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();
      }
    }

    // Main render loop
    function loop(currentTime) {
      const dt = currentTime - lastTime;
      lastTime = currentTime;
      updateSimulation(dt);
      renderCanvas();
      requestAnimationFrame(loop);
    }
    requestAnimationFrame((t) => {
      lastTime = t;
      loop(t);
    });

    // Background step hook for canvas
    window.__stepCanvasSimulation = (dt) => {
      updateSimulation(dt);
    };
  }

  /* ==========================================================================
     2. FLOATING & DRAGGABLE TECH CARDS (ABOUT SECTION)
     Features:
     - Random spawning within container bounds.
     - Varied animations (tilt, pulse, bob, glow, pendulum, wave) with randomized phase.
     - Interactive drag & throw physics.
     - Continues moving in background when tab is hidden / browser minimized.
     ========================================================================== */
  const wrapper = document.getElementById("skills");
  let cardData = [];
  let updateFloatingCards = null;

  if (wrapper) {
    const cards = wrapper.querySelectorAll(".floating-card");
    let activeCard = null;
    let startX = 0,
      startY = 0;
    let initialX = 0,
      initialY = 0;
    let highestZ = 10;

    const animClasses = [
      "anim-pulse",
      "anim-tilt",
      "anim-bob",
      "anim-glow",
      "anim-pendulum",
      "anim-wave",
    ];

    // Brand accent colors mapped to theme palette
    const techColorMap = {
      Java: "#3179C6",
      Python: "#3179C6",
      JavaScript: "#88BDDF",
      Dart: "#3179C6",
      Go: "#88BDDF",
      Flutter: "#88BDDF",
      Android: "#3179C6",
      MySQL: "#3179C6",
      SQLite: "#88BDDF",
      HTML5: "#3179C6",
      CSS3: "#88BDDF",
      Git: "#737369",
    };

    const initCards = () => {
      const maxW = wrapper.clientWidth || 1000;
      const maxH = wrapper.clientHeight || 560;

      cardData = Array.from(cards).map((card, index) => {
        card.style.right = "auto";
        card.style.bottom = "auto";

        const tech = card.dataset.tech || "";
        if (tech && techColorMap[tech]) {
          card.style.setProperty("--card-accent", techColorMap[tech]);
        }

        // Assign one of the distinct CSS animations with randomized duration & delay
        const inner = card.querySelector(".floating-card__inner") || card;
        const animClass = animClasses[index % animClasses.length];
        inner.classList.add(animClass);

        const duration = (3.4 + (index * 0.45) % 2.6).toFixed(2);
        const delay = -((index * 0.73) % 4.5).toFixed(2);
        inner.style.animationDuration = `${duration}s`;
        inner.style.animationDelay = `${delay}s`;

        // Calculate card dimensions
        const cardW = card.offsetWidth || 135;
        const cardH = card.offsetHeight || 50;

        const maxX = Math.max(10, maxW - cardW - 20);
        const maxY = Math.max(10, maxH - cardH - 20);

        // Random initial coordinates spread across the arena
        const randX = Math.floor(Math.random() * maxX) + 10;
        const randY = Math.floor(Math.random() * maxY) + 10;

        // Random velocities with organic angles and minimum speed
        const speed = 0.42 + Math.random() * 0.48; // 0.42 - 0.90 px per frame
        const angle = Math.random() * Math.PI * 2;
        let vx = Math.cos(angle) * speed;
        let vy = Math.sin(angle) * speed;
        if (Math.abs(vx) < 0.28) vx = vx < 0 ? -0.38 : 0.38;
        if (Math.abs(vy) < 0.28) vy = vy < 0 ? -0.38 : 0.38;

        const item = {
          el: card,
          x: randX,
          y: randY,
          vx: vx,
          vy: vy,
        };

        card.style.left = item.x + "px";
        card.style.top = item.y + "px";
        return item;
      });
    };

    // Initialize random positions
    initCards();

    // Re-clamp on window resize so cards never escape the container bounds
    window.addEventListener("resize", () => {
      const maxW = wrapper.clientWidth;
      const maxH = wrapper.clientHeight;
      cardData.forEach((item) => {
        const cardW = item.el.offsetWidth || 135;
        const cardH = item.el.offsetHeight || 50;
        if (item.x > maxW - cardW) item.x = Math.max(0, maxW - cardW);
        if (item.y > maxH - cardH) item.y = Math.max(0, maxH - cardH);
        item.el.style.left = item.x + "px";
        item.el.style.top = item.y + "px";
      });
    });

    // Dragging physics
    cardData.forEach((item) => {
      const onStart = (clientX, clientY) => {
        activeCard = item;
        highestZ++;
        item.el.style.zIndex = highestZ;
        startX = clientX;
        startY = clientY;
        initialX = item.x;
        initialY = item.y;
      };

      item.el.addEventListener("mousedown", (e) => {
        onStart(e.clientX, e.clientY);
        e.preventDefault();
      });

      item.el.addEventListener(
        "touchstart",
        (e) => {
          if (e.touches.length === 1) {
            onStart(e.touches[0].clientX, e.touches[0].clientY);
          }
        },
        { passive: true },
      );
    });

    const onMove = (clientX, clientY) => {
      if (!activeCard) return;
      const dx = clientX - startX;
      const dy = clientY - startY;

      const maxW = wrapper.clientWidth - activeCard.el.offsetWidth;
      const maxH = wrapper.clientHeight - activeCard.el.offsetHeight;

      activeCard.x = Math.max(0, Math.min(initialX + dx, maxW));
      activeCard.y = Math.max(0, Math.min(initialY + dy, maxH));

      activeCard.el.style.left = activeCard.x + "px";
      activeCard.el.style.top = activeCard.y + "px";
    };

    window.addEventListener("mousemove", (e) => onMove(e.clientX, e.clientY));
    window.addEventListener(
      "touchmove",
      (e) => {
        if (activeCard && e.touches.length === 1) {
          onMove(e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: true },
    );

    const onEnd = () => {
      activeCard = null;
    };
    window.addEventListener("mouseup", onEnd);
    window.addEventListener("touchend", onEnd);

    let lastFloatTime = performance.now();

    updateFloatingCards = (dt) => {
      const maxW = wrapper.clientWidth;
      const maxH = wrapper.clientHeight;
      if (!maxW || !maxH) return;
      const step = Math.min(dt / 16.67, 3);

      cardData.forEach((item) => {
        if (item !== activeCard) {
          item.x += item.vx * step;
          item.y += item.vy * step;

          const cardW = item.el.offsetWidth || 135;
          const cardH = item.el.offsetHeight || 50;

          // Wall collision detection & bounce
          if (item.x <= 0) {
            item.x = 0;
            item.vx = Math.abs(item.vx);
          } else if (item.x >= maxW - cardW) {
            item.x = maxW - cardW;
            item.vx = -Math.abs(item.vx);
          }

          if (item.y <= 0) {
            item.y = 0;
            item.vy = Math.abs(item.vy);
          } else if (item.y >= maxH - cardH) {
            item.y = maxH - cardH;
            item.vy = -Math.abs(item.vy);
          }

          item.el.style.left = item.x + "px";
          item.el.style.top = item.y + "px";
        }
      });
    };

    function animateCards(time) {
      if (!document.hidden) {
        const dt = time - lastFloatTime;
        lastFloatTime = time;
        updateFloatingCards(dt);
      }
      requestAnimationFrame(animateCards);
    }

    requestAnimationFrame((t) => {
      lastFloatTime = t;
      animateCards(t);
    });
  }

  /* ==========================================================================
     UNIFIED BACKGROUND SIMULATION (KEEPS ANIMATING ON TAB SWITCH / MINIMIZE)
     Uses Web Worker tick loop unaffected by browser tab throttle/pause.
     ========================================================================== */
  let lastBackgroundTick = performance.now();

  const stepBackgroundSimulations = (dt) => {
    if (typeof updateFloatingCards === "function") {
      updateFloatingCards(dt);
    }
    if (typeof window.__stepCanvasSimulation === "function") {
      window.__stepCanvasSimulation(dt);
    }
  };

  try {
    const workerBlob = new Blob(
      [
        `
        let timer = null;
        self.onmessage = function(e) {
          if (e.data === 'start') {
            if (!timer) timer = setInterval(() => self.postMessage('tick'), 1000 / 30);
          } else if (e.data === 'stop') {
            clearInterval(timer);
            timer = null;
          }
        };
      `,
      ],
      { type: "application/javascript" },
    );
    const bgWorker = new Worker(URL.createObjectURL(workerBlob));
    bgWorker.onmessage = () => {
      if (document.hidden) {
        const now = performance.now();
        const dt = now - lastBackgroundTick;
        lastBackgroundTick = now;
        stepBackgroundSimulations(dt);
      }
    };

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        lastBackgroundTick = performance.now();
        bgWorker.postMessage("start");
      } else {
        bgWorker.postMessage("stop");
        lastBackgroundTick = performance.now();
      }
    });
  } catch {
    // Fallback: sync delta on visibility return
    document.addEventListener("visibilitychange", () => {
      lastBackgroundTick = performance.now();
    });
  }

  /* ==========================================================================
     3. DATA-DRIVEN SECTIONS (TECH STACK, PROJECTS, CONTACT)
     ========================================================================== */
  const { site, techStack, projects } = PORTFOLIO;
  const linkedinUrl = site.linkedin
    ? /^https?:\/\//i.test(site.linkedin)
      ? site.linkedin
      : `https://${site.linkedin}`
    : "";
  const socialLinks = [
    site.githubUser && {
      id: "nav-github",
      href: `https://github.com/${site.githubUser}`,
    },
    linkedinUrl && { id: "nav-linkedin", href: linkedinUrl },
  ].filter(Boolean);
  socialLinks.forEach(({ id, href }) => {
    const link = document.getElementById(id);
    if (link) link.href = href;
  });
  ["nav-github", "nav-linkedin"].forEach((id) => {
    const link = document.getElementById(id);
    if (link && !socialLinks.some((social) => social.id === id)) {
      link.hidden = true;
    }
  });
  const $ = (id) => document.getElementById(id);

  // Tiny DOM helper
  const h = (tag, props = {}, ...kids) => {
    const node = document.createElement(tag);
    for (const [key, val] of Object.entries(props)) {
      if (val == null || val === false) continue;
      if (key === "class") node.className = val;
      else if (key === "text") node.textContent = val;
      else if (key === "style") node.style.cssText = val;
      else node.setAttribute(key, val === true ? "" : val);
    }
    kids.flat().forEach((kid) => kid != null && node.append(kid));
    return node;
  };

  /* Scroll Reveal Observer */
  const io =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) =>
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }),
          { threshold: 0.12, rootMargin: "0px 0px -4% 0px" },
        )
      : null;

  const watch = (node, delay = 0) => {
    node.classList.add("reveal");
    node.style.setProperty("--d", delay);
    if (io) io.observe(node);
    else node.classList.add("is-visible");
  };

  document
    .querySelectorAll(".reveal")
    .forEach((node) => watch(node, Number(node.dataset.delay) || 0));

  /* ==========================================================================
     EDUCATION SECTION RENDERING & COLLAPSIBLE COURSEWORK
     ========================================================================== */
  const educationGrid = $("education-grid");
  const educationData = PORTFOLIO.education;
  const expandBtn = $("education-expand-btn");
  const collapsible = $("education-collapsible");
  const expandText = expandBtn ? expandBtn.querySelector(".education__expand-text") : null;

  if (educationGrid && educationData && Array.isArray(educationData.subjects)) {
    educationGrid.replaceChildren();
    const totalSubjects = educationData.subjects.length;

    if (expandText) {
      expandText.textContent = `View Core Subjects (${totalSubjects})`;
    }

    educationData.subjects.forEach((subj, idx) => {
      const card = h(
        "article",
        {
          class: "subject-card",
          style: `--subject-accent: ${subj.color || "var(--cyan-400)"}`,
          "data-delay": String((idx % 3) + 1),
        },
        h(
          "div",
          { class: "subject-card__header" },
          h(
            "div",
            { class: "subject-card__identity" },
            h("span", { class: "subject-card__icon", "aria-hidden": "true" }, subj.icon || "⚡"),
            h("span", { class: "subject-card__code" }, subj.code),
          ),
          h("h3", { class: "subject-card__title" }, subj.name),
        ),
        h("p", { class: "subject-card__desc" }, subj.description),
        h(
          "div",
          { class: "subject-card__tags" },
          (subj.tags || []).map((tag) => h("span", { class: "subject-card__tag" }, tag)),
        ),
      );

      educationGrid.appendChild(card);
    });

    if (expandBtn && collapsible) {
      expandBtn.addEventListener("click", () => {
        const isExpanded = collapsible.classList.toggle("is-expanded");
        expandBtn.classList.toggle("is-expanded", isExpanded);
        expandBtn.setAttribute("aria-expanded", String(isExpanded));
        collapsible.setAttribute("aria-hidden", String(!isExpanded));

        if (expandText) {
          expandText.textContent = isExpanded
            ? "Hide Core Subjects"
            : `View Core Subjects (${totalSubjects})`;
        }

        if (isExpanded) {
          const cards = collapsible.querySelectorAll(".subject-card");
          cards.forEach((c) => c.classList.add("is-visible"));
        }
      });

      // Quick-expand if user clicks "Education & Core Subjects" button from Hero
      const heroEduBtn = document.querySelector('a[href="#education"].btn');
      if (heroEduBtn) {
        heroEduBtn.addEventListener("click", () => {
          if (!collapsible.classList.contains("is-expanded")) {
            expandBtn.click();
          }
        });
      }
    }
  }

  /* ==========================================================================
     EXPERIENCE & CERTIFICATIONS SECTION RENDERING
     ========================================================================== */
  const experienceList = $("experience-list");
  const experienceData = PORTFOLIO.experience;

  if (experienceList && Array.isArray(experienceData)) {
    experienceList.replaceChildren();

    experienceData.forEach((exp, idx) => {
      const card = h(
        "article",
        {
          class: "experience-card reveal",
          "data-delay": String(idx + 1),
        },
        h(
          "div",
          { class: "experience-card__header" },
          h(
            "div",
            { class: "experience-card__identity" },
            h("div", { class: "experience-card__icon", "aria-hidden": "true" }, "💼"),
            h(
              "div",
              {},
              h("h3", { class: "experience-card__role", text: exp.role }),
              h(
                "div",
                { class: "experience-card__company-wrap" },
                exp.companyUrl
                  ? h("a", {
                      class: "experience-card__company",
                      href: exp.companyUrl,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      text: `${exp.company} ↗`,
                    })
                  : h("span", { class: "experience-card__company", text: exp.company }),
                exp.badge
                  ? h("span", { class: "experience-card__award", text: exp.badge })
                  : null,
              ),
            ),
          ),
          h(
            "div",
            { class: "experience-card__meta" },
            h("span", { class: "experience-card__period", text: exp.period }),
            exp.credentialId
              ? h("span", { class: "experience-card__cred", text: `Verified ID: ${exp.credentialId}` })
              : null,
          ),
        ),
        h("p", { class: "experience-card__desc", text: exp.description }),
        exp.highlights?.length
          ? h(
              "ul",
              { class: "experience-card__highlights" },
              exp.highlights.map((item) => h("li", { text: item })),
            )
          : null,
        exp.tags?.length
          ? h(
              "div",
              { class: "experience-card__tags" },
              exp.tags.map((t) => h("span", { class: "experience-card__tag", text: t })),
            )
          : null,
        h(
          "div",
          { class: "experience-card__actions" },
          exp.certificatePdf
            ? h(
                "button",
                {
                  class: "btn btn--primary btn--sm preview-doc-trigger",
                  type: "button",
                  "data-preview-doc": exp.certificatePdf,
                  "data-doc-title": `${exp.company} — Certificate of Achievement`,
                },
                h("span", { "aria-hidden": "true" }, "📜"),
                "View Certificate",
              )
            : null,
          exp.offerLetterPdf
            ? h(
                "button",
                {
                  class: "btn btn--secondary btn--sm preview-doc-trigger",
                  type: "button",
                  "data-preview-doc": exp.offerLetterPdf,
                  "data-doc-title": `${exp.company} — Official Offer Letter`,
                },
                h("span", { "aria-hidden": "true" }, "📄"),
                "View Offer Letter",
              )
            : null,
        ),
      );

      experienceList.appendChild(card);
      watch(card, idx + 1);
    });
  }

  /* ---------- TECH STACK (SLEEK ROW DESIGN & INTERACTIVE CHIPS) ---------- */
  const stackGrid = $("stack-grid");
  const techFiltersContainer = $("tech-filters");

  // Cross-highlight projects & tabs on tech hover
  const projectMatchesTech = (project, cleanName) =>
    Array.isArray(project.tags) &&
    project.tags.some(
      (tag) =>
        tag.toLowerCase().includes(cleanName) ||
        cleanName.includes(tag.toLowerCase()),
    );

  const highlightProjectsWithTech = (techName, active) => {
    const cleanName = techName.toLowerCase();
    const showcaseEl = document.querySelector(".project-showcase");
    const activeProject = projects[currentProject];

    if (showcaseEl && activeProject) {
      const activeMatch = active && projectMatchesTech(activeProject, cleanName);
      showcaseEl.classList.toggle("is-tech-highlighted", activeMatch);
    }

    document.querySelectorAll("#project-tech li").forEach((li) => {
      const t = li.textContent.toLowerCase();
      const isMatch = active && (t.includes(cleanName) || cleanName.includes(t));
      li.classList.toggle("is-tech-match", isMatch);
    });

    document.querySelectorAll("#project-tabs [data-project-index]").forEach((tab) => {
      const idx = Number(tab.dataset.projectIndex);
      const proj = projects[idx];
      const isMatch = active && proj && projectMatchesTech(proj, cleanName);
      tab.classList.toggle("is-tech-highlighted", isMatch);
    });
  };

  let activeTechCategory = "All";

  const renderTechStack = () => {
    stackGrid.replaceChildren();

    const filteredGroups =
      activeTechCategory === "All"
        ? techStack
        : techStack.filter((g) => g.category === activeTechCategory);

    filteredGroups.forEach((group, gi) => {
      const chipsList = h(
        "ul",
        { class: "tech-row" },
        group.items.map((item) => {
          const chip = h(
            "li",
            {
              class: "tech-chip",
              style: `--tech-accent:${item.color || "#3179C6"};`,
              tabindex: "0",
              role: "button",
              "aria-label": item.name,
            },
            h(
              "span",
              {
                class: `tech-chip__mark${item.icon ? " tech-chip__mark--icon" : ""}`,
                style: `--c:${item.color || "#3179C6"};`,
              },
              item.icon
                ? h("img", { src: item.icon, alt: "" })
                : item.mark || item.name.slice(0, 2),
            ),
            h("span", { class: "tech-chip__name", text: item.name }),
          );

          // Interactive hover & focus: highlight matching projects in Work section
          chip.addEventListener("mouseenter", () => highlightProjectsWithTech(item.name, true));
          chip.addEventListener("mouseleave", () => highlightProjectsWithTech(item.name, false));
          chip.addEventListener("focus", () => highlightProjectsWithTech(item.name, true));
          chip.addEventListener("blur", () => highlightProjectsWithTech(item.name, false));

          // Click smoothly scrolls to projects and selects the matching project
          chip.addEventListener("click", () => {
            const cleanName = item.name.toLowerCase();
            const matchIdx = projects.findIndex((p) =>
              projectMatchesTech(p, cleanName),
            );
            if (matchIdx !== -1) {
              if (typeof selectProject === "function") {
                selectProject(matchIdx);
              }
              const workSection = document.getElementById("work");
              if (workSection) {
                workSection.scrollIntoView({ behavior: "smooth" });
              }
            }
          });

          return chip;
        }),
      );

      const row = h(
        "div",
        { class: "stack__row" },
        h(
          "div",
          { class: "stack__row-header" },
          h("h3", { text: group.category }),
        ),
        chipsList,
      );
      stackGrid.append(row);
      watch(row, gi);
    });
  };

  // Build tech filters
  if (techFiltersContainer) {
    const techCategories = ["All", ...techStack.map((g) => g.category)];
    techCategories.forEach((cat) => {
      const btn = h("button", {
        class: "tech-filter-btn",
        type: "button",
        "aria-pressed": String(cat === activeTechCategory),
        text: cat,
      });

      btn.addEventListener("click", () => {
        activeTechCategory = cat;
        techFiltersContainer
          .querySelectorAll(".tech-filter-btn")
          .forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        renderTechStack();
      });

      techFiltersContainer.append(btn);
    });
  }

  renderTechStack();

  /* ---------- SELECTED WORK SHOWCASE (COPIED FROM PORTFOLIO-2 IN PORTFOLIO-1 THEME) ---------- */
  const escHtml = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );

  const diagonalArrowSvg =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" stroke-width="1.6"/></svg>';

  const buildProjectArt = (p) => {
    const screens = p.media?.screens || [];
    const caption = `<div class="art-caption work-mono">${escHtml(p.artTag || p.category)}<br><span>${escHtml(p.artSubtitle || "PROJECT PREVIEW")}</span></div>`;
    const bottom = `<div class="art-bottom work-mono"><span>${escHtml(p.artIndexLabel || p.type)}</span>${
      screens.length
        ? `<button type="button" class="art-gallery-link" data-open-screen="0">${escHtml(p.artCta || "VIEW SCREENS")} ${diagonalArrowSvg}</button>`
        : ""
    }</div>`;

    if (p.artMode === "phones" && screens.length >= 4) {
      return `
        ${caption}
        ${p.artWord ? `<span class="art-outline-word" aria-hidden="true">${escHtml(p.artWord)}</span>` : ""}
        <div class="phone-scene">
          <button type="button" class="phone phone-back inventory-photo" data-open-screen="3" aria-label="View ${escHtml(screens[3].title)} screenshot">
            <img src="${escHtml(screens[3].src)}" alt="${escHtml(screens[3].alt)}" width="${screens[3].width}" height="${screens[3].height}" loading="lazy">
          </button>
          <button type="button" class="phone phone-front inventory-photo" data-open-screen="0" aria-label="View ${escHtml(screens[0].title)} screenshot">
            <img src="${escHtml(screens[0].src)}" alt="${escHtml(screens[0].alt)}" width="${screens[0].width}" height="${screens[0].height}" loading="lazy">
          </button>
        </div>
        ${bottom}
      `;
    }

    const primaryScreen = screens[0];
    if (primaryScreen) {
      const screenClass =
        p.id === "network" ? "desktop-screen network-screen" : "desktop-screen";
      return `
        ${caption}
        <div class="resource-preview">
          <button type="button" class="${screenClass}" data-open-screen="0" aria-label="View ${escHtml(primaryScreen.title)} screenshot">
            <span class="screen-chrome" aria-hidden="true"><i></i><i></i><i></i><span>${escHtml(p.chromeTitle || p.title)}</span></span>
            <img src="${escHtml(primaryScreen.src)}" alt="${escHtml(primaryScreen.alt)}" width="${primaryScreen.width || 1280}" height="${primaryScreen.height || 720}" loading="lazy">
          </button>
        </div>
        ${bottom}
      `;
    }

    return `${caption}${bottom}`;
  };

  let currentProject = 0;
  const showcase = $("project-panel");
  const projectArtEl = $("project-art");
  const projectTypeEl = $("project-type");
  const projectTitleEl = $("project-title");
  const projectDescEl = $("project-description");
  const projectTechEl = $("project-tech");
  const projectCountEl = $("project-count");
  const projectOpenBtn = $("project-open");
  const projectSourceLink = $("project-source-link");
  const projectTabsContainer = $("project-tabs");
  let projectTabs = [];

  function selectProject(index, focus = false) {
    if (!projects.length || !showcase) return;
    currentProject = (index + projects.length) % projects.length;
    const p = projects[currentProject];

    showcase.dataset.project = p.id || `project-${currentProject}`;
    showcase.setAttribute("aria-labelledby", `tab-${p.id || currentProject}`);

    if (projectArtEl) {
      projectArtEl.innerHTML = buildProjectArt(p);
      projectArtEl.setAttribute(
        "aria-label",
        `Project images for ${p.fullTitle || p.title}. Select the preview to enlarge.`,
      );
    }
    if (projectTypeEl) projectTypeEl.textContent = p.type || p.category || "Project";
    if (projectTitleEl) projectTitleEl.textContent = p.title;
    if (projectDescEl) projectDescEl.textContent = p.description;
    if (projectTechEl) {
      projectTechEl.replaceChildren(
        ...(p.tags || []).map((t) => h("li", { text: t })),
      );
    }
    if (projectCountEl) {
      projectCountEl.textContent = `${String(currentProject + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;
    }
    if (projectSourceLink) {
      if (p.github) {
        projectSourceLink.href = p.github;
        projectSourceLink.hidden = false;
      } else {
        projectSourceLink.hidden = true;
      }
    }

    projectTabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(i === currentProject));
      tab.tabIndex = i === currentProject ? 0 : -1;
    });

    if (focus && projectTabs[currentProject]) {
      projectTabs[currentProject].focus();
    }
  }

  if (projectTabsContainer && projects.length) {
    const narrowTabs = window.matchMedia("(max-width: 700px)");
    const updateTabOrientation = () =>
      projectTabsContainer.setAttribute(
        "aria-orientation",
        narrowTabs.matches ? "vertical" : "horizontal",
      );
    updateTabOrientation();
    narrowTabs.addEventListener("change", updateTabOrientation);

    projectTabsContainer.innerHTML = projects
      .map(
        (p, i) =>
          `<button role="tab" type="button" id="tab-${escHtml(p.id || i)}" aria-selected="${i === 0}" aria-controls="project-panel" tabindex="${i === 0 ? 0 : -1}" data-project-index="${i}"><span class="work-mono">${String(i + 1).padStart(2, "0")}</span><span>${escHtml(p.title)}</span>${diagonalArrowSvg}</button>`,
      )
      .join("");

    projectTabs = [...projectTabsContainer.querySelectorAll("[data-project-index]")];
    projectTabs.forEach((tab, i) => {
      tab.addEventListener("click", () => selectProject(i));
      tab.addEventListener("keydown", (event) => {
        let next;
        if (event.key === "ArrowRight") next = currentProject + 1;
        if (event.key === "ArrowLeft") next = currentProject - 1;
        if (narrowTabs.matches && event.key === "ArrowDown") next = currentProject + 1;
        if (narrowTabs.matches && event.key === "ArrowUp") next = currentProject - 1;
        if (event.key === "Home") next = 0;
        if (event.key === "End") next = projects.length - 1;
        if (next !== undefined) {
          event.preventDefault();
          selectProject(next, true);
        }
      });
    });

    selectProject(0);
  }

  if (projectOpenBtn) {
    projectOpenBtn.addEventListener("click", () => {
      if (projects[currentProject]) {
        openProjectModal(projects[currentProject]);
      }
    });
  }

  if (projectArtEl) {
    projectArtEl.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-open-screen]");
      if (btn && projects[currentProject]) {
        openScreenViewer(Number(btn.dataset.openScreen), projects[currentProject]);
      }
    });
  }

  const moreProjectsBtn = $("more-projects");
  if (moreProjectsBtn) {
    moreProjectsBtn.href = `https://github.com/${site.githubUser}?tab=repositories`;
  }

  /* ---------- CONTACT LINKS & FOOTER ---------- */
  const contactChannels = [
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
  ];
  const socialChannels = [
    site.githubUser && {
      label: "GitHub",
      href: `https://github.com/${site.githubUser}`,
      external: true,
    },
    linkedinUrl && {
      label: "LinkedIn",
      href: linkedinUrl,
      external: true,
    },
  ].filter(Boolean);

  const contactList = $("contact-links");
  if (contactList) {
    contactChannels.forEach((c) =>
      contactList.append(
        h(
          "li",
          {},
          h(
            "a",
            {
              class: "contact__link",
              href: c.href,
              download: c.download,
              target: c.external ? "_blank" : null,
              rel: c.external ? "noopener noreferrer" : null,
              "aria-label": `${c.label}: ${c.value}`,
            },
            h(
              "span",
              {},
              h("small", { text: c.label }),
              h("strong", { text: c.value }),
            ),
            h("span", {
              "aria-hidden": "true",
              text: c.download ? "↓" : "→",
            }),
          ),
        ),
      ),
    );
  }

  const footerList = $("footer-social");
  if (footerList) {
    [...contactChannels, ...socialChannels].forEach((c) =>
      footerList.append(
        h(
          "li",
          {},
          h("a", {
            href: c.href,
            target: c.external ? "_blank" : null,
            rel: c.external ? "noopener noreferrer" : null,
            text: c.label,
          }),
        ),
      ),
    );
  }

  const yearEl = $("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- CONTACT FORM VALIDATION ---------- */
  const form = $("contact-form");
  const formStatus = $("form-status");
  const fields = {
    name: {
      el: $("cf-name"),
      err: $("err-name"),
      check: (v) => (v.length < 2 ? "Please enter your name." : ""),
    },
    email: {
      el: $("cf-email"),
      err: $("err-email"),
      check: (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
          ? ""
          : "Please enter a valid email address.",
    },
    message: {
      el: $("cf-message"),
      err: $("err-message"),
      check: (v) =>
        v.length < 10 ? "Please write at least 10 characters." : "",
    },
  };

  const showError = (f, msg) => {
    f.err.textContent = msg;
    f.err.hidden = !msg;
    f.el.setAttribute("aria-invalid", msg ? "true" : "false");
  };

  Object.values(fields).forEach((f) => {
    if (f.el) {
      f.el.addEventListener(
        "input",
        () =>
          f.el.getAttribute("aria-invalid") === "true" &&
          showError(f, f.check(f.el.value.trim())),
      );
    }
  });

  const notify = (msg, isError = false) => {
    if (formStatus) {
      formStatus.textContent = msg;
      formStatus.classList.toggle("is-error", isError);
    }
  };

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (form.elements.website && form.elements.website.value) return; // honeypot
      notify("");

      let firstBad = null;
      for (const f of Object.values(fields)) {
        const msg = f.check(f.el.value.trim());
        showError(f, msg);
        if (msg && !firstBad) firstBad = f.el;
      }
      if (firstBad) return firstBad.focus();

      const data = Object.fromEntries(
        Object.entries(fields).map(([k, f]) => [k, f.el.value.trim()]),
      );

      if (site.formEndpoint) {
        notify("Sending message…");
        try {
          const res = await fetch(site.formEndpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify(data),
          });
          if (!res.ok) throw new Error(res.status);
          form.reset();
          notify("Thanks! Your message was sent successfully.");
        } catch {
          notify(
            `Sorry, message failed to send. Please email directly at ${site.email}.`,
            true,
          );
        }
      } else {
        const subject = encodeURIComponent(`Portfolio Message from ${data.name}`);
        const body = encodeURIComponent(
          `${data.message}\n\n— Sent by ${data.name} (${data.email})`,
        );
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
        notify(
          "Opening your email app… or reach out directly at " + site.email,
        );
      }
    });
  }

  /* ==========================================================================
     DOCUMENT / CERTIFICATE / RESUME IN-BROWSER PREVIEW MODAL
     ========================================================================== */
  const docModal = $("doc-modal");
  const docModalBackdrop = $("doc-modal-backdrop");
  const docModalClose = $("doc-modal-close");
  const docModalTitle = $("doc-modal-title");
  const docModalFrame = $("doc-modal-frame");
  const docModalTabLink = $("doc-modal-tab-link");

  function openDocModal(url, title = "Document Preview") {
    if (!docModal || !docModalFrame) return;
    if (docModalTitle) docModalTitle.textContent = title;
    docModalFrame.src = url;
    if (docModalTabLink) docModalTabLink.href = url;
    docModal.classList.add("is-open");
    docModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDocModal() {
    if (!docModal || !docModalFrame) return;
    docModal.classList.remove("is-open");
    docModal.setAttribute("aria-hidden", "true");
    docModalFrame.src = "";
    document.body.style.overflow = "";
  }

  if (docModalClose) docModalClose.addEventListener("click", closeDocModal);
  if (docModalBackdrop) docModalBackdrop.addEventListener("click", closeDocModal);

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-preview-doc]");
    if (trigger) {
      e.preventDefault();
      const url = trigger.getAttribute("data-preview-doc");
      const title = trigger.getAttribute("data-doc-title") || "Document Preview";
      openDocModal(url, title);
    }
  });

  /* ==========================================================================
     INTERACTIVE PROJECT DETAILS, ARCHITECTURE & SCREENSHOT VIEWER MODALS
     ========================================================================== */
  const projectModal = $("project-modal");
  const pmBackdrop = $("project-modal-backdrop");
  const pmClose = $("pm-close");
  const pmTitle = $("pm-title");
  const pmCategory = $("pm-category");
  const pmDesc = $("pm-desc");
  const pmArch = $("pm-arch");
  const pmArchWrap = $("pm-arch-wrap");
  const pmHighlights = $("pm-highlights");
  const pmHighlightsWrap = $("pm-highlights-wrap");
  const pmTags = $("pm-tags");
  const pmLinks = $("pm-links");

  const screenModal = $("screen-modal");
  const screenBackdrop = $("screen-modal-backdrop");
  const screenContainer = $("screen-modal-container");
  const screenClose = $("screen-viewer-close");
  const screenProjectEl = $("screen-viewer-project");
  const screenTitleEl = $("screen-viewer-title");
  const screenImgEl = $("screen-viewer-image");
  const screenPrevBtn = $("screen-previous");
  const screenNextBtn = $("screen-next");
  const screenPickerEl = $("screen-picker");
  const screenPosEl = $("screen-position");
  const screenOriginalEl = $("screen-original");

  let activeScreen = 0;
  let activeScreens = [];

  const syncBodyScrollLock = () => {
    const anyOpen =
      docModal?.classList.contains("is-open") ||
      projectModal?.classList.contains("is-open") ||
      screenModal?.classList.contains("is-open");
    document.body.style.overflow = anyOpen ? "hidden" : "";
  };

  function showScreen(index) {
    if (!activeScreens.length || !screenImgEl) return;
    activeScreen = (index + activeScreens.length) % activeScreens.length;
    const screen = activeScreens[activeScreen];
    screenImgEl.src = screen.src;
    screenImgEl.alt = screen.alt || screen.title || "Project screenshot";
    screenImgEl.width = screen.width || 702;
    screenImgEl.height = screen.height || 1600;
    if (screenTitleEl) screenTitleEl.textContent = screen.title;
    if (screenOriginalEl) screenOriginalEl.href = screen.src;
    if (screenPosEl) {
      screenPosEl.textContent = `${String(activeScreen + 1).padStart(2, "0")} / ${String(activeScreens.length).padStart(2, "0")} — ${screen.title}`;
    }
    if (screenPickerEl) {
      screenPickerEl.querySelectorAll("[data-screen-index]").forEach((btn) => {
        btn.setAttribute(
          "aria-pressed",
          String(Number(btn.dataset.screenIndex) === activeScreen),
        );
      });
    }
  }

  function openScreenViewer(index = 0, project = projects[currentProject]) {
    const media = project?.media;
    if (!screenModal || !media?.screens?.length) return;
    activeScreens = media.screens;
    if (screenContainer) {
      screenContainer.dataset.layout = media.layout || "landscape";
      screenContainer.classList.toggle("single-image", activeScreens.length === 1);
    }
    if (screenProjectEl) {
      screenProjectEl.textContent = `${media.label || project.title} / PROJECT SCREENS`;
    }
    if (screenPickerEl) {
      screenPickerEl.innerHTML = activeScreens
        .map(
          (screen, i) =>
            `<button type="button" data-screen-index="${i}" aria-pressed="false">${escHtml(screen.title)}</button>`,
        )
        .join("");
      screenPickerEl.hidden = activeScreens.length === 1;
    }
    if (screenPrevBtn) screenPrevBtn.hidden = activeScreens.length === 1;
    if (screenNextBtn) screenNextBtn.hidden = activeScreens.length === 1;

    showScreen(index);
    screenModal.classList.add("is-open");
    screenModal.setAttribute("aria-hidden", "false");
    syncBodyScrollLock();
  }

  function closeScreenViewer() {
    if (!screenModal) return;
    screenModal.classList.remove("is-open");
    screenModal.setAttribute("aria-hidden", "true");
    syncBodyScrollLock();
  }

  if (screenClose) screenClose.addEventListener("click", closeScreenViewer);
  if (screenBackdrop) screenBackdrop.addEventListener("click", closeScreenViewer);
  if (screenPrevBtn) screenPrevBtn.addEventListener("click", () => showScreen(activeScreen - 1));
  if (screenNextBtn) screenNextBtn.addEventListener("click", () => showScreen(activeScreen + 1));
  if (screenPickerEl) {
    screenPickerEl.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-screen-index]");
      if (btn) showScreen(Number(btn.dataset.screenIndex));
    });
  }

  function openProjectModal(p) {
    if (!projectModal) return;
    if (pmTitle) pmTitle.textContent = p.fullTitle || p.title;
    if (pmCategory) pmCategory.textContent = p.type || p.category || "Project";
    if (pmDesc) pmDesc.textContent = p.description || "";

    if (pmArch && pmArchWrap) {
      if (p.architecture) {
        pmArch.textContent = p.architecture;
        pmArchWrap.hidden = false;
      } else {
        pmArchWrap.hidden = true;
      }
    }

    if (pmHighlights && pmHighlightsWrap) {
      pmHighlights.replaceChildren();
      if (Array.isArray(p.highlights) && p.highlights.length) {
        p.highlights.forEach((hText) => {
          pmHighlights.appendChild(h("li", { text: hText }));
        });
        pmHighlightsWrap.hidden = false;
      } else {
        pmHighlightsWrap.hidden = true;
      }
    }

    if (pmTags) {
      pmTags.replaceChildren();
      (p.tags || []).forEach((t) => {
        pmTags.appendChild(h("span", { class: "project-modal__tag", text: t }));
      });
    }

    if (pmLinks) {
      pmLinks.replaceChildren();
      if (p.media?.screens?.length) {
        const label =
          p.media.screens.length === 1
            ? "Explore the network diagram ↗"
            : `View all ${p.media.screens.length} project screens ↗`;
        pmLinks.appendChild(
          h("button", {
            class: "btn btn--secondary btn--sm",
            type: "button",
            text: label,
            onclick: () => openScreenViewer(0, p),
          }),
        );
      }
      if (p.github) {
        pmLinks.appendChild(
          h("a", {
            class: "btn btn--primary btn--sm",
            href: p.github,
            target: "_blank",
            rel: "noopener noreferrer",
            text: "Source Code on GitHub ↗",
          }),
        );
      } else if (site.githubUser) {
        pmLinks.appendChild(
          h("a", {
            class: "btn btn--primary btn--sm",
            href: `https://github.com/${site.githubUser}`,
            target: "_blank",
            rel: "noopener noreferrer",
            text: "Explore my GitHub ↗",
          }),
        );
      }
      if (p.live) {
        pmLinks.appendChild(
          h("a", {
            class: "btn btn--secondary btn--sm",
            href: p.live,
            target: "_blank",
            rel: "noopener noreferrer",
            text: "Live Interactive Demo ↗",
          }),
        );
      }
    }

    projectModal.classList.add("is-open");
    projectModal.setAttribute("aria-hidden", "false");
    syncBodyScrollLock();
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove("is-open");
    projectModal.setAttribute("aria-hidden", "true");
    syncBodyScrollLock();
  }

  if (pmClose) pmClose.addEventListener("click", closeProjectModal);
  if (pmBackdrop) pmBackdrop.addEventListener("click", closeProjectModal);

  document.addEventListener("keydown", (e) => {
    if (screenModal?.classList.contains("is-open")) {
      if (e.key === "Escape") {
        closeScreenViewer();
        return;
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        showScreen(activeScreen + (e.key === "ArrowRight" ? 1 : -1));
        return;
      }
    }
    if (e.key === "Escape") {
      closeDocModal();
      closeProjectModal();
    }
  });

  /* ==========================================================================
     1-CLICK COPY EMAIL & TOAST NOTIFICATION
     ========================================================================== */
  const toast = $("toast");
  const toastMessage = $("toast-message");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    if (toastMessage) toastMessage.textContent = message;
    toast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3200);
  }

  const copyEmailBtn = $("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = PORTFOLIO.site.email || "muhammadishaquememon3@gmail.com";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          throw new Error("Clipboard API unavailable");
        }
        showToast(`Email copied: ${email}`);
      } catch {
        const temp = document.createElement("input");
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        showToast(`Email copied: ${email}`);
      }
    });
  }

  /* ==========================================================================
     THEME SWITCHER (WARM CREAM DEFAULT / SLATE DARK MODE)
     ========================================================================== */
  const themeToggle = $("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme-palette") || "light";

  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      if (themeToggle) {
        themeToggle.setAttribute("aria-label", "Switch to light theme");
        themeToggle.classList.remove("is-light");
      }
    } else {
      document.documentElement.removeAttribute("data-theme");
      if (themeToggle) {
        themeToggle.setAttribute("aria-label", "Switch to dark theme");
        themeToggle.classList.add("is-light");
      }
    }
    localStorage.setItem("portfolio-theme-palette", theme);
  }

  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isCurrentlyDark = document.documentElement.getAttribute("data-theme") === "dark";
      const newTheme = isCurrentlyDark ? "light" : "dark";
      applyTheme(newTheme);
      showToast(newTheme === "dark" ? "Switched to Slate Mode" : "Switched to Cream Mode");
    });
  }

  /* ---------- SCROLL PROGRESS INDICATOR ---------- */
  const progressBar = document.querySelector(".progress");
  if (progressBar) {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
});
