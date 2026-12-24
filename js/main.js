/**
 * Renders portfolio content from window.PORTFOLIO_DATA and wires interactive UI:
 * - Mobile menu drawer
 * - Flagship & grid project cards + accessible Case-Study Modal
 * - Copy email + toast notifications
 * - Resume download check
 * - Backend-free Web3Forms contact submission (with mailto fallback)
 */
(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const { profile, projects, skills, education, certifications } = data;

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
  setText("nav-name", profile.fullName);
  setText("hero-role-label", profile.roleLabel);
  setText("hero-availability", profile.availability);
  setText("hero-year", profile.yearBadge);
  setText("hero-location", profile.location.toUpperCase());
  setText("hero-headline", profile.headline);
  setText("hero-intro", profile.shortIntro);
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
        (h) => `
        <div class="bg-slate-50 rounded-2xl border border-slate-200/90 p-4 shadow-xs">
          <p class="text-[11px] font-bold uppercase tracking-wider text-emerald-700">${esc(h.label)}</p>
          <p class="text-sm font-bold text-slate-900 mt-1">${esc(h.value)}</p>
        </div>`
      )
      .join("");
  }

  // ==================== 3. PROJECTS SHOWCASE ====================
  function renderVisualPreview(project, isFeatured) {
    if (project.screenshot) {
      return `
        <div class="relative overflow-hidden ${isFeatured ? "h-64 lg:h-full min-h-64" : "h-44"} bg-slate-100 border-b ${isFeatured ? "lg:border-b-0 lg:border-r" : ""} border-slate-200">
          <img src="${esc(project.screenshot)}" alt="${esc(project.title)} preview" class="w-full h-full object-cover group-hover:scale-[1.02] transition duration-300">
        </div>`;
    }

    // Crisp architectural preview card when no screenshot is attached yet
    const bgClass =
      project.accent === "emerald"
        ? "from-emerald-900 via-emerald-800 to-slate-900"
        : "from-slate-800 via-slate-900 to-slate-950";
    return `
      <div class="relative overflow-hidden ${isFeatured ? "min-h-64 lg:h-full" : "h-44"} bg-gradient-to-br ${bgClass} p-6 flex flex-col justify-between text-white">
        <div aria-hidden="true" class="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-emerald-400/15 blur-2xl"></div>
        <div class="relative z-10 flex items-center justify-between gap-2">
          <span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/10 text-emerald-200 ring-1 ring-white/15">${esc(project.category)}</span>
          <span class="font-mono text-xs text-slate-300">${esc(project.year)}</span>
        </div>
        <div class="relative z-10 mt-6">
          <p class="font-display text-3xl sm:text-4xl tracking-wide leading-none text-white/95">${esc(project.title.toUpperCase())}</p>
          <p class="text-xs text-emerald-200/90 mt-1.5">${esc(project.subtitle)}</p>
        </div>
      </div>`;
  }

  function renderStatusBadge(status) {
    const lower = status.toLowerCase();
    let cls = "bg-slate-100 text-slate-700 border-slate-200";
    if (lower.includes("live")) {
      cls = "bg-emerald-50 text-emerald-700 border-emerald-200";
    } else if (lower.includes("refinement") || lower.includes("progress")) {
      cls = "bg-amber-50 text-amber-800 border-amber-200";
    }
    return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${cls}">${esc(status)}</span>`;
  }

  const projectsContainer = document.getElementById("projects-container");
  if (projectsContainer && Array.isArray(projects)) {
    const featured = projects.find((p) => p.featured);
    const others = projects.filter((p) => !p.featured);

    let html = "";

    if (featured) {
      html += `
        <article class="group bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div class="lg:col-span-5">
            ${renderVisualPreview(featured, true)}
          </div>
          <div class="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div class="space-y-3">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-700 text-white">Flagship Project</span>
                ${renderStatusBadge(featured.status)}
              </div>
              <div>
                <h3 class="text-2xl font-extrabold text-slate-900">${esc(featured.title)}</h3>
                <p class="text-xs font-semibold text-emerald-700 mt-0.5">${esc(featured.subtitle)}</p>
              </div>
              <p class="text-sm text-slate-600 leading-relaxed">${esc(featured.summary)}</p>
              <div class="flex flex-wrap gap-1.5 pt-1">
                ${featured.techStack
                  .map(
                    (t) =>
                      `<span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold">${esc(t)}</span>`
                  )
                  .join("")}
              </div>
            </div>

            <div class="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
              <button type="button" data-open-project="${esc(featured.id)}" class="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-xs transition cursor-pointer">
                Read Case Study
              </button>
              ${
                featured.githubUrl
                  ? `<a href="${esc(featured.githubUrl)}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition">GitHub Repo &#8599;</a>`
                  : ""
              }
              ${
                featured.liveUrl
                  ? `<a href="${esc(featured.liveUrl)}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition">Live Demo &#8599;</a>`
                  : `<span class="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-500 text-xs font-medium">Live Demo Coming Soon</span>`
              }
            </div>
          </div>
        </article>`;
    }

    if (others.length) {
      html += `<div class="grid grid-cols-1 md:grid-cols-2 gap-6">`;
      html += others
        .map(
          (p) => `
          <article class="group bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition overflow-hidden flex flex-col">
            ${renderVisualPreview(p, false)}
            <div class="p-6 flex-1 flex flex-col justify-between gap-4">
              <div class="space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  ${renderStatusBadge(p.status)}
                  <span class="text-xs font-mono text-slate-400">${esc(p.year)}</span>
                </div>
                <h3 class="text-lg font-extrabold text-slate-900">${esc(p.title)}</h3>
                <p class="text-sm text-slate-600 leading-relaxed">${esc(p.summary)}</p>
                <div class="flex flex-wrap gap-1.5 pt-1">
                  ${p.techStack
                    .map(
                      (t) =>
                        `<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold">${esc(t)}</span>`
                    )
                    .join("")}
                </div>
              </div>

              <div class="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
                <button type="button" data-open-project="${esc(p.id)}" class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-emerald-700 text-white text-xs font-bold transition cursor-pointer">
                  Case Study
                </button>
                ${
                  p.githubUrl
                    ? `<a href="${esc(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition">GitHub &#8599;</a>`
                    : ""
                }
                ${
                  p.liveUrl
                    ? `<a href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition">Live &#8599;</a>`
                    : ""
                }
              </div>
            </div>
          </article>`
        )
        .join("");
      html += `</div>`;
    }

    projectsContainer.innerHTML = html;
  }

  // ==================== 4. TECHNICAL SKILLS ====================
  const skillsGrid = document.getElementById("skills-grid");
  if (skillsGrid) {
    skillsGrid.innerHTML = skills
      .map(
        (cat) => `
        <div class="bg-slate-50 rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div>
            <h3 class="text-base font-extrabold text-slate-900">${esc(cat.group)}</h3>
            <p class="text-xs text-slate-500 mt-1">${esc(cat.description)}</p>
          </div>
          <div class="flex flex-wrap gap-2">
            ${cat.items
              .map(
                (item) =>
                  `<span class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-2xs">${esc(item)}</span>`
              )
              .join("")}
          </div>
        </div>`
      )
      .join("");
  }

  // ==================== 5. EDUCATION & CERTIFICATIONS ====================
  const eduList = document.getElementById("education-list");
  if (eduList) {
    eduList.innerHTML = education
      .map(
        (e) => `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-1.5">
          <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">${esc(e.period)}</span>
          <h4 class="text-base font-extrabold text-slate-900 pt-1">${esc(e.degree)}</h4>
          <p class="text-xs font-semibold text-slate-600">${esc(e.institution)}</p>
          <p class="text-xs text-slate-500 leading-relaxed pt-1">${esc(e.details)}</p>
        </div>`
      )
      .join("");
  }

  const certList = document.getElementById("certifications-list");
  if (certList) {
    certList.innerHTML = certifications
      .map(
        (c) => `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between gap-3">
          <div>
            <span class="text-[11px] font-mono font-semibold text-slate-400">${esc(c.date)}</span>
            <h4 class="text-sm font-bold text-slate-900 mt-0.5">${esc(c.title)}</h4>
            <p class="text-xs text-slate-500 mt-1">${esc(c.issuer)}</p>
          </div>
          ${
            c.credentialUrl
              ? `<a href="${esc(c.credentialUrl)}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold text-emerald-700 hover:underline">View Credential &#8599;</a>`
              : `<span class="text-[11px] text-slate-400">Update in js/data.js</span>`
          }
        </div>`
      )
      .join("");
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

    const bodyHtml = `
      ${
        p.screenshot
          ? `<img src="${esc(p.screenshot)}" alt="${esc(p.title)}" class="w-full max-h-64 object-cover rounded-xl border border-slate-200">`
          : ""
      }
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
        <p class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Key Technical Highlights</p>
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
    if (p.githubUrl) {
      footerLinks.push(
        `<a href="${esc(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition">View Source on GitHub &#8599;</a>`
      );
    }
    if (p.liveUrl) {
      footerLinks.push(
        `<a href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition">Open Live Demo &#8599;</a>`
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
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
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
})();
