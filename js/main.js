/**
 * Renders portfolio content from window.PORTFOLIO_DATA and wires interactive UI:
 * - Mobile menu drawer
 * - Flagship & grid project cards + accessible Case-Study Modal
 * - Copy email + toast notifications
 * - Resume download check
 * - Backend-free Web3Forms contact submission (with mailto fallback)
 */
(function () {
  document.documentElement.classList.add("js-anim-ready");
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const { profile, projects, skills, education, academicFocus, certifications, githubUsername, soundtrack } = data;

  // Safe HTML escaper for text inserted into template strings
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 3200);
  }

  // ==================== 1. HYDRATE PROFILE & HERO ====================
  document.title = `${profile.fullName} — Full-Stack Web Developer Portfolio`;
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText("nav-monogram", profile.monogram);
  const navAvatar = document.getElementById("nav-avatar");
  if (navAvatar && profile.navAvatar) {
    navAvatar.src = profile.navAvatar;
    navAvatar.alt = profile.fullName;
  }
  setText("nav-name", profile.fullName);
  setText("hero-role-label", profile.roleLabel);
  setText("hero-availability", profile.availability);
  setText("hero-year", profile.yearBadge);
  setText("hero-location", profile.location.toUpperCase());
  setText("hero-headline", profile.headline);
  setText("hero-intro", profile.shortIntro);
  if (profile.contactHeading) setText("contact-heading", profile.contactHeading);
  if (profile.contactIntro) setText("contact-intro", profile.contactIntro);
  setText("footer-name", profile.fullName);
  setText("footer-year", String(new Date().getFullYear()));

  const portrait = document.getElementById("hero-portrait");
  if (portrait && profile.portraitImage) {
    portrait.src = profile.portraitImage;
    portrait.alt = `${profile.fullName} portrait`;
  }

  const marqueeTrack = document.getElementById("hero-marquee-track");
  if (marqueeTrack && profile.marqueeName) {
    const word = esc(profile.marqueeName);
    marqueeTrack.innerHTML = `
      <span class="hero-marquee-word">${word}</span>
      <span class="hero-marquee-word hero-marquee-word-outline">${word}</span>
      <span class="hero-marquee-word">${word}</span>
      <span class="hero-marquee-word hero-marquee-word-outline">${word}</span>
    `;
  }

  const navGithub = document.getElementById("nav-github");
  const projGithub = document.getElementById("projects-github-link");
  if (profile.githubUrl) {
    if (navGithub) navGithub.href = profile.githubUrl;
    if (projGithub) projGithub.href = profile.githubUrl;
  }

  // ==================== 2. ABOUT SECTION ====================
  if (profile.aboutHeading) setText("about-heading", profile.aboutHeading);
  const aboutParas = document.getElementById("about-paragraphs");
  if (aboutParas) {
    aboutParas.innerHTML = profile.aboutParagraphs
      .map((p) => `<p>${esc(p)}</p>`)
      .join("");
  }

  const aboutHighlights = document.getElementById("about-highlights");
  if (aboutHighlights) {
    aboutHighlights.innerHTML = profile.highlights
      .map(
        (h, i) => `
        <div class="reveal card-lift bg-slate-50 rounded-2xl border border-slate-200/90 hover:border-emerald-200 p-4 shadow-xs" style="--reveal-delay: ${i * 75}ms;">
          <p class="text-[11px] font-bold uppercase tracking-wider text-emerald-700">${esc(h.label)}</p>
          <p class="text-sm font-bold text-slate-900 mt-1">${esc(h.value)}</p>
        </div>`
      )
      .join("");
  }

  // ==================== 3. PROJECTS SHOWCASE (COMPACT ALTERNATING SPOTLIGHT) ====================
  function renderVisualPreview(project, isReversed) {
    const borderSide = isReversed ? "lg:border-b-0 lg:border-l" : "lg:border-b-0 lg:border-r";

    if (project.video) {
      return `
        <div class="relative overflow-hidden bg-slate-100/90 border-b ${borderSide} border-slate-200 p-4 sm:p-5 flex items-center justify-center h-full">
          <button type="button" data-open-project="${esc(project.id)}" class="block w-full rounded-xl overflow-hidden border border-slate-200/90 bg-white shadow-sm group-hover:shadow-md transition cursor-pointer text-left" title="Click to open Case Study with full video controls">
            <div class="h-6 px-3 bg-slate-100 border-b border-slate-200 flex items-center justify-between">
              <div class="flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                <span class="w-2 h-2 rounded-full bg-slate-300"></span>
              </div>
              <span class="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-emerald-700">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Demo Reel &middot; ${esc(project.year)}
              </span>
            </div>
            <div class="aspect-[16/9] w-full overflow-hidden bg-slate-900">
              <video
                src="${esc(project.video)}"
                ${project.screenshot ? `poster="${esc(project.screenshot)}"` : ""}
                autoplay
                loop
                muted
                playsinline
                preload="metadata"
                class="project-preview-video w-full h-full object-cover"
              ></video>
            </div>
          </button>
        </div>`;
    }

    if (project.screenshot) {
      return `
        <div class="relative overflow-hidden bg-slate-100/90 border-b ${borderSide} border-slate-200 p-4 sm:p-5 flex items-center justify-center h-full">
          <button type="button" data-open-project="${esc(project.id)}" class="block w-full rounded-xl overflow-hidden border border-slate-200/90 bg-white shadow-sm group-hover:shadow-md transition cursor-pointer text-left">
            <div class="h-6 px-3 bg-slate-100 border-b border-slate-200 flex items-center justify-between">
              <div class="flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                <span class="w-2 h-2 rounded-full bg-slate-300"></span>
              </div>
              <span class="text-[10px] font-mono text-slate-400">${esc(project.number || "")} / ${esc(project.year)}</span>
            </div>
            <div class="aspect-[16/9] w-full overflow-hidden bg-slate-900">
              <img src="${esc(project.screenshot)}" alt="${esc(project.title)} preview" class="w-full h-full object-cover object-top group-hover:scale-[1.03] transition duration-300">
            </div>
          </button>
        </div>`;
    }

    const bgClass =
      project.accent === "emerald"
        ? "from-emerald-950 via-emerald-900 to-slate-900"
        : "from-slate-900 via-slate-800 to-emerald-950";
    const tags = Array.isArray(project.previewTags) ? project.previewTags : [];

    return `
      <div class="relative overflow-hidden min-h-56 lg:h-full bg-gradient-to-br ${bgClass} p-6 flex flex-col justify-between text-white">
        <div aria-hidden="true" class="pointer-events-none absolute -top-14 -right-14 h-40 w-40 rounded-full bg-emerald-400/15 blur-3xl"></div>
        <div class="relative z-10 flex items-center justify-between gap-2">
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/10 text-emerald-200 ring-1 ring-white/15">${esc(project.category)}</span>
          <span class="font-mono text-xs font-bold text-emerald-300/80">${esc(project.number || "")} / ${esc(project.year)}</span>
        </div>
        <div class="relative z-10 my-4">
          <p class="font-display text-4xl tracking-wide leading-none text-white">${esc(project.title.toUpperCase())}</p>
          <p class="text-xs text-emerald-200/90 mt-1.5 leading-relaxed">${esc(project.subtitle)}</p>
        </div>
        ${
          tags.length
            ? `<div class="relative z-10 flex flex-wrap gap-1.5">
                ${tags
                  .map(
                    (tag) =>
                      `<span class="px-2 py-0.5 rounded-md bg-white/10 ring-1 ring-white/15 text-[11px] font-medium text-slate-100">${esc(tag)}</span>`
                  )
                  .join("")}
              </div>`
            : ""
        }
      </div>`;
  }

  function renderStatusBadge(status) {
    const lower = status.toLowerCase();
    let cls = "bg-slate-100 text-slate-700 border-slate-200";
    if (lower.includes("live")) {
      cls = "bg-emerald-50 text-emerald-700 border-emerald-200";
    } else if (lower.includes("capstone")) {
      cls = "bg-emerald-50 text-emerald-800 border-emerald-200";
    } else if (lower.includes("refinement") || lower.includes("progress")) {
      cls = "bg-amber-50 text-amber-800 border-amber-200";
    }
    return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${cls}">${esc(status)}</span>`;
  }

  function renderRepoAction(project) {
    if (project.isPrivateRepo) {
      return `
        <span class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 text-xs font-semibold">
          <svg class="w-3.5 h-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M8 11V7a4 4 0 118 0v4"/></svg>
          Private Capstone Repo
        </span>`;
    }
    if (project.githubUrl) {
      return `<a href="${esc(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition">GitHub Repo &#8599;</a>`;
    }
    return "";
  }

  function renderLiveAction(project) {
    if (project.liveUrl) {
      return `<a href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition">Live Demo &#8599;</a>`;
    }
    if (project.showLiveSoon) {
      return `<span class="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-500 text-xs font-medium">Live Demo Coming Soon</span>`;
    }
    return "";
  }

  function renderApkAction(project) {
    if (!project.apkUrl) return "";
    return `
      <a href="${esc(project.apkUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-emerald-200 bg-white hover:bg-emerald-50 text-emerald-800 text-xs font-bold transition">
        <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3"/></svg>
        Download Android APK
      </a>`;
  }

  const projectsContainer = document.getElementById("projects-container");
  if (projectsContainer && Array.isArray(projects)) {
    projectsContainer.innerHTML = projects
      .map((project, index) => {
        const isReversed = index % 2 === 1;
        const visualOrder = isReversed ? "lg:order-2" : "lg:order-1";
        const contentOrder = isReversed ? "lg:order-1" : "lg:order-2";

        return `
          <article class="reveal card-lift group bg-white rounded-2xl border border-slate-200 hover:border-emerald-200 shadow-xs hover:shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch" style="--reveal-delay: ${index * 110}ms;">
            <div class="lg:col-span-5 ${visualOrder}">
              ${renderVisualPreview(project, isReversed)}
            </div>
            <div class="lg:col-span-7 ${contentOrder} p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div class="space-y-2.5">
                <div class="flex flex-wrap items-center gap-2">
                  ${renderStatusBadge(project.status)}
                  ${
                    project.role
                      ? `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700">${esc(project.role)}</span>`
                      : ""
                  }
                </div>

                <div>
                  <h3 class="text-xl font-extrabold text-slate-900 tracking-tight">${esc(project.title)}</h3>
                  <p class="text-xs font-semibold text-emerald-700 mt-0.5">${esc(project.subtitle)}</p>
                </div>

                <p class="text-sm text-slate-600 leading-relaxed">${esc(project.summary)}</p>

                <div class="flex flex-wrap gap-1.5 pt-1">
                  ${project.techStack
                    .map(
                      (t) =>
                        `<span class="px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-semibold">${esc(t)}</span>`
                    )
                    .join("")}
                </div>
              </div>

              <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                <button type="button" data-open-project="${esc(project.id)}" class="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-xs transition cursor-pointer">
                  Read Case Study
                </button>
                ${renderRepoAction(project)}
                ${renderLiveAction(project)}
                ${renderApkAction(project)}
              </div>
            </div>
          </article>`;
      })
      .join("");
  }

  // ==================== 4. TECHNICAL SKILLS ====================
  const SKILL_SVGS = {
    database:
      '<svg class="w-4 h-4 text-emerald-700 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="8" ry="3"/><path stroke-linecap="round" stroke-linejoin="round" d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>',
    api:
      '<svg class="w-4 h-4 text-emerald-700 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>',
    branch:
      '<svg class="w-4 h-4 text-emerald-700 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M6 8.5v7M18 8.5c0 4-3 4.5-6 4.5H6"/></svg>',
    pgadmin:
      '<svg class="w-4 h-4 text-sky-700 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7v10c0 1.66 3.58 3 8 3s8-1.34 8-3V7M4 7c0 1.66 3.58 3 8 3s8-1.34 8-3M4 7c0-1.66 3.58-3 8-3s8 1.34 8 3m-8 6v4m-2-2h4"/></svg>',
    hardware:
      '<svg class="w-4 h-4 text-slate-700 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="12" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M8 20h8M12 16v4"/></svg>'
  };

  function renderSkillItem(item) {
    if (typeof item === "string") {
      return `<span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-2xs">${esc(item)}</span>`;
    }
    let iconHtml = "";
    if (Array.isArray(item.icons) && item.icons.length) {
      iconHtml = item.icons
        .map((cls) => `<i class="${esc(cls)} text-base leading-none" aria-hidden="true"></i>`)
        .join("");
    } else if (item.icon) {
      iconHtml = `<i class="${esc(item.icon)} text-base leading-none" aria-hidden="true"></i>`;
    } else if (item.svg && SKILL_SVGS[item.svg]) {
      iconHtml = SKILL_SVGS[item.svg];
    }
    return `
      <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-emerald-300 text-xs font-semibold text-slate-700 shadow-2xs transition">
        ${iconHtml}
        <span>${esc(item.name)}</span>
      </span>`;
  }

  const skillsGrid = document.getElementById("skills-grid");
  if (skillsGrid) {
    skillsGrid.innerHTML = skills
      .map(
        (cat, i) => `
        <div class="reveal card-lift bg-slate-50 rounded-2xl border border-slate-200 hover:border-emerald-200 p-6 shadow-xs space-y-4" style="--reveal-delay: ${i * 90}ms;">
          <div>
            <h3 class="text-base font-extrabold text-slate-900">${esc(cat.group)}</h3>
            <p class="text-xs text-slate-500 mt-1 leading-relaxed">${esc(cat.description)}</p>
          </div>
          <div class="flex flex-wrap gap-2">
            ${cat.items.map(renderSkillItem).join("")}
          </div>
        </div>`
      )
      .join("");
  }

  // ==================== 5. EDUCATION & BACKGROUND ====================
  const eduList = document.getElementById("education-list");
  if (eduList) {
    eduList.innerHTML = education
      .map(
        (e) => `
        <div class="reveal card-lift bg-white rounded-2xl border border-slate-200 hover:border-emerald-200 p-6 shadow-xs flex flex-col sm:flex-row items-start gap-5">
          ${
            e.logo
              ? `<img src="${esc(e.logo)}" alt="${esc(e.institution)} seal" class="h-20 w-20 rounded-full object-cover ring-2 ring-slate-200 bg-white shrink-0 shadow-xs">`
              : ""
          }
          <div class="space-y-1.5 min-w-0">
            <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">${esc(e.period)}</span>
            <h4 class="text-lg font-extrabold text-slate-900 pt-1 leading-snug">${esc(e.degree)}</h4>
            <p class="text-sm font-semibold text-slate-700">${esc(e.institution)}</p>
            ${e.location ? `<p class="text-xs text-slate-400">${esc(e.location)}</p>` : ""}
            <p class="text-sm text-slate-600 leading-relaxed pt-2">${esc(e.details)}</p>
          </div>
        </div>`
      )
      .join("");
  }

  const certList = document.getElementById("certifications-list");
  const credHeading = document.getElementById("credentials-heading");
  const rightHeading = document.getElementById("credentials-right-heading");
  if (certList) {
    const hasCerts = Array.isArray(certifications) && certifications.length > 0;
    const hasFocus = Array.isArray(academicFocus) && academicFocus.length > 0;

    if (credHeading) {
      credHeading.textContent = hasCerts
        ? "Education & Certifications"
        : "Education & Relevant Coursework";
    }
    if (rightHeading) {
      rightHeading.textContent = hasCerts ? "Certifications & Coursework" : "Relevant Coursework";
    }

    let rightHtml = "";
    if (hasCerts) {
      rightHtml += certifications
        .map(
          (c, i) => `
          <div class="reveal card-lift bg-white rounded-2xl border border-emerald-200 p-5 shadow-xs space-y-1.5" style="--reveal-delay: ${i * 75}ms;">
            <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">${esc(c.date)}</span>
            <h4 class="text-base font-extrabold text-slate-900 pt-1">${esc(c.title)}</h4>
            <p class="text-xs font-semibold text-slate-600">${esc(c.issuer)}</p>
            ${c.details ? `<p class="text-xs text-slate-500 leading-relaxed pt-1">${esc(c.details)}</p>` : ""}
            ${
              c.credentialUrl
                ? `<a href="${esc(c.credentialUrl)}" target="_blank" rel="noopener noreferrer" class="inline-block pt-1 text-xs font-bold text-emerald-700 hover:underline">View Credential &#8599;</a>`
                : ""
            }
          </div>`
        )
        .join("");
    }
    if (hasFocus) {
      if (hasCerts) {
        rightHtml += `<p class="reveal text-[11px] font-bold uppercase tracking-widest text-slate-400 pt-2">Relevant Coursework</p>`;
      }
      rightHtml += academicFocus
        .map(
          (f, i) => `
          <div class="reveal card-lift bg-white rounded-2xl border border-slate-200 hover:border-emerald-200 p-4 shadow-xs flex items-start gap-3" style="--reveal-delay: ${(i + 1) * 65}ms;">
            <span class="mt-1.5 h-2 w-2 rounded-full bg-emerald-600 shrink-0"></span>
            <div>
              <h4 class="text-sm font-bold text-slate-900">${esc(f.title)}</h4>
              <p class="text-xs text-slate-500 mt-0.5 leading-relaxed">${esc(f.note)}</p>
            </div>
          </div>`
        )
        .join("");
    }
    certList.className = "space-y-3";
    certList.innerHTML = rightHtml;
  }

  // ==================== 5b. BEYOND THE CODE (GITHUB HEATMAP & SOUNDTRACK) ====================
  if (githubUsername) {
    setText("github-handle-label", `@${githubUsername}`);
    const ghLink = document.getElementById("github-activity-link");
    const ghImg = document.getElementById("github-chart-img");
    if (ghLink) ghLink.href = `https://github.com/${githubUsername}`;
    if (ghImg) {
      ghImg.src = `https://ghchart.rshah.org/047857/${encodeURIComponent(githubUsername)}`;
      ghImg.alt = `GitHub contribution heatmap for ${githubUsername}`;
    }
  }

  const pillsEl = document.getElementById("soundtrack-pills");
  const spotifyFrame = document.getElementById("spotify-embed");
  if (soundtrack && Array.isArray(soundtrack.tracks) && soundtrack.tracks.length && pillsEl && spotifyFrame) {
    setText("soundtrack-artist", `On repeat · ${soundtrack.artist}`);
    let activeIdx = 0;

    function renderTrackPills() {
      pillsEl.innerHTML = soundtrack.tracks
        .map((t, idx) => {
          const isActive = idx === activeIdx;
          const cls = isActive
            ? "bg-emerald-700 text-white border-emerald-700 shadow-xs"
            : "bg-white text-slate-700 border-slate-200 hover:border-emerald-300 hover:text-emerald-800";
          return `<button type="button" data-track-idx="${idx}" class="px-3 py-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${cls}">${esc(t.title)}</button>`;
        })
        .join("");
    }

    function selectTrack(idx) {
      const track = soundtrack.tracks[idx];
      if (!track) return;
      activeIdx = idx;
      spotifyFrame.src = `https://open.spotify.com/embed/track/${encodeURIComponent(track.spotifyId)}?utm_source=generator`;
      renderTrackPills();
    }

    pillsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-track-idx]");
      if (!btn) return;
      selectTrack(Number(btn.getAttribute("data-track-idx")));
    });

    selectTrack(0);
  }

  // ==================== 6. CONTACT & SOCIALS ====================
  const emailLink = document.getElementById("contact-email-link");
  if (emailLink) {
    emailLink.textContent = profile.email;
    emailLink.href = `mailto:${profile.email}`;
  }

  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(profile.email);
        copyBtn.textContent = "Copied!";
        showToast("Email copied to clipboard.");
        setTimeout(() => (copyBtn.textContent = "Copy"), 2000);
      } catch {
        showToast(profile.email);
      }
    });
  }

  const socialLinks = document.getElementById("social-links");
  if (socialLinks) {
    const items = [];
    if (profile.githubUrl) {
      items.push(
        `<a href="${esc(profile.githubUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition">GitHub &#8599;</a>`
      );
    }
    if (profile.linkedinUrl) {
      items.push(
        `<a href="${esc(profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-bold transition">LinkedIn &#8599;</a>`
      );
    }
    items.push(
      `<button type="button" data-resume-trigger class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold transition cursor-pointer">Resume PDF</button>`
    );
    socialLinks.innerHTML = items.join("");
  }

  // ==================== 7. RESUME BUTTONS ====================
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-resume-trigger]");
    if (!trigger) return;
    if (profile.resumeUrl) {
      window.open(profile.resumeUrl, "_blank", "noopener,noreferrer");
    } else {
      showToast("Add your resume PDF path in js/data.js (resumeUrl) to enable downloads.");
    }
  });

  // ==================== 8. CASE-STUDY MODAL ====================
  const modal = document.getElementById("project-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalClose = document.getElementById("modal-close");

  function openProjectModal(projectId) {
    const p = projects.find((item) => item.id === projectId);
    if (!p || !modal) return;

    document.getElementById("modal-badges").innerHTML = `
      <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">${esc(p.category)}</span>
      ${renderStatusBadge(p.status)}
      <span class="font-mono text-xs text-slate-400">${esc(p.year)}</span>
    `;
    document.getElementById("modal-title").textContent = p.title;
    document.getElementById("modal-subtitle").textContent = p.subtitle;

    const videoHtml = p.video
      ? `<div class="rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
          <video
            src="${esc(p.video)}"
            ${p.screenshot ? `poster="${esc(p.screenshot)}"` : ""}
            controls
            autoplay
            loop
            muted
            playsinline
            class="w-full aspect-[16/9] object-contain bg-slate-950"
          ></video>
        </div>`
      : "";

    const galleryItems =
      Array.isArray(p.gallery) && p.gallery.length
        ? p.gallery
        : p.screenshot
          ? [{ src: p.screenshot, caption: p.title }]
          : [];

    const galleryHtml = !p.video && galleryItems.length
      ? `<div class="grid grid-cols-1 ${galleryItems.length > 1 ? "sm:grid-cols-2" : ""} gap-3">
          ${galleryItems
            .map(
              (img, idx) => `
              <a href="${esc(img.src)}" target="_blank" rel="noopener noreferrer" class="group block rounded-xl overflow-hidden border border-slate-200 bg-slate-50 hover:border-emerald-300 transition ${galleryItems.length === 3 && idx === 0 ? "sm:col-span-2" : ""}">
                <div class="aspect-[16/9] overflow-hidden bg-slate-900">
                  <img src="${esc(img.src)}" alt="${esc(img.caption)}" class="w-full h-full object-cover object-top group-hover:scale-[1.02] transition duration-300">
                </div>
                ${img.caption ? `<p class="px-3 py-1.5 text-[11px] font-medium text-slate-600 truncate">${esc(img.caption)} &#8599;</p>` : ""}
              </a>`
            )
            .join("")}
        </div>`
      : "";

    const bodyHtml = `
      ${videoHtml}
      ${galleryHtml}
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <p class="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">The Problem</p>
          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${esc(p.problem)}</p>
        </div>
        <div class="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200">
          <p class="text-[11px] font-bold uppercase tracking-wider text-emerald-800 mb-1">The Solution</p>
          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${esc(p.solution)}</p>
        </div>
      </div>
      <div>
        <p class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">${esc(p.highlightsLabel || "Key Technical Highlights")}</p>
        <ul class="space-y-2">
          ${p.highlights
            .map(
              (item) => `
              <li class="flex items-start gap-2 text-slate-700">
                <span class="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0"></span>
                <span>${esc(item)}</span>
              </li>`
            )
            .join("")}
        </ul>
      </div>
      <div>
        <p class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Tech Stack</p>
        <div class="flex flex-wrap gap-1.5">
          ${p.techStack
            .map((t) => `<span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold">${esc(t)}</span>`)
            .join("")}
        </div>
      </div>
    `;
    document.getElementById("modal-body").innerHTML = bodyHtml;

    const footerLinks = [];
    if (p.isPrivateRepo) {
      footerLinks.push(
        `<span class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 text-xs font-semibold">Private Capstone Repo</span>`
      );
    } else if (p.githubUrl) {
      footerLinks.push(
        `<a href="${esc(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition">View Source on GitHub &#8599;</a>`
      );
    }
    if (p.liveUrl) {
      footerLinks.push(
        `<a href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition">Open Live Demo &#8599;</a>`
      );
    }
    if (p.apkUrl) {
      footerLinks.push(
        `<a href="${esc(p.apkUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition">Download Android APK &#8599;</a>`
      );
    }
    document.getElementById("modal-footer").innerHTML = `
      <div class="flex flex-wrap gap-2">${footerLinks.join("")}</div>
      <button type="button" id="modal-footer-close" class="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 cursor-pointer">Close</button>
    `;

    document.getElementById("modal-footer-close")?.addEventListener("click", closeProjectModal);
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => modal.classList.add("is-open"));
  }

  function closeProjectModal() {
    if (!modal || modal.classList.contains("hidden")) return;
    modal.querySelectorAll("video").forEach((v) => v.pause());
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => {
      if (!modal.classList.contains("is-open")) {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
      }
    }, 240);
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-project]");
    if (btn) openProjectModal(btn.getAttribute("data-open-project"));
  });
  modalBackdrop?.addEventListener("click", closeProjectModal);
  modalClose?.addEventListener("click", closeProjectModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });

  // ==================== 9. MOBILE MENU ====================
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  mobileBtn?.addEventListener("click", () => {
    const isHidden = mobileMenu.classList.toggle("hidden");
    mobileBtn.setAttribute("aria-expanded", String(!isHidden));
  });
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu?.classList.add("hidden");
      mobileBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // ==================== 10. WEB3FORMS CONTACT FORM ====================
  const contactForm = document.getElementById("contact-form");
  const contactStatus = document.getElementById("contact-status");
  const contactSubmit = document.getElementById("contact-submit");

  function setFormStatus(type, message) {
    if (!contactStatus) return;
    contactStatus.className =
      type === "success"
        ? "rounded-xl p-3 text-xs font-medium bg-emerald-50 border border-emerald-200 text-emerald-800"
        : "rounded-xl p-3 text-xs font-medium bg-amber-50 border border-amber-200 text-amber-900";
    contactStatus.textContent = message;
  }

  contactForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);

    if (!profile.web3formsAccessKey) {
      const subject = encodeURIComponent(formData.get("subject") || "Portfolio Inquiry");
      const body = encodeURIComponent(
        `From: ${formData.get("name")} (${formData.get("email")})\n\n${formData.get("message")}`
      );
      setFormStatus(
        "info",
        "Opening your email client... (Tip: paste your free Web3Forms access key in js/data.js to send messages directly from this page!)"
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    formData.append("access_key", profile.web3formsAccessKey);
    contactSubmit.disabled = true;
    contactSubmit.textContent = "Sending...";

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const json = await res.json();
      if (json.success) {
        setFormStatus("success", "Message sent! Thank you for reaching out — I will reply as soon as possible.");
        contactForm.reset();
      } else {
        setFormStatus("info", json.message || "Could not send message right now. Please email me directly.");
      }
    } catch {
      setFormStatus("info", "Network error while sending. Please reach out directly via email.");
    } finally {
      contactSubmit.disabled = false;
      contactSubmit.textContent = "Send Message";
    }
  });

  // ==================== 11. INTERACTIVE 3D GALLERY SCULPTURE ====================
  const heroStage = document.getElementById("hero-stage");
  const sculptureWrap = document.getElementById("hero-sculpture-wrap");
  const sculptureImg = document.getElementById("hero-portrait");
  const heroSpotlight = document.getElementById("hero-spotlight");

  if (heroStage && sculptureWrap && sculptureImg && window.matchMedia("(pointer: fine)").matches) {
    let targetRx = 0, targetRy = 0, targetTx = 0, targetTy = 0, targetScale = 1;
    let curRx = 0, curRy = 0, curTx = 0, curTy = 0, curScale = 1;
    let targetSpotX = 50, targetSpotY = 48;
    let curSpotX = 50, curSpotY = 48;
    let isHoveringStatue = false;
    let rafId = null;

    function animateSculpture() {
      const ease = 0.085;
      curRx += (targetRx - curRx) * ease;
      curRy += (targetRy - curRy) * ease;
      curTx += (targetTx - curTx) * ease;
      curTy += (targetTy - curTy) * ease;
      curScale += (targetScale - curScale) * ease;
      curSpotX += (targetSpotX - curSpotX) * 0.09;
      curSpotY += (targetSpotY - curSpotY) * 0.09;

      sculptureImg.style.transform =
        `perspective(1100px) translate3d(${curTx.toFixed(2)}px, ${curTy.toFixed(2)}px, 0) ` +
        `rotateX(${curRx.toFixed(2)}deg) rotateY(${curRy.toFixed(2)}deg) scale(${curScale.toFixed(4)})`;

      // Dynamic spotlight shadow shifts opposite cursor movement
      const shadowX = (-curRy * 1.6).toFixed(1);
      const shadowY = (22 + curRx * 1.2).toFixed(1);
      const blur = isHoveringStatue ? 38 : 30;
      const alpha = isHoveringStatue ? 0.24 : 0.17;
      sculptureImg.style.filter = `drop-shadow(${shadowX}px ${shadowY}px ${blur}px rgba(15, 23, 42, ${alpha}))`;

      if (heroSpotlight) {
        heroSpotlight.style.left = `${curSpotX.toFixed(2)}%`;
        heroSpotlight.style.top = `${curSpotY.toFixed(2)}%`;
      }

      const settled =
        Math.abs(targetRx - curRx) < 0.01 &&
        Math.abs(targetRy - curRy) < 0.01 &&
        Math.abs(targetTx - curTx) < 0.02 &&
        Math.abs(targetTy - curTy) < 0.02 &&
        Math.abs(targetScale - curScale) < 0.0005 &&
        Math.abs(targetSpotX - curSpotX) < 0.05 &&
        Math.abs(targetSpotY - curSpotY) < 0.05;

      if (!settled) {
        rafId = requestAnimationFrame(animateSculpture);
      } else {
        rafId = null;
      }
    }

    function kickAnimation() {
      if (!rafId) rafId = requestAnimationFrame(animateSculpture);
    }

    heroStage.addEventListener("mousemove", (e) => {
      const rect = heroStage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;  // -0.5 to 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      // Subtle museum-grade 3D tilt & magnetic follow
      const mult = isHoveringStatue ? 1.45 : 0.9;
      targetRy = nx * 16 * mult;
      targetRx = -ny * 12 * mult;
      targetTx = nx * 18 * mult;
      targetTy = ny * 12 * mult;
      targetSpotX = 50 + nx * 38;
      targetSpotY = 48 + ny * 28;
      kickAnimation();
    });

    sculptureWrap.addEventListener("mouseenter", () => {
      isHoveringStatue = true;
      sculptureWrap.classList.add("is-interactive");
      targetScale = 1.045;
      kickAnimation();
    });

    sculptureWrap.addEventListener("mouseleave", () => {
      isHoveringStatue = false;
      sculptureWrap.classList.remove("is-interactive");
      targetScale = 1;
      kickAnimation();
    });

    heroStage.addEventListener("mouseleave", () => {
      isHoveringStatue = false;
      sculptureWrap.classList.remove("is-interactive");
      targetRx = 0;
      targetRy = 0;
      targetTx = 0;
      targetTy = 0;
      targetScale = 1;
      targetSpotX = 50;
      targetSpotY = 48;
      kickAnimation();
    });
  }

  // ==================== 12. SCROLL-REVEAL CHOREOGRAPHY ====================
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.classList.add("is-visible");
            el.addEventListener(
              "transitionend",
              () => {
                el.style.willChange = "auto";
              },
              { once: true }
            );
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -15px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // ==================== 12b. AUTO-PAUSE OFF-SCREEN PREVIEW VIDEOS ====================
  const previewVideos = document.querySelectorAll(".project-preview-video");
  if ("IntersectionObserver" in window && previewVideos.length) {
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vid = entry.target;
          if (entry.isIntersecting) {
            vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        });
      },
      { threshold: 0.2 }
    );
    previewVideos.forEach((v) => videoObserver.observe(v));
  }

  // ==================== 13. SCROLL PROGRESS BAR & ACTIVE NAV SPY ====================
  const progressBar = document.getElementById("scroll-progress");
  const navLinks = Array.from(document.querySelectorAll(".nav-link[data-nav-section]"));
  const trackedSections = navLinks
    .map((link) => document.getElementById(link.getAttribute("data-nav-section")))
    .filter(Boolean);

  let scrollTicking = false;
  function onScrollUpdate() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      const ratio = Math.min(1, Math.max(0, scrollTop / docHeight));
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    let currentId = "";
    const triggerY = scrollTop + 140;
    for (const sec of trackedSections) {
      if (sec.offsetTop <= triggerY) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("data-nav-section") === currentId);
    });
    scrollTicking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(onScrollUpdate);
      }
    },
    { passive: true }
  );
  onScrollUpdate();
})();
