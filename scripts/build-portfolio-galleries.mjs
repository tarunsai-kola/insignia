import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const MANIFEST_PATH = path.join(ROOT, "src", "data", "portfolioGalleries.json");
const PORTFOLIO_JSON_PATH = path.join(ROOT, "src", "data", "pages", "portfolio.json");

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildShowcaseHtml(projects) {
  const totalPhotos = projects.reduce((sum, p) => sum + p.images.length, 0);

  const filterChips = [
    `<button type="button" class="pg-chip active" data-pg-filter="all" aria-pressed="true">All Projects</button>`,
    ...projects.map(
      (p) =>
        `<button type="button" class="pg-chip" data-pg-filter="${escapeHtml(p.slug)}" aria-pressed="false">${escapeHtml(p.shortLabel)}</button>`
    ),
  ].join("\n            ");

  const projectCards = projects
    .map((p, pIdx) => {
      const numLabel = String(pIdx + 1).padStart(2, "0");
      const preview = p.images.slice(0, 6);
      const remaining = Math.max(0, p.images.length - preview.length);
      const isFirst = pIdx === 0;

      const tilesHtml = preview
        .map((img, i) => {
          const isMain = i === 0;
          const isMore = i === preview.length - 1 && remaining > 0;
          const tileClass = [
            "pg-tile",
            isMain ? "pg-tile-main" : "",
            isMore ? "pg-tile-more" : "",
          ]
            .filter(Boolean)
            .join(" ");

          const loadingAttr = isFirst && i <= 2 ? "eager" : "lazy";
          const fetchPriorityAttr = isFirst && isMain ? ' fetchpriority="high"' : "";
          const decodingAttr = isFirst && isMain ? "sync" : "async";
          const alt = `${p.title} — ${p.location} interior photo ${i + 1}`;

          const imgTag = isMain
            ? `<img src="${escapeHtml(img.thumb)}" srcset="${escapeHtml(img.thumb)} ${img.tw}w, ${escapeHtml(img.full)} ${img.w}w" sizes="(max-width: 680px) 100vw, (max-width: 1280px) 64vw, 820px" alt="${escapeHtml(alt)}" width="${img.w}" height="${img.h}" loading="${loadingAttr}" decoding="${decodingAttr}"${fetchPriorityAttr}>`
            : `<img src="${escapeHtml(img.thumb)}" alt="${escapeHtml(alt)}" width="${img.tw}" height="${img.th}" loading="${loadingAttr}" decoding="async">`;

          const overlay = isMore
            ? `<div class="pg-more-overlay">
                <span class="pg-more-count">+${remaining}</span>
                <span class="pg-more-label">View All Photos</span>
              </div>`
            : "";

          return `            <button type="button" class="${tileClass}" data-pg-open="${escapeHtml(p.slug)}" data-pg-idx="${i}" aria-label="View photo ${i + 1} from ${escapeHtml(p.title)}">
              ${imgTag}
              ${overlay}
            </button>`;
        })
        .join("\n");

      return `        <article class="pg-project${p.portraitHeavy ? " pg-portrait-heavy" : ""}${isFirst ? " pg-first" : ""}" id="project-${escapeHtml(p.slug)}" data-pg-project="${escapeHtml(p.slug)}">
          <header class="pg-project-header">
            <div class="pg-project-meta">
              <p class="pg-project-eyebrow">${escapeHtml(p.location)}</p>
              <h3 class="pg-project-title">${escapeHtml(p.title)}</h3>
              <p class="pg-project-desc">${escapeHtml(p.description)}</p>
            </div>
            <div class="pg-header-actions">
              <button type="button" class="pg-open-all-btn" data-pg-open="${escapeHtml(p.slug)}" data-pg-idx="0" aria-label="Open gallery for ${escapeHtml(p.title)}">
                <i class="far fa-images" aria-hidden="true"></i>
                <span>View Gallery</span>
                <i class="fas fa-arrow-right pg-btn-arrow" aria-hidden="true"></i>
              </button>
              <button type="button" class="pg-quote-btn" data-pg-quote="${escapeHtml(p.title)}" aria-label="Get a free quotation for ${escapeHtml(p.title)}">
                <span>Free Quotation</span>
              </button>
            </div>
          </header>
          <div class="pg-l-grid">
${tilesHtml}
          </div>
        </article>`;
    })
    .join("\n\n");

  const lightboxHtml = `    <!-- PORTFOLIO FULLSCREEN LIGHTBOX -->
    <div class="pg-lightbox" id="pgLightbox" role="dialog" aria-modal="true" aria-hidden="true" aria-label="Project photo gallery">
      <div class="pg-lb-top">
        <div class="pg-lb-title-wrap">
          <p class="pg-lb-eyebrow" id="pgLbLocation"></p>
          <h4 class="pg-lb-title" id="pgLbTitle"></h4>
        </div>
        <div class="pg-lb-actions">
          <span class="pg-lb-counter" id="pgLbCounter">1 / 1</span>
          <button type="button" class="pg-lb-quote-btn" id="pgLbQuoteBtn" aria-label="Get a free quotation for this project">
            <i class="fas fa-comment-dollar" aria-hidden="true"></i>
            <span>Free Quotation</span>
          </button>
          <button type="button" class="pg-lb-icon-btn" id="pgLbZoomBtn" aria-label="Toggle zoom" title="Zoom">
            <i class="fas fa-magnifying-glass-plus" aria-hidden="true"></i>
          </button>
          <button type="button" class="pg-lb-icon-btn" id="pgLbGridBtn" aria-label="Show all photos grid" title="All photos grid">
            <i class="fas fa-grip" aria-hidden="true"></i>
          </button>
          <button type="button" class="pg-lb-icon-btn pg-lb-close-btn" id="pgLbCloseBtn" aria-label="Close gallery" title="Close (Esc)">
            <i class="fas fa-xmark" aria-hidden="true"></i>
          </button>
        </div>
      </div>

      <div class="pg-lb-body">
        <div class="pg-lb-stage" id="pgLbStage">
          <button type="button" class="pg-lb-nav pg-lb-prev" id="pgLbPrevBtn" aria-label="Previous photo">
            <i class="fas fa-chevron-left" aria-hidden="true"></i>
          </button>

          <div class="pg-lb-viewport" id="pgLbViewport">
            <div class="pg-lb-media" id="pgLbMedia">
              <img class="pg-lb-img-preview" id="pgLbImgPreview" src="" alt="" aria-hidden="true">
              <img class="pg-lb-img-full" id="pgLbImgFull" src="" alt="">
              <div class="pg-lb-spinner" id="pgLbSpinner" aria-hidden="true"></div>
              <div class="pg-lb-error" id="pgLbError" hidden>
                <i class="fas fa-circle-exclamation" aria-hidden="true"></i>
                <p>Unable to load this photo.</p>
                <button type="button" id="pgLbRetryBtn">Retry</button>
              </div>
            </div>
          </div>

          <button type="button" class="pg-lb-nav pg-lb-next" id="pgLbNextBtn" aria-label="Next photo">
            <i class="fas fa-chevron-right" aria-hidden="true"></i>
          </button>
        </div>

        <div class="pg-lb-grid-view" id="pgLbGridView" hidden></div>
      </div>

      <div class="pg-lb-thumbs-wrap" id="pgLbThumbsWrap">
        <div class="pg-lb-thumbs" id="pgLbThumbs"></div>
      </div>
    </div>`;

  return `    <!-- BENGALURU COMPLETED PROJECTS SHOWCASE -->
    <section class="pg-showcase" id="bengaluru-projects" aria-label="Completed Projects in Bengaluru">
      <div class="pg-inner">
        <div class="pg-intro">
          <p class="pg-eyebrow">Completed Projects</p>
          <h2 class="pg-heading">Signature Spaces Across Bengaluru</h2>
          <p class="pg-stats">
            <span>Tap any photo to explore the full gallery</span>
          </p>
        </div>

        <div class="pg-filter-shell">
          <div class="pg-filter-bar" id="pgFilterBar" role="toolbar" aria-label="Filter projects">
            ${filterChips}
          </div>
        </div>

        <div class="pg-list" id="pgProjectList">
${projectCards}
        </div>
      </div>
    </section>

${lightboxHtml}`;
}

function buildShowcaseCss() {
  return `
/* ============================================
   PORTFOLIO PROJECTS SHOWCASE (OPTIMIZED)
   ============================================ */
.portfolio-redesign .noise-overlay {
  z-index: 40 !important;
  opacity: 0.018 !important;
  mix-blend-mode: normal !important;
}

.pg-showcase {
  background: var(--bg-primary);
  padding: 72px 0 16px;
  position: relative;
}

.pg-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
}

.pg-intro {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 32px;
}

.pg-eyebrow {
  font-family: var(--font-body);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--accent-gold);
  margin: 0 0 12px;
}

.pg-heading {
  font-family: var(--font-heading);
  font-size: clamp(28px, 3.6vw, 44px);
  font-weight: 500;
  line-height: 1.18;
  color: var(--text-primary);
  margin: 0 0 14px;
  letter-spacing: -0.01em;
}

.pg-stats {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px 10px;
  font-family: var(--font-body);
  font-size: 13.5px;
  color: var(--text-secondary);
  margin: 0;
}

.pg-stats strong {
  color: var(--text-primary);
  font-weight: 600;
}

.pg-stats-sep {
  opacity: 0.45;
}

/* Filter chip bar */
.pg-filter-shell {
  margin: 0 auto 44px;
  position: relative;
}

.pg-filter-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.pg-chip {
  appearance: none;
  border: 1px solid var(--frost-border);
  background: rgba(255, 255, 255, 0.58);
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1;
  padding: 9px 14px;
  border-radius: 999px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
  flex-shrink: 0;
}

[data-theme="dark"] .pg-chip {
  background: rgba(255, 255, 255, 0.05);
}

@media (hover: hover) {
  .pg-chip:hover {
    border-color: var(--accent-gold);
    background: rgba(168, 136, 95, 0.12);
  }
}

.pg-chip.active {
  background: var(--text-primary);
  border-color: var(--text-primary);
  color: var(--bg-primary);
}

.pg-chip-count {
  font-size: 11px;
  opacity: 0.65;
  font-variant-numeric: tabular-nums;
}

.pg-chip.active .pg-chip-count {
  opacity: 0.82;
}

/* Project stack */
.pg-list {
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.pg-project {
  padding: 28px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.44);
  border: 1px solid rgba(13, 11, 8, 0.08);
  box-shadow: 0 12px 32px rgba(13, 11, 8, 0.05);
  content-visibility: auto;
  contain-intrinsic-size: auto 740px;
  scroll-margin-top: 96px;
}

.pg-project.pg-first {
  content-visibility: visible;
}

[data-theme="dark"] .pg-project {
  background: rgba(255, 255, 255, 0.03);
  border-color: rgba(255, 255, 255, 0.08);
  box-shadow: none;
}

.pg-project.is-hidden {
  display: none;
}

.pg-project-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 22px;
}

.pg-project-meta {
  min-width: 0;
}

.pg-project-eyebrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-family: var(--font-body);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent-gold);
  margin: 0 0 8px;
}

.pg-project-num {
  font-variant-numeric: tabular-nums;
  opacity: 0.9;
}

.pg-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.6;
}

.pg-project-title {
  font-family: var(--font-heading);
  font-size: clamp(24px, 2.4vw, 34px);
  font-weight: 500;
  line-height: 1.2;
  color: var(--text-primary);
  margin: 0 0 6px;
}

.pg-project-desc {
  font-family: var(--font-body);
  font-size: 14px;
  line-height: 1.55;
  color: var(--text-secondary);
  margin: 0;
  max-width: 620px;
}

.pg-header-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.pg-open-all-btn {
  appearance: none;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 11px 18px;
  border-radius: 999px;
  border: 1px solid rgba(168, 136, 95, 0.5);
  background: rgba(255, 255, 255, 0.72);
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.pg-quote-btn {
  appearance: none;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 11px 20px;
  border-radius: 999px;
  border: 1px solid var(--text-primary);
  background: var(--text-primary);
  color: var(--bg-primary);
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.01em;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

@media (hover: hover) {
  .pg-quote-btn:hover {
    background: var(--accent-gold);
    border-color: var(--accent-gold);
    color: #fffaf2;
  }
}

[data-theme="dark"] .pg-open-all-btn {
  background: rgba(255, 255, 255, 0.06);
}

.pg-btn-arrow {
  font-size: 11px;
  transition: transform 0.2s ease;
}

@media (hover: hover) {
  .pg-open-all-btn:hover {
    background: var(--text-primary);
    border-color: var(--text-primary);
    color: var(--bg-primary);
  }
  .pg-open-all-btn:hover .pg-btn-arrow {
    transform: translateX(3px);
  }
}

/* Desktop L-Shape Grid (mathematically ~3:2 ratios to prevent cropping) */
.pg-l-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-rows: repeat(3, clamp(150px, 19.2vw, 250px));
  gap: 12px;
}

.pg-portrait-heavy .pg-l-grid {
  grid-template-rows: repeat(3, clamp(175px, 21vw, 275px));
}

.pg-tile {
  appearance: none;
  border: 0;
  padding: 0;
  margin: 0;
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 12px;
  background: #e8ded1;
  cursor: pointer;
  text-align: left;
  -webkit-tap-highlight-color: transparent;
}

[data-theme="dark"] .pg-tile {
  background: #1d1f26;
}

.pg-tile:focus-visible {
  outline: 2px solid var(--accent-gold);
  outline-offset: 2px;
}

.pg-tile-main {
  grid-column: 1 / 3;
  grid-row: 1 / 3;
}

.pg-tile img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: center;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.pg-portrait-heavy .pg-tile:not(.pg-tile-main) img {
  object-position: center 42%;
}

@media (hover: hover) {
  .pg-tile:hover img {
    transform: scale(1.04);
  }
  .pg-tile::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 12px;
    box-shadow: inset 0 0 0 1px rgba(13, 11, 8, 0.08);
    pointer-events: none;
    transition: box-shadow 0.25s ease;
  }
  .pg-tile:hover::after {
    box-shadow: inset 0 0 0 2px rgba(200, 169, 126, 0.72);
  }
}

.pg-more-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 12px;
  color: #fffaf2;
  background: linear-gradient(
    180deg,
    rgba(13, 11, 8, 0.56) 0%,
    rgba(13, 11, 8, 0.74) 100%
  );
  transition: background 0.25s ease;
}

@media (hover: hover) {
  .pg-tile-more:hover .pg-more-overlay {
    background: linear-gradient(
      180deg,
      rgba(13, 11, 8, 0.66) 0%,
      rgba(13, 11, 8, 0.84) 100%
    );
  }
}

.pg-more-count {
  font-family: var(--font-heading);
  font-size: clamp(26px, 3vw, 40px);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.02em;
}

.pg-more-label {
  font-family: var(--font-body);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  margin-top: 6px;
  color: #e9d9be;
}

/* ============================================
   TABLET & MOBILE RESPONSIVE LAYOUT
   ============================================ */
@media (max-width: 900px) {
  .pg-project {
    padding: 22px;
    border-radius: 16px;
  }
  .pg-project-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
    margin-bottom: 18px;
  }
}

@media (max-width: 680px) {
  .pg-showcase {
    padding: 44px 0 12px;
  }
  .pg-inner {
    padding: 0 14px;
  }
  .pg-intro {
    margin-bottom: 22px;
  }
  .pg-stats {
    font-size: 12.5px;
    gap: 6px 8px;
  }
  .pg-filter-shell {
    margin: 0 -14px 28px;
  }
  .pg-filter-bar {
    flex-wrap: nowrap;
    justify-content: flex-start;
    overflow-x: auto;
    overflow-y: hidden;
    -webkit-overflow-scrolling: touch;
    scroll-snap-type: x proximity;
    padding: 2px 14px 8px;
    scrollbar-width: none;
  }
  .pg-filter-bar::-webkit-scrollbar {
    display: none;
  }
  .pg-chip {
    scroll-snap-align: start;
    font-size: 12px;
    padding: 8px 13px;
  }

  .pg-list {
    gap: 28px;
  }
  .pg-project {
    padding: 16px 14px 14px;
    border-radius: 16px;
    contain-intrinsic-size: auto 580px;
  }
  .pg-project-header {
    gap: 12px;
    margin-bottom: 14px;
  }
  .pg-project-eyebrow {
    font-size: 10.5px;
    letter-spacing: 0.14em;
    margin-bottom: 6px;
  }
  .pg-project-title {
    font-size: 22px;
    margin-bottom: 4px;
  }
  .pg-project-desc {
    font-size: 13px;
    line-height: 1.5;
  }
  .pg-open-all-btn,
  .pg-quote-btn {
    padding: 9px 14px;
    font-size: 12.5px;
  }
  .pg-header-actions {
    gap: 8px;
  }

  /* Crisp 6-column Mobile Bento: 1 big 4:3 hero + 2 side-by-side 4:3 + 3 crisp squares */
  .pg-l-grid {
    grid-template-columns: repeat(6, minmax(0, 1fr));
    grid-template-rows: auto auto auto;
    gap: 7px;
  }
  .pg-portrait-heavy .pg-l-grid {
    grid-template-rows: auto auto auto;
  }
  .pg-tile {
    border-radius: 10px;
    height: auto;
  }
  .pg-tile-main {
    grid-column: 1 / -1;
    grid-row: auto;
    aspect-ratio: 4 / 3;
  }
  .pg-tile:nth-child(2),
  .pg-tile:nth-child(3) {
    grid-column: span 3;
    aspect-ratio: 4 / 3;
  }
  .pg-tile:nth-child(4),
  .pg-tile:nth-child(5),
  .pg-tile:nth-child(6) {
    grid-column: span 2;
    aspect-ratio: 1 / 1;
  }
  .pg-portrait-heavy .pg-tile:nth-child(2),
  .pg-portrait-heavy .pg-tile:nth-child(3) {
    aspect-ratio: 4 / 5;
  }
  .pg-portrait-heavy .pg-tile:nth-child(4),
  .pg-portrait-heavy .pg-tile:nth-child(5),
  .pg-portrait-heavy .pg-tile:nth-child(6) {
    aspect-ratio: 3 / 4;
  }
  .pg-more-count {
    font-size: 22px;
  }
  .pg-more-label {
    font-size: 9.5px;
    letter-spacing: 0.1em;
    margin-top: 4px;
  }
}

/* ============================================
   FULLSCREEN LIGHTBOX (CLIENT-READY)
   ============================================ */
html.pg-lb-locked,
body.pg-lb-locked {
  overflow: hidden !important;
  overscroll-behavior: none;
}

body.pg-lb-locked .mobile-sticky-cta,
body.pg-lb-locked .whatsapp-float {
  display: none !important;
}

.pg-lightbox {
  position: fixed;
  inset: 0;
  z-index: 10050;
  background: rgba(11, 10, 9, 0.97);
  color: #f6f1e9;
  display: flex;
  flex-direction: column;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.22s ease, visibility 0.22s ease;
  padding-top: env(safe-area-inset-top, 0px);
  padding-bottom: env(safe-area-inset-bottom, 0px);
}

.pg-lightbox.open {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}

.pg-lb-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(11, 10, 9, 0.92);
  flex-shrink: 0;
}

.pg-lb-title-wrap {
  min-width: 0;
}

.pg-lb-eyebrow {
  font-family: var(--font-body);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #d8c5a0;
  margin: 0 0 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.pg-lb-title {
  font-family: var(--font-heading);
  font-size: 19px;
  font-weight: 500;
  color: #fffaf2;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.pg-lb-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.pg-lb-counter {
  font-family: var(--font-body);
  font-size: 12.5px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: rgba(255, 250, 242, 0.85);
  padding: 6px 11px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  margin-right: 2px;
}

.pg-lb-quote-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 40px;
  padding: 0 15px;
  border-radius: 999px;
  border: 1px solid #c8a97e;
  background: #c8a97e;
  color: #0d0b08;
  font-family: var(--font-body);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.2s ease, border-color 0.2s ease;
  -webkit-tap-highlight-color: transparent;
}

@media (hover: hover) {
  .pg-lb-quote-btn:hover {
    background: #d8c5a0;
    border-color: #d8c5a0;
  }
}

.pg-lb-icon-btn {
  appearance: none;
  width: 40px;
  height: 40px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.08);
  color: #fffaf2;
  font-size: 15px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease, border-color 0.2s ease;
  -webkit-tap-highlight-color: transparent;
}

@media (hover: hover) {
  .pg-lb-icon-btn:hover {
    background: rgba(216, 197, 160, 0.24);
    border-color: rgba(216, 197, 160, 0.65);
  }
}

.pg-lb-icon-btn.is-active {
  background: #c8a97e;
  border-color: #c8a97e;
  color: #0d0b08;
}

.pg-lb-close-btn {
  font-size: 18px;
}

.pg-lb-body {
  flex: 1 1 auto;
  min-height: 0;
  position: relative;
  display: flex;
  flex-direction: column;
}

.pg-lb-stage {
  flex: 1 1 auto;
  min-height: 0;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px 68px;
  user-select: none;
  touch-action: pan-y pinch-zoom;
}

.pg-lb-stage[hidden],
.pg-lb-grid-view[hidden],
.pg-lb-thumbs-wrap[hidden],
.pg-lb-error[hidden] {
  display: none !important;
}

.pg-lb-viewport {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  position: relative;
}

.pg-lb-viewport.is-zoomed {
  overflow: auto;
  -webkit-overflow-scrolling: touch;
  align-items: flex-start;
  justify-content: flex-start;
}

.pg-lb-media {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  max-width: 100%;
  max-height: 100%;
  width: 100%;
  height: 100%;
  transition: transform 0.2s ease-out;
}

.pg-lb-viewport.is-zoomed .pg-lb-media {
  width: 180%;
  height: auto;
  min-height: 100%;
  max-width: none;
  max-height: none;
  cursor: zoom-out;
}

.pg-lb-img-preview,
.pg-lb-img-full {
  position: absolute;
  inset: 0;
  margin: auto;
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 6px;
}

.pg-lb-viewport.is-zoomed .pg-lb-img-preview,
.pg-lb-viewport.is-zoomed .pg-lb-img-full {
  position: static;
  width: 100%;
  max-width: none;
  max-height: none;
}

.pg-lb-img-preview {
  filter: blur(4px);
  transform: scale(1.01);
  opacity: 0.92;
  transition: opacity 0.22s ease;
}

.pg-lb-img-full {
  opacity: 0;
  transition: opacity 0.25s ease;
  cursor: zoom-in;
}

.pg-lb-media.is-loaded .pg-lb-img-full {
  opacity: 1;
}

.pg-lb-media.is-loaded .pg-lb-img-preview {
  opacity: 0;
}

.pg-lb-spinner {
  position: absolute;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 2.5px solid rgba(255, 250, 242, 0.2);
  border-top-color: #d8c5a0;
  animation: pgSpin 0.75s linear infinite;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s ease;
}

.pg-lb-media.is-loading .pg-lb-spinner {
  opacity: 1;
}

@keyframes pgSpin {
  to { transform: rotate(360deg); }
}

.pg-lb-error {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 24px;
  border-radius: 12px;
  background: rgba(20, 18, 16, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.pg-lb-error i {
  font-size: 28px;
  color: #d8c5a0;
  margin-bottom: 10px;
}

.pg-lb-error p {
  font-size: 14px;
  margin: 0 0 12px;
  color: rgba(255, 250, 242, 0.88);
}

.pg-lb-error button {
  appearance: none;
  border: 1px solid #d8c5a0;
  background: transparent;
  color: #d8c5a0;
  padding: 8px 18px;
  border-radius: 999px;
  font-size: 13px;
  cursor: pointer;
}

.pg-lb-nav {
  appearance: none;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(16, 14, 12, 0.68);
  color: #fffaf2;
  font-size: 17px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  z-index: 4;
  transition: background-color 0.2s ease, border-color 0.2s ease;
  -webkit-tap-highlight-color: transparent;
}

@media (hover: hover) {
  .pg-lb-nav:hover {
    background: rgba(200, 169, 126, 0.35);
    border-color: rgba(216, 197, 160, 0.75);
  }
}

.pg-lb-prev { left: 14px; }
.pg-lb-next { right: 14px; }

/* Grid View inside Lightbox */
.pg-lb-grid-view {
  flex: 1 1 auto;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 18px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  grid-auto-rows: max-content;
  gap: 10px;
}

.pg-lb-grid-item {
  appearance: none;
  border: 0;
  padding: 0;
  aspect-ratio: 4 / 3;
  border-radius: 8px;
  overflow: hidden;
  background: #1d1b18;
  cursor: pointer;
  position: relative;
}

.pg-lb-grid-item img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.pg-lb-grid-item.is-current {
  box-shadow: 0 0 0 2px #d8c5a0;
}

@media (hover: hover) {
  .pg-lb-grid-item:hover img {
    transform: scale(1.04);
  }
}

/* Thumbnail Strip */
.pg-lb-thumbs-wrap {
  flex-shrink: 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(11, 10, 9, 0.94);
  padding: 10px 14px;
}

.pg-lb-thumbs {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  justify-content: safe center;
  padding: 2px 0;
}

.pg-lb-thumbs::-webkit-scrollbar {
  display: none;
}

.pg-lb-thumb {
  appearance: none;
  border: 2px solid transparent;
  padding: 0;
  flex: 0 0 auto;
  width: 66px;
  height: 48px;
  border-radius: 6px;
  overflow: hidden;
  background: #1d1b18;
  cursor: pointer;
  opacity: 0.56;
  transition: opacity 0.2s ease, border-color 0.2s ease;
}

.pg-lb-thumb img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}

.pg-lb-thumb.active {
  border-color: #d8c5a0;
  opacity: 1;
}

@media (max-width: 680px) {
  .pg-lb-top {
    padding: 10px 12px;
  }
  .pg-lb-title {
    font-size: 16px;
  }
  .pg-lb-counter {
    font-size: 11.5px;
    padding: 5px 9px;
  }
  .pg-lb-icon-btn {
    width: 36px;
    height: 36px;
    font-size: 14px;
  }
  .pg-lb-quote-btn {
    height: 36px;
    width: 36px;
    padding: 0;
    justify-content: center;
  }
  .pg-lb-quote-btn span {
    display: none;
  }
  .pg-lb-stage {
    padding: 10px 8px;
  }
  .pg-lb-nav {
    width: 38px;
    height: 38px;
    font-size: 14px;
    background: rgba(16, 14, 12, 0.58);
  }
  .pg-lb-prev { left: 8px; }
  .pg-lb-next { right: 8px; }
  .pg-lb-grid-view {
    padding: 12px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
  .pg-lb-thumbs-wrap {
    padding: 8px 10px;
  }
  .pg-lb-thumb {
    width: 54px;
    height: 40px;
  }
}
`;
}

function buildShowcaseScript(projects) {
  // Compact payload: only slug, title, location, and [thumb, full] pairs
  const payload = projects.map((p) => ({
    s: p.slug,
    t: p.title,
    l: p.location,
    i: p.images.map((x) => [x.thumb, x.full]),
  }));

  return `
// Portfolio Galleries Controller (Optimized Filter + Lightbox + Swipe + Grid View)
(function() {
  var section = document.getElementById("bengaluru-projects");
  var lb = document.getElementById("pgLightbox");
  if (!section || !lb) return;
  if (section.dataset.pgBound === "1") return;
  section.dataset.pgBound = "1";

  var data = ${JSON.stringify(payload)};
  var bySlug = {};
  for (var k = 0; k < data.length; k++) bySlug[data[k].s] = data[k];

  var filterBar = document.getElementById("pgFilterBar");
  var chips = filterBar ? filterBar.querySelectorAll("[data-pg-filter]") : [];
  var cards = section.querySelectorAll("[data-pg-project]");

  var lbLocation = document.getElementById("pgLbLocation");
  var lbTitle = document.getElementById("pgLbTitle");
  var lbCounter = document.getElementById("pgLbCounter");
  var lbQuoteBtn = document.getElementById("pgLbQuoteBtn");
  var lbZoomBtn = document.getElementById("pgLbZoomBtn");
  var lbGridBtn = document.getElementById("pgLbGridBtn");
  var lbCloseBtn = document.getElementById("pgLbCloseBtn");
  var lbPrevBtn = document.getElementById("pgLbPrevBtn");
  var lbNextBtn = document.getElementById("pgLbNextBtn");
  var lbStage = document.getElementById("pgLbStage");
  var lbViewport = document.getElementById("pgLbViewport");
  var lbMedia = document.getElementById("pgLbMedia");
  var lbImgPreview = document.getElementById("pgLbImgPreview");
  var lbImgFull = document.getElementById("pgLbImgFull");
  var lbError = document.getElementById("pgLbError");
  var lbRetryBtn = document.getElementById("pgLbRetryBtn");
  var lbGridView = document.getElementById("pgLbGridView");
  var lbThumbsWrap = document.getElementById("pgLbThumbsWrap");
  var lbThumbs = document.getElementById("pgLbThumbs");

  var activeProject = null;
  var activeIdx = 0;
  var isGrid = false;
  var isZoomed = false;
  var loadToken = 0;
  var spinnerTimer = null;
  var preloaded = {};
  var builtThumbSlug = null;
  var builtGridSlug = null;

  function applyFilter(slug, updateUrl) {
    for (var i = 0; i < chips.length; i++) {
      var chip = chips[i];
      var match = chip.getAttribute("data-pg-filter") === slug;
      chip.classList.toggle("active", match);
      chip.setAttribute("aria-pressed", match ? "true" : "false");
    }
    for (var j = 0; j < cards.length; j++) {
      var card = cards[j];
      var show = slug === "all" || card.getAttribute("data-pg-project") === slug;
      card.classList.toggle("is-hidden", !show);
    }
    if (updateUrl && window.history && window.history.replaceState) {
      try {
        var url = new URL(window.location.href);
        if (slug === "all") url.searchParams.delete("project");
        else url.searchParams.set("project", slug);
        window.history.replaceState(null, "", url.toString());
      } catch (e) {}
    }
  }

  if (filterBar) {
    filterBar.addEventListener("click", function(e) {
      var chip = e.target.closest("[data-pg-filter]");
      if (!chip) return;
      var slug = chip.getAttribute("data-pg-filter") || "all";
      applyFilter(slug, true);
      if (chip.scrollIntoView) {
        chip.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
      if (slug !== "all") {
        var target = document.getElementById("project-" + slug);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  // Deep link support (?project=snn-clermont)
  try {
    var initSlug = new URLSearchParams(window.location.search).get("project");
    if (initSlug && bySlug[initSlug]) {
      applyFilter(initSlug, false);
      setTimeout(function() {
        var target = document.getElementById("project-" + initSlug);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    }
  } catch (e) {}

  function setZoom(nextZoom) {
    isZoomed = !!nextZoom;
    lbViewport.classList.toggle("is-zoomed", isZoomed);
    lbZoomBtn.classList.toggle("is-active", isZoomed);
    lbZoomBtn.innerHTML = isZoomed
      ? '<i class="fas fa-magnifying-glass-minus" aria-hidden="true"></i>'
      : '<i class="fas fa-magnifying-glass-plus" aria-hidden="true"></i>';
    if (isZoomed) {
      lbViewport.scrollLeft = (lbViewport.scrollWidth - lbViewport.clientWidth) / 2;
      lbViewport.scrollTop = (lbViewport.scrollHeight - lbViewport.clientHeight) / 2;
    } else {
      lbViewport.scrollLeft = 0;
      lbViewport.scrollTop = 0;
    }
  }

  function preloadUrl(url) {
    if (!url || preloaded[url]) return;
    preloaded[url] = true;
    var im = new Image();
    im.decoding = "async";
    im.src = url;
  }

  function buildThumbs(project) {
    if (builtThumbSlug === project.s) return;
    builtThumbSlug = project.s;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < project.i.length; i++) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pg-lb-thumb";
      btn.setAttribute("data-thumb-idx", String(i));
      btn.setAttribute("aria-label", "Photo " + (i + 1));
      var im = document.createElement("img");
      im.src = project.i[i][0];
      im.alt = "";
      im.loading = "lazy";
      im.decoding = "async";
      btn.appendChild(im);
      frag.appendChild(btn);
    }
    lbThumbs.innerHTML = "";
    lbThumbs.appendChild(frag);
  }

  function buildGrid(project) {
    if (builtGridSlug === project.s) return;
    builtGridSlug = project.s;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < project.i.length; i++) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pg-lb-grid-item";
      btn.setAttribute("data-grid-idx", String(i));
      btn.setAttribute("aria-label", "View photo " + (i + 1));
      var im = document.createElement("img");
      im.src = project.i[i][0];
      im.alt = project.t + " photo " + (i + 1);
      im.loading = "lazy";
      im.decoding = "async";
      btn.appendChild(im);
      frag.appendChild(btn);
    }
    lbGridView.innerHTML = "";
    lbGridView.appendChild(frag);
  }

  function syncActiveMarkers() {
    var thumbs = lbThumbs.children;
    for (var i = 0; i < thumbs.length; i++) {
      var isCur = i === activeIdx;
      thumbs[i].classList.toggle("active", isCur);
      if (isCur && thumbs[i].scrollIntoView && !isGrid) {
        thumbs[i].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    }
    var items = lbGridView.children;
    for (var j = 0; j < items.length; j++) {
      items[j].classList.toggle("is-current", j === activeIdx);
    }
  }

  function showPhoto(index) {
    if (!activeProject) return;
    var total = activeProject.i.length;
    activeIdx = (index + total) % total;
    var pair = activeProject.i[activeIdx];
    var thumbUrl = pair[0];
    var fullUrl = pair[1];
    var altText = activeProject.t + " — " + activeProject.l + " photo " + (activeIdx + 1);

    setZoom(false);
    lbError.hidden = true;
    lbCounter.textContent = (activeIdx + 1) + " / " + total;

    // Show cached thumb instantly so there is zero blank flash
    lbMedia.classList.remove("is-loaded");
    lbImgPreview.src = thumbUrl;
    lbImgFull.alt = altText;

    if (spinnerTimer) clearTimeout(spinnerTimer);
    lbMedia.classList.remove("is-loading");
    var myToken = ++loadToken;
    spinnerTimer = setTimeout(function() {
      if (myToken === loadToken && !lbMedia.classList.contains("is-loaded")) {
        lbMedia.classList.add("is-loading");
      }
    }, 120);

    var loader = new Image();
    loader.decoding = "async";
    loader.onload = function() {
      if (myToken !== loadToken) return;
      if (spinnerTimer) clearTimeout(spinnerTimer);
      lbMedia.classList.remove("is-loading");
      lbImgFull.src = fullUrl;
      lbMedia.classList.add("is-loaded");
    };
    loader.onerror = function() {
      if (myToken !== loadToken) return;
      if (spinnerTimer) clearTimeout(spinnerTimer);
      lbMedia.classList.remove("is-loading");
      lbError.hidden = false;
    };
    loader.src = fullUrl;
    preloaded[fullUrl] = true;

    // Preload neighbors for instant swiping
    preloadUrl(activeProject.i[(activeIdx + 1) % total][1]);
    preloadUrl(activeProject.i[(activeIdx - 1 + total) % total][1]);
    syncActiveMarkers();
  }

  function setGridMode(nextGrid) {
    isGrid = !!nextGrid;
    lbGridBtn.classList.toggle("is-active", isGrid);
    lbZoomBtn.hidden = isGrid;
    lbStage.hidden = isGrid;
    lbThumbsWrap.hidden = isGrid;
    lbGridView.hidden = !isGrid;
    if (isGrid && activeProject) {
      buildGrid(activeProject);
      syncActiveMarkers();
    } else if (!isGrid) {
      syncActiveMarkers();
    }
  }

  function openGallery(slug, startIdx) {
    var project = bySlug[slug];
    if (!project) return;
    activeProject = project;
    lbLocation.textContent = project.l;
    lbTitle.textContent = project.t;
    buildThumbs(project);
    setGridMode(false);
    document.documentElement.classList.add("pg-lb-locked");
    document.body.classList.add("pg-lb-locked");
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    showPhoto(startIdx || 0);
  }

  function closeGallery() {
    if (spinnerTimer) clearTimeout(spinnerTimer);
    loadToken++;
    setZoom(false);
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.documentElement.classList.remove("pg-lb-locked");
    document.body.classList.remove("pg-lb-locked");
  }

  section.addEventListener("click", function(e) {
    var quoteBtn = e.target.closest("[data-pg-quote]");
    if (quoteBtn) {
      window.dispatchEvent(new CustomEvent("open-book-consultation"));
      return;
    }
    var trigger = e.target.closest("[data-pg-open]");
    if (!trigger) return;
    var slug = trigger.getAttribute("data-pg-open");
    var idx = parseInt(trigger.getAttribute("data-pg-idx") || "0", 10) || 0;
    openGallery(slug, idx);
  });

  if (lbQuoteBtn) {
    lbQuoteBtn.addEventListener("click", function() {
      closeGallery();
      window.dispatchEvent(new CustomEvent("open-book-consultation"));
    });
  }

  lbThumbs.addEventListener("click", function(e) {
    var btn = e.target.closest("[data-thumb-idx]");
    if (!btn) return;
    showPhoto(parseInt(btn.getAttribute("data-thumb-idx"), 10) || 0);
  });

  lbGridView.addEventListener("click", function(e) {
    var btn = e.target.closest("[data-grid-idx]");
    if (!btn) return;
    var idx = parseInt(btn.getAttribute("data-grid-idx"), 10) || 0;
    setGridMode(false);
    showPhoto(idx);
  });

  lbCloseBtn.addEventListener("click", closeGallery);
  lbPrevBtn.addEventListener("click", function() { showPhoto(activeIdx - 1); });
  lbNextBtn.addEventListener("click", function() { showPhoto(activeIdx + 1); });
  lbZoomBtn.addEventListener("click", function() { setZoom(!isZoomed); });
  lbGridBtn.addEventListener("click", function() { setGridMode(!isGrid); });
  lbRetryBtn.addEventListener("click", function() { showPhoto(activeIdx); });

  lbImgFull.addEventListener("click", function() {
    if (!lbMedia.classList.contains("is-loaded")) return;
    setZoom(!isZoomed);
  });

  // Also ensure clicking outside image doesn't misfire after a swipe
  var justSwiped = false;
  lbStage.addEventListener("click", function(e) {
    if (justSwiped) { justSwiped = false; return; }
    if (e.target === lbStage || e.target === lbViewport) closeGallery();
  });

  // Mobile touch swipe navigation (ignored when zoomed or multi-touch pinching)
  var touchStartX = 0;
  var touchStartY = 0;
  var touchDeltaX = 0;
  var swiping = false;

  lbStage.addEventListener("touchstart", function(e) {
    if (isGrid || isZoomed || e.touches.length !== 1) {
      swiping = false;
      return;
    }
    swiping = true;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    touchDeltaX = 0;
  }, { passive: true });

  lbStage.addEventListener("touchmove", function(e) {
    if (!swiping || e.touches.length !== 1) return;
    var dx = e.touches[0].clientX - touchStartX;
    var dy = e.touches[0].clientY - touchStartY;
    if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 12) {
      swiping = false;
      lbMedia.style.transform = "";
      return;
    }
    touchDeltaX = dx;
    if (Math.abs(dx) > 10) {
      lbMedia.style.transform = "translate3d(" + (dx * 0.45) + "px, 0, 0)";
    }
  }, { passive: true });

  lbStage.addEventListener("touchend", function() {
    if (!swiping) return;
    swiping = false;
    lbMedia.style.transform = "";
    if (Math.abs(touchDeltaX) > 48) {
      justSwiped = true;
      setTimeout(function() { justSwiped = false; }, 100);
      if (touchDeltaX < 0) showPhoto(activeIdx + 1);
      else showPhoto(activeIdx - 1);
    }
  }, { passive: true });

  // Ensure navigating away (Back/Forward) never leaves scroll locked
  window.addEventListener("popstate", function() {
    if (lb.classList.contains("open")) closeGallery();
  });

  document.addEventListener("keydown", function(e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeGallery();
    else if (e.key === "ArrowLeft" && !isGrid) showPhoto(activeIdx - 1);
    else if (e.key === "ArrowRight" && !isGrid) showPhoto(activeIdx + 1);
    else if (e.key === "g" || e.key === "G") setGridMode(!isGrid);
  });
})();
`;
}

function main() {
  const projects = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
  const portfolio = JSON.parse(fs.readFileSync(PORTFOLIO_JSON_PATH, "utf8"));

  // Replace everything between </section> of hero and <!-- CATEGORY INTRO --> (or <!-- Portfolio SECTION -->)
  const heroMarker = "<!-- PAGE HERO -->";
  const categoryMarker = "<!-- CATEGORY INTRO -->";
  const portfolioMarker = "<!-- Portfolio SECTION -->";
  const heroIdx = portfolio.html.indexOf(heroMarker);
  const heroEndIdx = portfolio.html.indexOf("</section>", heroIdx);
  let afterIdx = portfolio.html.indexOf(categoryMarker);
  if (afterIdx === -1) afterIdx = portfolio.html.indexOf(portfolioMarker);

  if (heroIdx === -1 || heroEndIdx === -1 || afterIdx === -1) {
    throw new Error("Could not find expected hero/section markers in portfolio.json");
  }

  const before = portfolio.html.slice(0, heroEndIdx + "</section>".length);
  const after = portfolio.html.slice(afterIdx);
  portfolio.html = `${before}\n\n${buildShowcaseHtml(projects)}\n\n    ${after}`;

  // Strip old Bengaluru collage CSS block and append clean new showcase CSS
  const oldCssMarker = portfolio.css.indexOf("/* Bengaluru Location L-Shape Collage */");
  const newCssMarker = portfolio.css.indexOf("/* ============================================\n   PORTFOLIO PROJECTS SHOWCASE (OPTIMIZED)");
  let baseCss = portfolio.css;
  if (oldCssMarker !== -1) baseCss = baseCss.slice(0, oldCssMarker);
  else if (newCssMarker !== -1) baseCss = baseCss.slice(0, newCssMarker);
  portfolio.css = baseCss.trimEnd() + "\n" + buildShowcaseCss();

  // Replace old gallery/lightbox script cleanly
  const cleanedScripts = (portfolio.scripts || []).filter(
    (s) =>
      !s.includes("bengaluruLightbox") &&
      !s.includes("Portfolio Galleries Controller (Optimized")
  );
  cleanedScripts.push(buildShowcaseScript(projects));
  portfolio.scripts = cleanedScripts;

  fs.writeFileSync(PORTFOLIO_JSON_PATH, JSON.stringify(portfolio, null, 2));

  const bytes = fs.statSync(PORTFOLIO_JSON_PATH).size;
  console.log(
    `Updated portfolio.json cleanly (${projects.length} projects, ${projects.reduce(
      (s, p) => s + p.images.length,
      0
    )} photos, ${(bytes / 1024).toFixed(1)} KB JSON)`
  );
}

main();
