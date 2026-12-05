/**
 * Viyas Portfolio — Interactive Application Engine
 * Handles dynamic rendering, N-item pagination, search/filtering,
 * project detail modals, live Portfolio Studio (localStorage + data.js export),
 * resume preview, and responsive navigation.
 */

(function () {
  "use strict";

  const STORAGE_KEY = "viyas_portfolio_custom_v1";
  const PROJECTS_PAGE_SIZE = 6;
  const ACHIEVEMENTS_PAGE_SIZE = 4;

  const baseData = window.PORTFOLIO_DATA;
  if (!baseData) {
    console.error("PORTFOLIO_DATA missing. Make sure data.js is loaded before app.js.");
    return;
  }

  const state = {
    projects: [],
    achievements: [],
    projectCategory: "All",
    projectSearch: "",
    projectSort: "featured",
    projectsLimit: PROJECTS_PAGE_SIZE,
    achievementCategory: "All",
    achievementsLimit: ACHIEVEMENTS_PAGE_SIZE
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    if (!url) return "";
    try {
      const parsed = new URL(url, window.location.origin);
      return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.href : "";
    } catch {
      return "";
    }
  }

  function loadCustomAdditions() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { projects: [], achievements: [] };
      const parsed = JSON.parse(raw);
      return {
        projects: Array.isArray(parsed.projects) ? parsed.projects : [],
        achievements: Array.isArray(parsed.achievements) ? parsed.achievements : []
      };
    } catch {
      return { projects: [], achievements: [] };
    }
  }

  function saveCustomAdditions(custom) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(custom));
    } catch (err) {
      console.warn("Unable to persist to localStorage:", err);
    }
  }

  function syncDataFromSources() {
    const custom = loadCustomAdditions();
    state.projects = [...custom.projects, ...baseData.projects];
    state.achievements = [...custom.achievements, ...baseData.achievements];
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     Profile, About, Skills, Journey & Contact Rendering
     ------------------------------------------------------------------------ */
  function renderProfileAndStats() {
    const { profile, skills } = baseData;
    const totalSkills = skills.reduce((acc, g) => acc + g.items.length, 0);
    const uniqueDomains = new Set(state.projects.map((p) => p.category)).size;

    document.getElementById("brand-monogram").textContent = profile.monogram || "V.";
    document.getElementById("brand-name").textContent = profile.name;
    document.getElementById("hero-availability").textContent = profile.availability;
    document.getElementById("hero-name").textContent = profile.name;
    document.getElementById("hero-headline").textContent = profile.headline;
    document.getElementById("hero-tagline").textContent = profile.tagline;
    document.getElementById("avatar-initials").textContent = profile.name.charAt(0).toUpperCase();
    document.getElementById("card-fullname").textContent = profile.fullName || profile.name;
    document.getElementById("card-role").textContent = profile.role;
    document.getElementById("card-college").textContent = profile.college.name;
    document.getElementById("card-degree").textContent = profile.college.degree;

    document.getElementById("stat-projects").textContent = `${state.projects.length}+`;
    document.getElementById("stat-achievements").textContent = `${state.achievements.length}+`;
    document.getElementById("stat-skills").textContent = `${totalSkills}+`;
    document.getElementById("stat-categories").textContent = String(uniqueDomains);

    document.getElementById("projects-total-badge").textContent = String(state.projects.length);
    document.getElementById("achievements-total-badge").textContent = String(
      state.achievements.length
    );

    const socialEntries = [
      { label: "GitHub", url: profile.contact.github },
      { label: "LinkedIn", url: profile.contact.linkedin },
      { label: "LeetCode", url: profile.contact.leetcode },
      { label: "X / Twitter", url: profile.contact.twitter }
    ].filter((s) => safeUrl(s.url));

    const socialMarkup = socialEntries
      .map(
        (s) =>
          `<a class="social-chip" href="${escapeHtml(safeUrl(s.url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)} ↗</a>`
      )
      .join("");

    document.getElementById("hero-social-links").innerHTML = socialMarkup;
    document.getElementById("contact-socials").innerHTML = socialMarkup;

    document.getElementById("contact-email-text").textContent = profile.contact.email;
    document.getElementById("contact-college-text").textContent = profile.college.name;
    document.getElementById("contact-location-text").textContent = profile.location;
    document.getElementById("footer-name").textContent = profile.name;
    document.getElementById("footer-college").textContent = profile.college.name;
  }

  function renderAbout() {
    const { profile } = baseData;
    document.getElementById("about-paragraphs").innerHTML = profile.aboutParagraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    document.getElementById("about-college-name").textContent = profile.college.name;
    document.getElementById("about-college-degree").textContent = profile.college.degree;
    document.getElementById("about-college-period").textContent = profile.college.period;
    document.getElementById("about-college-highlights").innerHTML = profile.college.highlights
      .map((h) => `<li>${escapeHtml(h)}</li>`)
      .join("");

    document.getElementById("focus-areas-grid").innerHTML = profile.focusAreas
      .map(
        (area, idx) => `
        <article class="focus-card card">
          <span class="focus-index">0${idx + 1}</span>
          <h3>${escapeHtml(area.title)}</h3>
          <p>${escapeHtml(area.description)}</p>
        </article>`
      )
      .join("");
  }

  function renderSkills() {
    document.getElementById("skills-grid").innerHTML = baseData.skills
      .map(
        (group) => `
        <article class="skill-group card">
          <h3>${escapeHtml(group.group)}</h3>
          <div class="skill-pills">
            ${group.items.map((item) => `<span class="skill-pill">${escapeHtml(item)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");
  }

  function renderJourney() {
    document.getElementById("journey-timeline").innerHTML = baseData.journey
      .map(
        (item) => `
        <article class="timeline-item card">
          <div class="timeline-meta">
            <span class="timeline-org">${escapeHtml(item.organization)}</span>
            <span class="mono-muted">${escapeHtml(item.period)}</span>
          </div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
        </article>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Projects (Scalable N-Item Rendering, Search, Category Filter & Pagination)
     ------------------------------------------------------------------------ */
  function getProjectCategories() {
    const counts = new Map();
    state.projects.forEach((p) => {
      counts.set(p.category, (counts.get(p.category) || 0) + 1);
    });
    return [
      { name: "All", count: state.projects.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({ name, count }))
    ];
  }

  function getFilteredProjects() {
    const query = state.projectSearch.trim().toLowerCase();
    const list = state.projects.filter((project) => {
      const catMatch =
        state.projectCategory === "All" || project.category === state.projectCategory;
      if (!catMatch) return false;
      if (!query) return true;
      const haystack = [
        project.title,
        project.category,
        project.summary,
        project.description,
        ...(project.tech || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });

    if (state.projectSort === "featured") {
      list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    } else if (state.projectSort === "newest") {
      list.sort((a, b) => String(b.year).localeCompare(String(a.year)));
    } else if (state.projectSort === "title") {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }

    return list;
  }

  function renderProjectFilters() {
    const categories = getProjectCategories();
    const container = document.getElementById("project-filters");
    container.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-pill ${state.projectCategory === cat.name ? "active" : ""}"
          data-project-category="${escapeHtml(cat.name)}"
          role="tab"
          aria-selected="${state.projectCategory === cat.name}"
        >
          <span>${escapeHtml(cat.name)}</span>
          <span class="filter-pill-count">${cat.count}</span>
        </button>`
      )
      .join("");
  }

  function renderProjects() {
    renderProjectFilters();
    const filtered = getFilteredProjects();
    const visible = filtered.slice(0, state.projectsLimit);
    const grid = document.getElementById("projects-grid");
    const emptyState = document.getElementById("projects-empty");
    const pagination = document.getElementById("projects-pagination");
    const countLabel = document.getElementById("project-results-count");

    countLabel.textContent = `Showing ${visible.length} of ${filtered.length} project${
      filtered.length === 1 ? "" : "s"
    }`;

    if (filtered.length === 0) {
      grid.innerHTML = "";
      emptyState.hidden = false;
      pagination.hidden = true;
      return;
    }

    emptyState.hidden = true;
    grid.innerHTML = visible
      .map((project) => {
        const liveHref = safeUrl(project.liveUrl);
        const repoHref = safeUrl(project.repoUrl);
        const tags = (project.tech || []).slice(0, 4);
        const extraTags = (project.tech || []).length - tags.length;

        return `
        <article class="project-card card" style="--card-accent: ${escapeHtml(project.accent || "#2563EB")}">
          <div class="project-card-top">
            <div class="project-badges">
              <span class="pill-tag">${escapeHtml(project.category)}</span>
              ${project.featured ? '<span class="featured-badge">Featured</span>' : ""}
            </div>
            <span class="mono-muted">${escapeHtml(project.year)}</span>
          </div>

          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-summary">${escapeHtml(project.summary)}</p>

          ${
            project.metrics
              ? `<span class="project-metric">${escapeHtml(project.metrics)}</span>`
              : ""
          }

          <div class="tag-list">
            ${tags.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
            ${extraTags > 0 ? `<span class="tech-tag">+${extraTags}</span>` : ""}
          </div>

          <div class="project-card-actions">
            <button
              type="button"
              class="btn btn-outline btn-sm"
              data-open-project="${escapeHtml(project.id)}"
            >
              Details →
            </button>
            <div class="project-ext-links">
              ${
                liveHref
                  ? `<a href="${escapeHtml(liveHref)}" target="_blank" rel="noopener noreferrer">Live ↗</a>`
                  : ""
              }
              ${
                repoHref
                  ? `<a href="${escapeHtml(repoHref)}" target="_blank" rel="noopener noreferrer">Code ↗</a>`
                  : ""
              }
            </div>
          </div>
        </article>`;
      })
      .join("");

    const remaining = filtered.length - visible.length;
    if (remaining > 0) {
      pagination.hidden = false;
      document.getElementById("projects-load-more").textContent = `Load More (${remaining} remaining)`;
    } else {
      pagination.hidden = true;
    }
  }

  /* ------------------------------------------------------------------------
     Achievements (Scalable N-Item Rendering, Filtering & Pagination)
     ------------------------------------------------------------------------ */
  function getAchievementCategories() {
    const counts = new Map();
    state.achievements.forEach((a) => {
      counts.set(a.category, (counts.get(a.category) || 0) + 1);
    });
    return [
      { name: "All", count: state.achievements.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({ name, count }))
    ];
  }

  function renderAchievements() {
    const categories = getAchievementCategories();
    document.getElementById("achievement-filters").innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-pill ${state.achievementCategory === cat.name ? "active" : ""}"
          data-achievement-category="${escapeHtml(cat.name)}"
          role="tab"
          aria-selected="${state.achievementCategory === cat.name}"
        >
          <span>${escapeHtml(cat.name)}</span>
          <span class="filter-pill-count">${cat.count}</span>
        </button>`
      )
      .join("");

    const filtered =
      state.achievementCategory === "All"
        ? state.achievements
        : state.achievements.filter((a) => a.category === state.achievementCategory);

    const visible = filtered.slice(0, state.achievementsLimit);
    document.getElementById(
      "achievement-results-count"
    ).textContent = `Showing ${visible.length} of ${filtered.length}`;

    document.getElementById("achievements-grid").innerHTML = visible
      .map(
        (ach) => `
        <article class="achievement-card card">
          <div class="achievement-head">
            <div>
              <span class="pill-tag">${escapeHtml(ach.category)}</span>
              ${
                ach.badge
                  ? `<span class="achievement-badge">${escapeHtml(ach.badge)}</span>`
                  : ""
              }
            </div>
            <span class="mono-muted">${escapeHtml(ach.year)}</span>
          </div>
          <h3>${escapeHtml(ach.title)}</h3>
          <span class="achievement-issuer">${escapeHtml(ach.issuer)}</span>
          <p>${escapeHtml(ach.description)}</p>
        </article>`
      )
      .join("");

    const pagination = document.getElementById("achievements-pagination");
    const remaining = filtered.length - visible.length;
    if (remaining > 0) {
      pagination.hidden = false;
      document.getElementById(
        "achievements-load-more"
      ).textContent = `Load More (${remaining} remaining)`;
    } else {
      pagination.hidden = true;
    }
  }

  /* ------------------------------------------------------------------------
     Project Detail Modal
     ------------------------------------------------------------------------ */
  function openProjectModal(projectId) {
    const project = state.projects.find((p) => p.id === projectId);
    if (!project) return;

    document.getElementById("modal-project-category").textContent = project.category;
    document.getElementById("modal-project-year").textContent = project.year;
    document.getElementById("modal-project-title").textContent = project.title;
    document.getElementById("modal-project-description").textContent =
      project.description || project.summary;

    const metricWrap = document.getElementById("modal-project-metric-wrap");
    if (project.metrics) {
      metricWrap.hidden = false;
      document.getElementById("modal-project-metric").textContent = project.metrics;
    } else {
      metricWrap.hidden = true;
    }

    const highlights = project.highlights && project.highlights.length
      ? project.highlights
      : [project.summary];
    document.getElementById("modal-project-highlights").innerHTML = highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    document.getElementById("modal-project-tech").innerHTML = (project.tech || [])
      .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
      .join("");

    const linksHtml = [];
    const liveHref = safeUrl(project.liveUrl);
    const repoHref = safeUrl(project.repoUrl);
    if (liveHref) {
      linksHtml.push(
        `<a class="btn btn-primary btn-sm" href="${escapeHtml(liveHref)}" target="_blank" rel="noopener noreferrer">Open Live Demo ↗</a>`
      );
    }
    if (repoHref) {
      linksHtml.push(
        `<a class="btn btn-outline btn-sm" href="${escapeHtml(repoHref)}" target="_blank" rel="noopener noreferrer">View Source Code ↗</a>`
      );
    }
    document.getElementById("modal-project-links").innerHTML =
      linksHtml.join("") || '<span class="muted-text">Private / Local Showcase Project</span>';

    document.getElementById("project-modal").hidden = false;
  }

  function closeProjectModal() {
    document.getElementById("project-modal").hidden = true;
  }

  /* ------------------------------------------------------------------------
     Resume Preview Modal
     ------------------------------------------------------------------------ */
  function openResumeModal() {
    const { profile, skills, journey } = baseData;
    const sheet = document.getElementById("resume-sheet");

    sheet.innerHTML = `
      <div class="resume-head">
        <h2>${escapeHtml(profile.fullName || profile.name)}</h2>
        <p>${escapeHtml(profile.role)} · ${escapeHtml(profile.college.name)}</p>
        <p>${escapeHtml(profile.contact.email)} · ${escapeHtml(profile.location)}</p>
      </div>

      <div class="resume-block">
        <h4>Education</h4>
        <div class="resume-item">
          <div class="resume-item-head">
            <span>${escapeHtml(profile.college.name)} — ${escapeHtml(profile.college.degree)}</span>
            <span>${escapeHtml(profile.college.period)}</span>
          </div>
          <p>${escapeHtml(profile.college.highlights.join(" • "))}</p>
        </div>
      </div>

      <div class="resume-block">
        <h4>Key Projects (${state.projects.length} total)</h4>
        ${state.projects
          .slice(0, 5)
          .map(
            (p) => `
          <div class="resume-item">
            <div class="resume-item-head">
              <span>${escapeHtml(p.title)} (${escapeHtml(p.category)})</span>
              <span>${escapeHtml(p.year)}</span>
            </div>
            <p>${escapeHtml(p.summary)} <em>[${escapeHtml((p.tech || []).join(", "))}]</em></p>
          </div>`
          )
          .join("")}
      </div>

      <div class="resume-block">
        <h4>Achievements (${state.achievements.length} total)</h4>
        ${state.achievements
          .slice(0, 5)
          .map(
            (a) => `
          <div class="resume-item">
            <div class="resume-item-head">
              <span>${escapeHtml(a.title)}</span>
              <span>${escapeHtml(a.year)}</span>
            </div>
            <p>${escapeHtml(a.issuer)} — ${escapeHtml(a.description)}</p>
          </div>`
          )
          .join("")}
      </div>

      <div class="resume-block">
        <h4>Technical Skills</h4>
        ${skills
          .map(
            (g) =>
              `<p style="margin: 4px 0; font-size: 0.88rem;"><strong>${escapeHtml(g.group)}:</strong> ${escapeHtml(g.items.join(", "))}</p>`
          )
          .join("")}
      </div>

      <div class="resume-block">
        <h4>Experience & Leadership</h4>
        ${journey
          .map(
            (j) => `
          <div class="resume-item">
            <div class="resume-item-head">
              <span>${escapeHtml(j.title)} · ${escapeHtml(j.organization)}</span>
              <span>${escapeHtml(j.period)}</span>
            </div>
          </div>`
          )
          .join("")}
      </div>
    `;

    document.getElementById("resume-modal").hidden = false;
  }

  function closeResumeModal() {
    document.getElementById("resume-modal").hidden = true;
  }

  /* ------------------------------------------------------------------------
     Portfolio Studio Drawer (Add N Projects & Achievements Live)
     ------------------------------------------------------------------------ */
  function openStudioDrawer(initialTab = "project") {
    document.getElementById("studio-drawer").hidden = false;
    switchStudioTab(initialTab);
  }

  function closeStudioDrawer() {
    document.getElementById("studio-drawer").hidden = true;
  }

  function switchStudioTab(tabName) {
    document.querySelectorAll(".drawer-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.studioTab === tabName);
    });
    document.getElementById("studio-project-form").hidden = tabName !== "project";
    document.getElementById("studio-achievement-form").hidden = tabName !== "achievement";
    document.getElementById("studio-export-pane").hidden = tabName !== "export";
  }

  function handleStudioProjectSubmit(e) {
    e.preventDefault();
    const title = document.getElementById("sp-title").value.trim();
    const category = document.getElementById("sp-category").value.trim() || "Web App";
    const year = document.getElementById("sp-year").value.trim() || "2026";
    const summary = document.getElementById("sp-summary").value.trim();
    const techRaw = document.getElementById("sp-tech").value.trim();
    const highlightsRaw = document.getElementById("sp-highlights").value.trim();
    const metrics = document.getElementById("sp-metric").value.trim();
    const repoUrl = document.getElementById("sp-repo").value.trim();
    const featured = document.getElementById("sp-featured").checked;

    if (!title || !summary) return;

    const newProject = {
      id: `custom-proj-${Date.now()}`,
      title,
      category,
      year,
      featured,
      summary,
      description: summary,
      tech: techRaw
        ? techRaw
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : ["JavaScript"],
      highlights: highlightsRaw
        ? highlightsRaw
            .split("\n")
            .map((h) => h.trim())
            .filter(Boolean)
        : [summary],
      metrics,
      liveUrl: "",
      repoUrl,
      accent: "#2563EB"
    };

    const custom = loadCustomAdditions();
    custom.projects.unshift(newProject);
    saveCustomAdditions(custom);
    syncDataFromSources();

    state.projectCategory = "All";
    state.projectSearch = "";
    document.getElementById("project-search").value = "";
    renderProfileAndStats();
    renderProjects();

    e.target.reset();
    document.getElementById("sp-category").value = "Web App";
    document.getElementById("sp-year").value = "2026";
    closeStudioDrawer();
    showToast(`Added project "${title}" (${state.projects.length} total)`);
    document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
  }

  function handleStudioAchievementSubmit(e) {
    e.preventDefault();
    const title = document.getElementById("sa-title").value.trim();
    const category = document.getElementById("sa-category").value.trim() || "Awards";
    const year = document.getElementById("sa-year").value.trim() || "2026";
    const issuer = document.getElementById("sa-issuer").value.trim();
    const badge = document.getElementById("sa-badge").value.trim();
    const description = document.getElementById("sa-desc").value.trim();

    if (!title || !issuer || !description) return;

    const newAchievement = {
      id: `custom-ach-${Date.now()}`,
      title,
      category,
      year,
      issuer,
      badge: badge || "Achieved",
      description
    };

    const custom = loadCustomAdditions();
    custom.achievements.unshift(newAchievement);
    saveCustomAdditions(custom);
    syncDataFromSources();

    state.achievementCategory = "All";
    renderProfileAndStats();
    renderAchievements();

    e.target.reset();
    document.getElementById("sa-category").value = "Hackathons";
    document.getElementById("sa-year").value = "2026";
    closeStudioDrawer();
    showToast(`Added achievement "${title}" (${state.achievements.length} total)`);
    document.getElementById("achievements").scrollIntoView({ behavior: "smooth" });
  }

  function downloadUpdatedDataJs() {
    const merged = {
      ...baseData,
      projects: state.projects,
      achievements: state.achievements
    };
    const fileContent = `window.PORTFOLIO_DATA = ${JSON.stringify(merged, null, 2)};\n`;
    const blob = new Blob([fileContent], { type: "application/javascript" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "data.js";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("Downloaded updated data.js!");
  }

  function resetCustomData() {
    localStorage.removeItem(STORAGE_KEY);
    syncDataFromSources();
    renderProfileAndStats();
    renderProjects();
    renderAchievements();
    showToast("Cleared browser-saved additions.");
  }

  /* ------------------------------------------------------------------------
     Event Wiring & Scroll Spy
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Mobile Menu
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileNav = document.getElementById("mobile-nav");
    mobileMenuBtn.addEventListener("click", () => {
      const nextHidden = !mobileNav.hidden;
      mobileNav.hidden = nextHidden;
      mobileMenuBtn.setAttribute("aria-expanded", String(!nextHidden));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.hidden = true;
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Project Filters, Search & Sort
    document.getElementById("project-filters").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-project-category]");
      if (!btn) return;
      state.projectCategory = btn.dataset.projectCategory;
      state.projectsLimit = PROJECTS_PAGE_SIZE;
      renderProjects();
    });

    document.getElementById("project-search").addEventListener("input", (e) => {
      state.projectSearch = e.target.value;
      state.projectsLimit = PROJECTS_PAGE_SIZE;
      renderProjects();
    });

    document.getElementById("project-sort").addEventListener("change", (e) => {
      state.projectSort = e.target.value;
      renderProjects();
    });

    document.getElementById("reset-project-filters").addEventListener("click", () => {
      state.projectCategory = "All";
      state.projectSearch = "";
      document.getElementById("project-search").value = "";
      renderProjects();
    });

    document.getElementById("projects-load-more").addEventListener("click", () => {
      state.projectsLimit += PROJECTS_PAGE_SIZE;
      renderProjects();
    });

    document.getElementById("projects-show-all").addEventListener("click", () => {
      state.projectsLimit = state.projects.length;
      renderProjects();
    });

    // Open Project Detail Modal
    document.getElementById("projects-grid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-project]");
      if (!btn) return;
      openProjectModal(btn.dataset.openProject);
    });

    document.getElementById("close-project-modal").addEventListener("click", closeProjectModal);
    document.getElementById("project-modal").addEventListener("click", (e) => {
      if (e.target.id === "project-modal") closeProjectModal();
    });

    // Achievement Filters & Pagination
    document.getElementById("achievement-filters").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-achievement-category]");
      if (!btn) return;
      state.achievementCategory = btn.dataset.achievementCategory;
      state.achievementsLimit = ACHIEVEMENTS_PAGE_SIZE;
      renderAchievements();
    });

    document.getElementById("achievements-load-more").addEventListener("click", () => {
      state.achievementsLimit += ACHIEVEMENTS_PAGE_SIZE;
      renderAchievements();
    });

    document.getElementById("achievements-show-all").addEventListener("click", () => {
      state.achievementsLimit = state.achievements.length;
      renderAchievements();
    });

    // Studio Drawer
    document.getElementById("open-studio-btn").addEventListener("click", () => openStudioDrawer("project"));
    document.getElementById("mobile-studio-btn").addEventListener("click", () => {
      mobileNav.hidden = true;
      openStudioDrawer("project");
    });
    document
      .getElementById("add-project-inline-btn")
      .addEventListener("click", () => openStudioDrawer("project"));
    document
      .getElementById("add-achievement-inline-btn")
      .addEventListener("click", () => openStudioDrawer("achievement"));

    document.getElementById("close-studio-btn").addEventListener("click", closeStudioDrawer);
    document.getElementById("studio-drawer").addEventListener("click", (e) => {
      if (e.target.id === "studio-drawer") closeStudioDrawer();
    });

    document.querySelectorAll(".drawer-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchStudioTab(tab.dataset.studioTab));
    });

    document
      .getElementById("studio-project-form")
      .addEventListener("submit", handleStudioProjectSubmit);
    document
      .getElementById("studio-achievement-form")
      .addEventListener("submit", handleStudioAchievementSubmit);
    document
      .getElementById("download-datajs-btn")
      .addEventListener("click", downloadUpdatedDataJs);
    document
      .getElementById("reset-local-data-btn")
      .addEventListener("click", resetCustomData);

    // Resume Modal
    document.getElementById("open-resume-btn").addEventListener("click", openResumeModal);
    document.getElementById("mobile-resume-btn").addEventListener("click", () => {
      mobileNav.hidden = true;
      openResumeModal();
    });
    document.getElementById("close-resume-modal").addEventListener("click", closeResumeModal);
    document.getElementById("print-resume-btn").addEventListener("click", () => window.print());
    document.getElementById("resume-modal").addEventListener("click", (e) => {
      if (e.target.id === "resume-modal") closeResumeModal();
    });

    // Copy Email
    document.getElementById("copy-email-btn").addEventListener("click", async () => {
      const email = baseData.profile.contact.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });

    // Contact Form
    document.getElementById("contact-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("sender-name").value.trim();
      const email = document.getElementById("sender-email").value.trim();
      const message = document.getElementById("sender-message").value.trim();
      const status = document.getElementById("contact-form-status");

      if (!name || !email || !email.includes("@") || !message) {
        status.className = "form-hint error";
        status.textContent = "Please enter your name, a valid email, and a message.";
        return;
      }

      status.className = "form-hint";
      status.textContent = `Thanks ${name}! Your message is ready — opening email client or saved locally.`;
      showToast("Message prepared for Viyas!");

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
      const mailto = `mailto:${baseData.profile.contact.email}?subject=${subject}&body=${body}`;
      window.location.href = mailto;
      e.target.reset();
    });

    // Escape key closes overlays
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeProjectModal();
        closeResumeModal();
        closeStudioDrawer();
      }
    });

    // Scroll Spy for Navigation Links
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".desktop-nav a");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function init() {
    syncDataFromSources();
    renderProfileAndStats();
    renderAbout();
    renderProjects();
    renderAchievements();
    renderSkills();
    renderJourney();
    bindEvents();
  }

  init();
})();
