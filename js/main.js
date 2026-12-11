/**
 * Main interactive runtime for ANANT (ANANT_ae) Video Editor Portfolio.
 */
(function () {
  "use strict";

  const DATA = window.ANANT_DATA;
  const ICONS = window.ANANT_ICONS;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function formatTimecode(totalFrames, fps = 24) {
    const f = totalFrames % fps;
    const totalSeconds = Math.floor(totalFrames / fps);
    const s = totalSeconds % 60;
    const m = Math.floor(totalSeconds / 60) % 60;
    const h = Math.floor(totalSeconds / 3600);
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`;
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  }

  /* ------------------------------------------------------------------------
     1. Preloader Curtain & Initial Hero Entrance
     ------------------------------------------------------------------------ */
  function initPreloader() {
    const preloader = document.getElementById("preloader");
    const bar = document.getElementById("preloader-bar");
    const tc = document.getElementById("preloader-tc");
    const heroEls = document.querySelectorAll(".reveal-hero");

    const revealHero = () => {
      heroEls.forEach((el, idx) => {
        setTimeout(() => el.classList.add("is-visible"), idx * 75);
      });
    };

    if (!preloader || prefersReducedMotion) {
      if (preloader) preloader.classList.add("is-done");
      revealHero();
      return;
    }

    let frame = 0;
    const targetFrames = 24;
    const timer = setInterval(() => {
      frame += 4;
      const pct = Math.min(100, Math.round((frame / targetFrames) * 100));
      if (bar) bar.style.width = `${pct}%`;
      if (tc) tc.textContent = formatTimecode(Math.min(frame, targetFrames));

      if (frame >= targetFrames) {
        clearInterval(timer);
        setTimeout(() => {
          preloader.classList.add("is-done");
          revealHero();
        }, 80);
      }
    }, 22);
  }

  /* ------------------------------------------------------------------------
     2. Sticky Navigation, Active Link Tracking & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const navbar = document.getElementById("navbar");
    const navLinksWrap = document.querySelector(".nav-links");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const underline = document.getElementById("nav-underline");
    const sections = navLinks
      .map((link) => document.getElementById(link.dataset.section))
      .filter(Boolean);

    function moveUnderline(activeLink) {
      if (!underline || !navLinksWrap || !activeLink) return;
      const wrapRect = navLinksWrap.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      if (wrapRect.width === 0) return;
      underline.style.width = `${Math.max(16, linkRect.width - 24)}px`;
      underline.style.transform = `translateX(${linkRect.left - wrapRect.left + 12}px)`;
      underline.style.opacity = "1";
    }

    function updateNavState() {
      if (navbar) {
        navbar.classList.toggle("scrolled", window.scrollY > 28);
      }

      const scrollMarker = window.scrollY + window.innerHeight * 0.35;
      let currentId = sections[0]?.id || "home";
      for (const sec of sections) {
        if (sec.offsetTop <= scrollMarker) {
          currentId = sec.id;
        }
      }

      navLinks.forEach((link) => {
        const isActive = link.dataset.section === currentId;
        link.classList.toggle("active", isActive);
        if (isActive) moveUnderline(link);
      });
    }

    window.addEventListener("scroll", updateNavState, { passive: true });
    window.addEventListener("resize", () => {
      const active = navLinks.find((l) => l.classList.contains("active"));
      if (active) moveUnderline(active);
    });
    updateNavState();

    // Mobile drawer
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const closeBtn = document.getElementById("mobile-menu-close");
    const drawer = document.getElementById("mobile-drawer");
    const mobileLinks = document.querySelectorAll(".mobile-nav-link, .mobile-collab-cta");

    function setDrawer(open) {
      if (!drawer) return;
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      if (toggleBtn) toggleBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    if (toggleBtn) toggleBtn.addEventListener("click", () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    if (drawer) {
      drawer.addEventListener("click", (e) => {
        if (e.target === drawer) setDrawer(false);
      });
    }
    mobileLinks.forEach((link) => link.addEventListener("click", () => setDrawer(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setDrawer(false);
    });
  }

  /* ------------------------------------------------------------------------
     3. Hero Role Cycler & Interactive Timeline Motif
     ------------------------------------------------------------------------ */
  function initHeroEffects() {
    const cyclerEl = document.getElementById("role-cycler");
    if (cyclerEl && DATA.roles.length > 1 && !prefersReducedMotion) {
      let roleIdx = 0;
      setInterval(() => {
        cyclerEl.classList.add("is-switching");
        setTimeout(() => {
          roleIdx = (roleIdx + 1) % DATA.roles.length;
          cyclerEl.textContent = DATA.roles[roleIdx];
          cyclerEl.classList.remove("is-switching");
        }, 250);
      }, 2600);
    }

    const waveWrap = document.getElementById("hero-waveform");
    if (waveWrap) {
      const heights = [30, 58, 42, 76, 92, 48, 66, 84, 38, 70, 96, 54, 62, 88, 40, 74, 52, 82, 60, 44, 78, 64, 36, 68, 90, 50, 72, 45];
      heights.forEach((h, i) => {
        const bar = document.createElement("span");
        bar.className = "waveform-bar";
        bar.style.height = `${h}%`;
        bar.style.animationDelay = `${(i % 7) * 0.14}s`;
        waveWrap.appendChild(bar);
      });
    }

    const playhead = document.getElementById("hero-playhead");
    const tcEl = document.getElementById("hero-timecode");
    const tracks = document.getElementById("hero-timeline-tracks");
    if (playhead && tcEl && tracks) {
      let pct = 34;
      let isHovering = false;
      const totalTimelineFrames = 24 * 40; // 40s master cut

      const updatePlayhead = (nextPct) => {
        pct = Math.max(4, Math.min(96, nextPct));
        playhead.style.left = `${pct}%`;
        const frame = Math.round((pct / 100) * totalTimelineFrames);
        tcEl.textContent = formatTimecode(frame);
      };

      tracks.addEventListener("mouseenter", () => {
        isHovering = true;
      });
      tracks.addEventListener("mouseleave", () => {
        isHovering = false;
      });
      tracks.addEventListener("mousemove", (e) => {
        const rect = tracks.getBoundingClientRect();
        updatePlayhead(((e.clientX - rect.left) / rect.width) * 100);
      });

      if (!prefersReducedMotion) {
        setInterval(() => {
          if (isHovering) return;
          updatePlayhead(pct >= 95 ? 5 : pct + 0.35);
        }, 80);
      }
    }
  }

  /* ------------------------------------------------------------------------
     4. Render Services, Software Stack & Process Timeline
     ------------------------------------------------------------------------ */
  function renderServices() {
    const grid = document.getElementById("services-grid");
    if (!grid) return;

    grid.innerHTML = DATA.services
      .map(
        (srv, idx) => `
        <article class="service-card reveal" style="transition-delay: ${idx * 60}ms">
          <div class="service-top">
            <div class="service-icon">${ICONS[srv.iconKey] || ""}</div>
            <span class="service-tag">${escapeHtml(srv.tag)}</span>
          </div>
          <h3 class="service-title">${escapeHtml(srv.title)}</h3>
          <p class="service-desc">${escapeHtml(srv.description)}</p>
        </article>
      `
      )
      .join("");
  }

  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    if (!grid) return;

    grid.innerHTML = DATA.tools
      .map((tool, idx) => {
        const bars = tool.cadence
          .map(
            (val, bIdx) =>
              `<span class="skill-eq-bar" style="height: ${val * 2 + 4}px; animation-delay: ${(bIdx * 0.12).toFixed(2)}s;"></span>`
          )
          .join("");

        return `
          <article class="skill-card reveal" style="transition-delay: ${idx * 70}ms">
            <div class="skill-head">
              <div class="skill-logo">${ICONS[tool.iconKey] || ""}</div>
              <div>
                <h3 class="skill-name">${escapeHtml(tool.name)}</h3>
                <p class="skill-role">${escapeHtml(tool.role)}</p>
              </div>
            </div>
            <div class="skill-focus">${escapeHtml(tool.focus)}</div>
            <div class="skill-indicator-row">
              <div class="skill-eq-bars" aria-hidden="true">${bars}</div>
              <span class="skill-active-label">CORE WORKFLOW</span>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderProcess() {
    const stepsWrap = document.getElementById("process-steps");
    if (!stepsWrap) return;

    stepsWrap.innerHTML = DATA.processSteps
      .map(
        (item, idx) => `
        <article class="process-step reveal" style="transition-delay: ${idx * 65}ms">
          <div class="process-icon-box">${ICONS[item.iconKey] || ""}</div>
          <div>
            <span class="process-num">STAGE ${escapeHtml(item.step)}</span>
            <h3 class="process-title">${escapeHtml(item.title)}</h3>
            <p class="process-desc">${escapeHtml(item.description)}</p>
          </div>
        </article>
      `
      )
      .join("");

    const timeline = document.getElementById("process-timeline");
    const lineFill = document.getElementById("process-line-fill");
    if (timeline && lineFill) {
      const updateLine = () => {
        const rect = timeline.getBoundingClientRect();
        const triggerY = window.innerHeight * 0.65;
        const progress = Math.max(0, Math.min(1, (triggerY - rect.top) / rect.height));
        lineFill.style.height = `${Math.round(progress * 100)}%`;
      };
      window.addEventListener("scroll", updateLine, { passive: true });
      updateLine();
    }
  }

  /* ------------------------------------------------------------------------
     5. Portfolio Gallery, Filtering & Video Preview Modal
     ------------------------------------------------------------------------ */
  function initPortfolio() {
    const grid = document.getElementById("portfolio-grid");
    const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
    if (!grid) return;

    function renderCards(category) {
      const items =
        category === "All Projects"
          ? DATA.portfolioSlots
          : DATA.portfolioSlots.filter((item) => item.category === category);

      grid.innerHTML = items
        .map(
          (item) => `
          <article class="project-card" data-project-id="${escapeHtml(item.id)}">
            <div class="project-thumb-wrap">
              <img
                src="${escapeHtml(item.thumbnail)}"
                alt="${escapeHtml(item.title)}"
                class="project-thumb"
                loading="lazy"
              />
              <div class="project-thumb-overlay">
                <div class="project-badges">
                  <span class="project-cat-badge">${escapeHtml(item.category)}</span>
                  <span class="project-aspect-badge">${escapeHtml(item.aspect)}</span>
                </div>
                <button
                  type="button"
                  class="project-play-fab"
                  data-watch-id="${escapeHtml(item.id)}"
                  aria-label="Preview ${escapeHtml(item.title)}"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <polygon points="8,5 19,12 8,19" />
                  </svg>
                </button>
              </div>
            </div>
            <div class="project-content">
              <h3 class="project-title">${escapeHtml(item.title)}</h3>
              <p class="project-desc">${escapeHtml(item.description)}</p>
              <div class="project-footer">
                <div class="project-tools">
                  ${item.tools.map((t) => `<span class="tool-pill">${escapeHtml(t)}</span>`).join("")}
                </div>
                <button type="button" class="watch-project-btn" data-watch-id="${escapeHtml(item.id)}">
                  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1.5" />
                    <polygon points="8.5,7 14,10 8.5,13" fill="currentColor" />
                  </svg>
                  <span>Watch Project</span>
                </button>
              </div>
            </div>
          </article>
        `
        )
        .join("");

      grid.querySelectorAll("[data-watch-id]").forEach((btn) => {
        btn.addEventListener("click", () => openProjectModal(btn.dataset.watchId));
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderCards(btn.dataset.category);
      });
    });

    renderCards("All Projects");
  }

  /* Modal Controller */
  const modal = document.getElementById("project-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalClose = document.getElementById("modal-close");
  const modalTitle = document.getElementById("modal-title");
  const modalCategory = document.getElementById("modal-category");
  const modalPlayer = document.getElementById("modal-player-area");
  const modalDescription = document.getElementById("modal-description");
  const modalMeta = document.getElementById("modal-meta");

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (modalPlayer) modalPlayer.innerHTML = "";
  }

  function openProjectModal(projectId) {
    const project = DATA.portfolioSlots.find((p) => p.id === projectId);
    if (!project || !modal) return;

    modalTitle.textContent = project.title;
    modalCategory.textContent = `${project.category} • ${project.aspect}`;
    modalDescription.textContent = project.description;
    modalMeta.innerHTML = project.tools
      .map((tool) => `<span class="tool-pill">${escapeHtml(tool)}</span>`)
      .join("");

    if (project.videoType === "youtube" && project.videoSrc) {
      modalPlayer.innerHTML = `
        <iframe
          src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(project.videoSrc)}?autoplay=1&rel=0"
          title="${escapeHtml(project.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      `;
    } else if (project.videoType === "mp4" && project.videoSrc) {
      modalPlayer.innerHTML = `
        <video controls autoplay playsinline poster="${escapeHtml(project.thumbnail)}">
          <source src="${escapeHtml(project.videoSrc)}" type="video/mp4" />
        </video>
      `;
    } else {
      modalPlayer.innerHTML = `
        <div class="modal-screener-stage">
          <img src="${escapeHtml(project.thumbnail)}" alt="${escapeHtml(project.title)}" class="modal-screener-bg" />
          <div class="modal-screener-overlay">
            <span class="mono-label accent-text">PRIVATE SCREENER // ${escapeHtml(project.category.toUpperCase())}</span>
            <h4>${escapeHtml(project.title)}</h4>
            <p>
              Full-resolution client cuts and tailored sample reels are shared privately on request so every project matches your exact brief.
            </p>
            <div class="modal-screener-actions">
              <button type="button" id="modal-request-btn" class="btn-primary">
                <span>Book This Style</span>
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
              <a href="https://www.youtube.com/@ANANT_ae" target="_blank" rel="noopener noreferrer" class="btn-secondary">
                <span>View @ANANT_ae</span>
              </a>
            </div>
          </div>
        </div>
      `;

      const reqBtn = document.getElementById("modal-request-btn");
      if (reqBtn) {
        reqBtn.addEventListener("click", () => {
          closeProjectModal();
          const typeSelect = document.getElementById("contact-type");
          if (typeSelect && project.contactCategory) {
            typeSelect.value = project.contactCategory;
          }
          const contactEl = document.getElementById("contact");
          if (contactEl) {
            contactEl.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
          }
          setTimeout(() => {
            document.getElementById("contact-name")?.focus();
          }, 420);
        });
      }
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  if (modalClose) modalClose.addEventListener("click", closeProjectModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeProjectModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal?.classList.contains("open")) {
      closeProjectModal();
    }
  });

  /* ------------------------------------------------------------------------
     6. YouTube Channel Integration (@ANANT_ae)
     ------------------------------------------------------------------------ */
  async function initYouTube() {
    const cfg = DATA.youtubeConfig;
    const playerContainer = document.getElementById("yt-featured-player");
    const featuredTitle = document.getElementById("yt-featured-title");
    const featuredDate = document.getElementById("yt-featured-date");
    const featuredLink = document.getElementById("yt-featured-link");
    const syncStatus = document.getElementById("yt-sync-status");
    const galleryGrid = document.getElementById("yt-gallery-grid");

    if (!playerContainer || !galleryGrid) return;

    let videos = Array.isArray(cfg.featuredVideos) ? cfg.featuredVideos.slice() : [];
    let syncLabel = "Official Channel";

    // Optional: Official YouTube Data API v3 only when the user supplies an API key
    if (cfg.apiKey && cfg.apiKey.trim()) {
      try {
        const apiUrl = `https://www.googleapis.com/youtube/v3/search?key=${encodeURIComponent(
          cfg.apiKey.trim()
        )}&channelId=${encodeURIComponent(cfg.channelId)}&part=snippet,id&order=date&maxResults=6&type=video`;
        const res = await fetch(apiUrl);
        if (res.ok) {
          const json = await res.json();
          if (Array.isArray(json.items) && json.items.length > 0) {
            videos = json.items.map((item) => ({
              id: item.id.videoId,
              title: item.snippet.title,
              published: (item.snippet.publishedAt || "").slice(0, 10)
            }));
            syncLabel = "Live via YouTube Data API";
          }
        }
      } catch (_) {
        // Fall back to featuredVideos or showcase cards
      }
    } else if (videos.length > 0) {
      syncLabel = "Curated @ANANT_ae Embeds";
    }

    if (syncStatus) syncStatus.textContent = syncLabel;

    if (videos.length === 0) {
      playerContainer.innerHTML = `
        <div class="modal-screener-stage">
          <img src="./assets/images/youtube-banner-placeholder.svg" alt="ANANT_ae YouTube channel preview" class="modal-screener-bg" />
          <div class="modal-screener-overlay">
            <span class="mono-label accent-text">YOUTUBE // @ANANT_ae</span>
            <h4>Watch Latest Edits Directly on YouTube</h4>
            <p>
              Explore stylized cuts, motion graphics sequences, and rhythmic sound-synced edits on the official channel.
            </p>
            <div class="modal-screener-actions">
              <a href="${escapeHtml(cfg.channelUrl)}" target="_blank" rel="noopener noreferrer" class="btn-youtube-sub">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
                </svg>
                <span>Open @ANANT_ae</span>
              </a>
            </div>
          </div>
        </div>
      `;
      if (featuredTitle) featuredTitle.textContent = "Edits & Motion Design on @ANANT_ae";
      if (featuredDate) featuredDate.textContent = "Official Channel • youtube.com/@ANANT_ae";
      if (featuredLink) featuredLink.href = cfg.channelUrl;

      const placeholders = Array.isArray(cfg.placeholderSlots) ? cfg.placeholderSlots : [];
      galleryGrid.innerHTML = placeholders
        .map(
          (slot) => `
          <article class="yt-video-card">
            <a href="${escapeHtml(cfg.channelUrl)}" target="_blank" rel="noopener noreferrer" class="yt-thumb-btn" aria-label="${escapeHtml(slot.title)}">
              <img src="${escapeHtml(slot.thumbnail)}" alt="${escapeHtml(slot.title)}" loading="lazy" />
              <div class="yt-thumb-play">
                <span>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <polygon points="8,5 19,12 8,19" />
                  </svg>
                </span>
              </div>
            </a>
            <div class="yt-video-body">
              <span class="yt-video-date">${escapeHtml(slot.slotLabel)}</span>
              <h4 class="yt-video-title">${escapeHtml(slot.title)}</h4>
              <div class="yt-video-actions">
                <span class="yt-video-date">${escapeHtml(slot.description)}</span>
                <a href="${escapeHtml(cfg.channelUrl)}" target="_blank" rel="noopener noreferrer" class="yt-ext-link">Open @ANANT_ae ↗</a>
              </div>
            </div>
          </article>
        `
        )
        .join("");
      return;
    }

    let activeVideoId = videos[0]?.id || "";

    function setFeaturedVideo(video) {
      if (!video) return;
      activeVideoId = video.id;
      const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(video.id)}`;
      playerContainer.innerHTML = `
        <iframe
          src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?rel=0"
          title="${escapeHtml(video.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      `;
      if (featuredTitle) featuredTitle.textContent = video.title;
      if (featuredDate) featuredDate.textContent = video.published ? `Published on ${video.published}` : "";
      if (featuredLink) featuredLink.href = watchUrl;

      galleryGrid.querySelectorAll(".yt-video-card").forEach((card) => {
        card.classList.toggle("is-playing", card.dataset.videoId === activeVideoId);
      });
    }

    galleryGrid.innerHTML = videos
      .map((v) => {
        const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}`;
        const thumbUrl = `https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/hqdefault.jpg`;
        return `
          <article class="yt-video-card" data-video-id="${escapeHtml(v.id)}">
            <button type="button" class="yt-thumb-btn" data-yt-play="${escapeHtml(v.id)}" aria-label="Play ${escapeHtml(v.title)}">
              <img src="${thumbUrl}" alt="${escapeHtml(v.title)}" loading="lazy" />
              <div class="yt-thumb-play">
                <span>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <polygon points="8,5 19,12 8,19" />
                  </svg>
                </span>
              </div>
            </button>
            <div class="yt-video-body">
              <span class="yt-video-date">${escapeHtml(v.published || "YouTube Upload")}</span>
              <h4 class="yt-video-title">${escapeHtml(v.title)}</h4>
              <div class="yt-video-actions">
                <button type="button" class="yt-inline-play" data-yt-play="${escapeHtml(v.id)}">Play in Embed</button>
                <a href="${watchUrl}" target="_blank" rel="noopener noreferrer" class="yt-ext-link">Watch on YouTube ↗</a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    galleryGrid.querySelectorAll("[data-yt-play]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const vid = videos.find((item) => item.id === btn.dataset.ytPlay);
        if (vid) {
          setFeaturedVideo(vid);
          playerContainer.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
        }
      });
    });

    if (videos.length > 0) setFeaturedVideo(videos[0]);
  }

  /* ------------------------------------------------------------------------
     7. Contact Form Handler (FormSubmit AJAX + Browser Gmail Compose + Mailto)
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");
    const copyBtn = document.getElementById("copy-brief-btn");
    const sendGmailBtn = document.getElementById("send-gmail-btn");
    const copyEmailBtn = document.getElementById("copy-email-btn");
    const submitBtn = document.getElementById("contact-submit");
    if (!form || !feedback) return;

    const cfg = DATA.contactConfig;
    const businessEmail = (cfg.businessEmail || cfg.fallbackEmail || "anantxae@gmail.com").trim();

    if (copyEmailBtn) {
      copyEmailBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(businessEmail);
          copyEmailBtn.textContent = "Copied!";
          setTimeout(() => {
            copyEmailBtn.textContent = "Copy";
          }, 2000);
        } catch (_) {
          window.open(
            `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(businessEmail)}`,
            "_blank",
            "noopener,noreferrer"
          );
        }
      });
    }

    function getFormValues() {
      return {
        name: document.getElementById("contact-name").value.trim(),
        email: document.getElementById("contact-email").value.trim(),
        projectType: document.getElementById("contact-type").value.trim(),
        referenceLink: (document.getElementById("contact-reference")?.value || "").trim(),
        message: document.getElementById("contact-message").value.trim(),
        honey: (document.getElementById("contact-honey")?.value || "").trim()
      };
    }

    function buildEmailParts(vals) {
      const subject = `[ANANT_ae Inquiry] ${vals.projectType} — ${vals.name}`;
      const refLine = vals.referenceLink ? `Reference / Footage: ${vals.referenceLink}\n` : "";
      const body = `Name: ${vals.name}\nEmail: ${vals.email}\nProject Type: ${vals.projectType}\n${refLine}\n${vals.message}`;
      return { subject, body };
    }

    function buildMailtoUrl(vals) {
      const { subject, body } = buildEmailParts(vals);
      return `mailto:${businessEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    function buildGmailUrl(vals) {
      const { subject, body } = buildEmailParts(vals);
      return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        businessEmail
      )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    function showFeedback(text, kind, links = null) {
      feedback.innerHTML = "";
      const msgSpan = document.createElement("span");
      msgSpan.textContent = text;
      feedback.appendChild(msgSpan);

      if (links && (links.gmailHref || links.mailtoHref)) {
        const actions = document.createElement("div");
        actions.className = "feedback-actions";
        if (links.gmailHref) {
          const gLink = document.createElement("a");
          gLink.href = links.gmailHref;
          gLink.target = "_blank";
          gLink.rel = "noopener noreferrer";
          gLink.className = "feedback-mailto-link";
          gLink.textContent = "Open in Gmail (Browser) ↗";
          actions.appendChild(gLink);
        }
        if (links.mailtoHref) {
          const mLink = document.createElement("a");
          mLink.href = links.mailtoHref;
          mLink.className = "feedback-mailto-link";
          mLink.textContent = "Open Mail App ↗";
          actions.appendChild(mLink);
        }
        feedback.appendChild(actions);
      }
      feedback.className = `form-feedback is-${kind}`;
    }

    function validate({ name, email, projectType, message }) {
      if (!name || !email || !projectType || !message) {
        showFeedback("Please fill out your name, email, project type, and message.", "error");
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFeedback("Please enter a valid email address.", "error");
        return false;
      }
      return true;
    }

    if (sendGmailBtn) {
      sendGmailBtn.addEventListener("click", () => {
        const vals = getFormValues();
        if (!validate(vals)) return;
        const gmailHref = buildGmailUrl(vals);
        window.open(gmailHref, "_blank", "noopener,noreferrer");
        showFeedback(
          `Gmail compose opened in a new browser tab for ${businessEmail}.`,
          "success",
          { gmailHref }
        );
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const vals = getFormValues();
        if (!validate(vals)) return;
        const formatted = `Project Inquiry for ANANT (ANANT_ae)\nTo: ${businessEmail}\nName: ${vals.name}\nEmail: ${vals.email}\nProject Type: ${vals.projectType}${
          vals.referenceLink ? `\nReference / Footage: ${vals.referenceLink}` : ""
        }\nMessage:\n${vals.message}`;
        try {
          await navigator.clipboard.writeText(formatted);
          showFeedback("Project brief copied to clipboard. Ready to paste into Gmail or DM!", "success");
        } catch (_) {
          showFeedback("Clipboard access was blocked. Open directly in your browser:", "info", {
            gmailHref: buildGmailUrl(vals),
            mailtoHref: buildMailtoUrl(vals)
          });
        }
      });
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const vals = getFormValues();
      if (vals.honey) return; // Spam trap
      if (!validate(vals)) return;

      const hasEndpoint = Boolean(cfg.formEndpoint && cfg.formEndpoint.trim());
      const hasWeb3Key = Boolean(cfg.web3FormsAccessKey && cfg.web3FormsAccessKey.trim());
      const gmailHref = buildGmailUrl(vals);
      const mailtoHref = buildMailtoUrl(vals);

      // FormSubmit/Web3Forms require HTTP/HTTPS origin; on local file:// open Gmail in browser directly
      if (window.location.protocol === "file:" || (!hasEndpoint && !hasWeb3Key)) {
        window.open(gmailHref, "_blank", "noopener,noreferrer");
        showFeedback(
          `Opened Gmail compose in your browser to send directly to ${businessEmail}.`,
          "info",
          { gmailHref, mailtoHref }
        );
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      showFeedback(`Sending inquiry to ${businessEmail}...`, "info");

      try {
        const endpoint = hasWeb3Key ? "https://api.web3forms.com/submit" : cfg.formEndpoint.trim();
        const payload = hasWeb3Key
          ? {
              access_key: cfg.web3FormsAccessKey.trim(),
              subject: `[ANANT_ae Portfolio] ${vals.projectType} — ${vals.name}`,
              name: vals.name,
              email: vals.email,
              projectType: vals.projectType,
              referenceLink: vals.referenceLink || "Not provided",
              message: vals.message
            }
          : {
              name: vals.name,
              email: vals.email,
              projectType: vals.projectType,
              referenceLink: vals.referenceLink || "Not provided",
              message: vals.message,
              _subject: `[ANANT_ae Portfolio] ${vals.projectType} — ${vals.name}`,
              _replyto: vals.email,
              _template: "table"
            };

        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        });

        let data = {};
        try {
          data = await res.json();
        } catch (_) {
          data = {};
        }

        const isSuccess = res.ok && data.success !== false && data.success !== "false";
        if (isSuccess) {
          form.reset();
          showFeedback(`Inquiry sent to ${businessEmail}! Thank you for reaching out.`, "success");
        } else {
          const detail = data.message ? `${data.message} ` : "";
          showFeedback(
            `${detail}Send immediately in your browser via Gmail:`,
            "info",
            { gmailHref, mailtoHref }
          );
        }
      } catch (_) {
        showFeedback(
          `Could not reach the mail relay right now. Send directly in your browser:`,
          "info",
          { gmailHref, mailtoHref }
        );
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Scroll Reveal Observer & Subtle Custom Cursor
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const items = document.querySelectorAll(".reveal");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  function initCursor() {
    if (prefersReducedMotion || window.matchMedia("(pointer: coarse)").matches) return;
    const ring = document.getElementById("cursor-ring");
    const dot = document.getElementById("cursor-dot");
    if (!ring || !dot) return;

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let visible = false;

    document.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        ring.style.opacity = "1";
        dot.style.opacity = "1";
      }
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    });

    document.addEventListener("mouseleave", () => {
      visible = false;
      ring.style.opacity = "0";
      dot.style.opacity = "0";
    });

    document.addEventListener("mouseover", (e) => {
      const interactive = e.target.closest("a, button, input, select, textarea, .project-card, .service-card");
      ring.classList.toggle("is-hovering", Boolean(interactive));
    });

    function animate() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }

  /* ------------------------------------------------------------------------
     Initialize Application
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    renderServices();
    renderSkills();
    renderProcess();
    initPortfolio();
    initYouTube();
    initContactForm();
    initNavigation();
    initHeroEffects();
    initScrollReveals();
    initCursor();
    initPreloader();
  });
})();
