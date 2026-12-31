(function () {
  "use strict";

  const header = document.getElementById("site-header");
  const themeRadios = document.querySelectorAll('input[name="theme-mode"]');
  const regimeRadios = document.querySelectorAll('input[name="causal-regime"]');
  const filterRadios = document.querySelectorAll('input[name="work-filter"]');
  const causalStage = document.getElementById("causal-stage");
  const stageCaption = document.getElementById("stage-caption");

  // 1. Header scroll separation
  function syncHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 12) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }
  window.addEventListener("scroll", syncHeaderScroll, { passive: true });
  syncHeaderScroll();

  // 2. Theme switching (Light / Dark)
  function applyTheme(mode, persist) {
    document.documentElement.setAttribute("data-theme", mode);
    themeRadios.forEach(function (radio) {
      radio.checked = radio.value === mode;
    });
    if (persist) {
      try {
        localStorage.setItem("mjxu-theme", mode);
      } catch (e) {
        // Ignore storage restrictions
      }
    }
  }

  const initialTheme =
    document.documentElement.getAttribute("data-theme") || "light";
  themeRadios.forEach(function (radio) {
    radio.checked = radio.value === initialTheme;
    radio.addEventListener("change", function (event) {
      if (event.target.checked) {
        applyTheme(event.target.value, true);
      }
    });
  });

  // 3. Interactive Causal Intervention Diagram (Observational vs Interventional do(A_t))
  const regimeDescriptions = {
    interventional:
      "Under surgical intervention do(A_t), incoming confounding paths from latent structure U into A_t are severed, isolating causal effects along Goal-Action-Observation trajectories.",
    observational:
      "In purely observational regimes P(O_t | A_t), unobserved confounders U jointly influence action selection A_t and outcomes O_t, biasing naive policy estimation."
  };

  regimeRadios.forEach(function (radio) {
    radio.addEventListener("change", function (event) {
      if (!event.target.checked || !causalStage) return;
      const regime = event.target.value;
      causalStage.setAttribute("data-regime", regime);
      if (stageCaption && regimeDescriptions[regime]) {
        stageCaption.textContent = regimeDescriptions[regime];
      }
    });
  });

  // 4. Hydrate from window.SITE_DATA so future edits in site-data.js automatically update the page
  const data = window.SITE_DATA;
  if (data) {
    hydrateProfile(data.profile);
    hydrateResearch(data.research);
    hydratePublications(data.publications, data.publicationsPlaceholder);
    hydrateEducation(data.education);
  }

  // 5. Work category filter
  filterRadios.forEach(function (radio) {
    radio.addEventListener("change", function (event) {
      if (!event.target.checked) return;
      const selected = event.target.value;
      const items = document.querySelectorAll("#research-list .entry-item");
      items.forEach(function (item) {
        const cat = item.getAttribute("data-category");
        item.hidden = selected !== "all" && cat !== selected;
      });
    });
  });

  function hydrateProfile(profile) {
    if (!profile) return;
    const nameEls = document.querySelectorAll("[data-bind='name']");
    nameEls.forEach(function (el) {
      el.textContent = profile.name;
    });

    const degreeEl = document.getElementById("folio-affiliation");
    if (degreeEl && profile.degreeLine) {
      degreeEl.textContent = profile.degreeLine;
    }

    const bioContainer = document.getElementById("folio-bio");
    if (bioContainer && Array.isArray(profile.bio) && profile.bio.length > 0) {
      bioContainer.textContent = "";
      profile.bio.forEach(function (paragraph) {
        const p = document.createElement("p");
        p.textContent = paragraph;
        bioContainer.appendChild(p);
      });
    }

    const interestsList = document.getElementById("folio-interests");
    if (
      interestsList &&
      Array.isArray(profile.interests) &&
      profile.interests.length > 0
    ) {
      interestsList.textContent = "";
      profile.interests.forEach(function (topic) {
        const li = document.createElement("li");
        li.textContent = topic;
        interestsList.appendChild(li);
      });
    }

    const ctaEl = document.getElementById("primary-email-cta");
    if (ctaEl && profile.email) {
      ctaEl.href = "mailto:" + profile.email;
    }

    const emailLink = document.getElementById("contact-email-link");
    if (emailLink && profile.email) {
      emailLink.href = "mailto:" + profile.email;
      emailLink.textContent = profile.email;
    }

    const linksWrap = document.getElementById("profile-optional-links");
    if (linksWrap) {
      linksWrap.textContent = "";
      const optional = [
        { label: "GitHub " + (profile.githubHandle || ""), url: profile.githubUrl },
        { label: "Google Scholar", url: profile.scholarUrl },
        { label: "ORCID", url: profile.orcidUrl },
        { label: "Curriculum Vitae", url: profile.cvUrl }
      ];
      optional.forEach(function (entry) {
        if (!entry.url) return;
        const a = document.createElement("a");
        a.href = entry.url;
        a.textContent = entry.label.trim();
        if (entry.url.indexOf("http") === 0) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        linksWrap.appendChild(a);
      });
    }
  }

  function hydrateResearch(items) {
    const container = document.getElementById("research-list");
    if (!container || !Array.isArray(items) || items.length === 0) return;

    container.textContent = "";
    items.forEach(function (item) {
      const article = document.createElement("article");
      article.className = "entry-item";
      article.setAttribute("data-category", item.category || "all");

      const meta = document.createElement("div");
      meta.className = "entry-meta";

      const period = document.createElement("span");
      period.className = "entry-period";
      period.textContent = item.period || "";
      meta.appendChild(period);

      if (item.status) {
        const status = document.createElement("span");
        status.className = "entry-status";
        status.textContent = item.status;
        meta.appendChild(status);
      }

      const body = document.createElement("div");
      body.className = "entry-body";

      const h3 = document.createElement("h3");
      h3.className = "entry-title";
      h3.textContent = item.title;
      body.appendChild(h3);

      const summary = document.createElement("p");
      summary.className = "entry-summary";
      summary.textContent = item.summary;
      body.appendChild(summary);

      if (item.methods) {
        const methods = document.createElement("p");
        methods.className = "entry-methods";
        methods.textContent = item.methods;
        body.appendChild(methods);
      }

      const hasLinks = Array.isArray(item.links) && item.links.length > 0;
      if (hasLinks || item.note) {
        const linksRow = document.createElement("div");
        linksRow.className = "entry-links";

        if (hasLinks) {
          item.links.forEach(function (lnk) {
            if (!lnk.url) return;
            const a = document.createElement("a");
            a.href = lnk.url;
            a.textContent = lnk.label;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            linksRow.appendChild(a);
          });
        }

        if (item.note) {
          const note = document.createElement("span");
          note.className = "entry-note";
          note.textContent = item.note;
          linksRow.appendChild(note);
        }

        body.appendChild(linksRow);
      }

      article.appendChild(meta);
      article.appendChild(body);
      container.appendChild(article);
    });
  }

  function hydratePublications(pubs, placeholderText) {
    const container = document.getElementById("publications-container");
    if (!container) return;

    if (!Array.isArray(pubs) || pubs.length === 0) {
      if (placeholderText) {
        container.textContent = "";
        const p = document.createElement("p");
        p.className = "publication-placeholder";
        p.textContent = placeholderText;
        container.appendChild(p);
      }
      return;
    }

    container.textContent = "";
    const list = document.createElement("div");
    list.className = "entry-list";

    const myName =
      (window.SITE_DATA &&
        window.SITE_DATA.profile &&
        window.SITE_DATA.profile.name) ||
      "Mingjie Xu";

    pubs.forEach(function (pub) {
      const article = document.createElement("article");
      article.className = "entry-item";

      const meta = document.createElement("div");
      meta.className = "entry-meta";
      const year = document.createElement("span");
      year.className = "entry-period";
      year.textContent = pub.year || "";
      meta.appendChild(year);
      if (pub.venue) {
        const venue = document.createElement("span");
        venue.className = "entry-status";
        venue.textContent = pub.venue;
        meta.appendChild(venue);
      }

      const body = document.createElement("div");
      body.className = "entry-body";

      const h3 = document.createElement("h3");
      h3.className = "entry-title";
      h3.textContent = pub.title;
      body.appendChild(h3);

      if (Array.isArray(pub.authors)) {
        const authorsP = document.createElement("p");
        authorsP.className = "entry-methods pub-authors";
        pub.authors.forEach(function (author, idx) {
          if (idx > 0) {
            authorsP.appendChild(document.createTextNode(", "));
          }
          if (author.indexOf(myName) !== -1) {
            const strong = document.createElement("strong");
            strong.textContent = author;
            authorsP.appendChild(strong);
          } else {
            authorsP.appendChild(document.createTextNode(author));
          }
        });
        body.appendChild(authorsP);
      }

      const linksRow = document.createElement("div");
      linksRow.className = "entry-links";
      if (pub.pdfUrl) {
        const pdf = document.createElement("a");
        pdf.href = pub.pdfUrl;
        pdf.textContent = "PDF";
        pdf.target = "_blank";
        pdf.rel = "noopener noreferrer";
        linksRow.appendChild(pdf);
      }
      if (pub.codeUrl) {
        const code = document.createElement("a");
        code.href = pub.codeUrl;
        code.textContent = "Code";
        code.target = "_blank";
        code.rel = "noopener noreferrer";
        linksRow.appendChild(code);
      }

      let bibPre = null;
      if (pub.bibtex) {
        const bibToggle = document.createElement("a");
        bibToggle.href = "#";
        bibToggle.textContent = "BibTeX";
        bibPre = document.createElement("pre");
        bibPre.className = "bibtex-block";
        bibPre.hidden = true;
        bibPre.textContent = pub.bibtex;
        bibToggle.addEventListener("click", function (ev) {
          ev.preventDefault();
          bibPre.hidden = !bibPre.hidden;
        });
        linksRow.appendChild(bibToggle);
      }

      if (linksRow.childNodes.length > 0) {
        body.appendChild(linksRow);
      }
      if (bibPre) {
        body.appendChild(bibPre);
      }

      article.appendChild(meta);
      article.appendChild(body);
      list.appendChild(article);
    });

    container.appendChild(list);
  }

  function hydrateEducation(eduList) {
    const container = document.getElementById("education-list");
    if (!container || !Array.isArray(eduList) || eduList.length === 0) return;

    container.textContent = "";
    eduList.forEach(function (edu) {
      const article = document.createElement("article");
      article.className = "entry-item entry-item--compact";

      const title = document.createElement("h3");
      title.className = "entry-title";
      title.textContent = edu.institution + " · " + edu.degree;
      article.appendChild(title);

      if (edu.details) {
        const details = document.createElement("p");
        details.className = "entry-methods";
        details.textContent = edu.details;
        article.appendChild(details);
      }

      container.appendChild(article);
    });
  }
})();
