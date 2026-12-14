import { useCallback, useEffect, useRef, useState } from 'react';
import type { ProjectItem } from '../config';
import { getCopy, getLocalizedProjects, type AppCopy, type Lang } from '../i18n';
import '../styles/projects.css';

function getSafeHttpUrl(raw?: string): string | null {
  const trimmed = raw?.trim() ?? '';
  if (!trimmed || trimmed === '#') return null;
  return /^https?:\/\//i.test(trimmed) ? trimmed : null;
}

function getDisplayHost(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./i, '');
  } catch {
    return url;
  }
}

interface SpecimenPlateProps {
  project: ProjectItem;
  demoUrl: string | null;
  copy: AppCopy['projects'];
}

function ProjectSpecimenPlate({ project, demoUrl, copy }: SpecimenPlateProps) {
  const imageSrc = project.image?.trim() ?? '';

  return (
    <div className="dossier-specimen-frame">
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={project.imageAlt ?? copy.previewAltFallback(project.name)}
          className="dossier-specimen-img"
          loading="lazy"
        />
      ) : (
        <div className="dossier-specimen-plate" aria-hidden="true">
          <div className="dossier-plate-top">
            <span>
              FILE {project.index}
              {project.year ? ` // ${project.year}` : ''}
            </span>
            <span className="dossier-plate-status">
              {demoUrl && <span className="dossier-live-dot" />}
              {demoUrl ? copy.plateLive : copy.plateArchive}
            </span>
          </div>

          <div className="dossier-plate-center">
            <span className="dossier-plate-title">{project.name}</span>
            <span className="dossier-plate-sub">{project.tag}</span>
          </div>

          <div className="dossier-plate-bottom">
            <span>{project.category ?? copy.plateProjectFallback}</span>
            {demoUrl ? (
              <span className="dossier-plate-host">{getDisplayHost(demoUrl)} ↗</span>
            ) : (
              <span>{copy.plateNotes}</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const PREVIEW_WIDTH = 304;
const PREVIEW_HEIGHT = 224;
const VIEWPORT_PAD = 16;

interface ProjectsSectionProps {
  lang: Lang;
}

export function ProjectsSection({ lang }: ProjectsSectionProps) {
  const t = getCopy(lang).projects;
  const projects = getLocalizedProjects(lang);

  const [expandedIndex, setExpandedIndex] = useState<string | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);

  const previewRef = useRef<HTMLDivElement | null>(null);
  const pointerTargetRef = useRef({ x: 0, y: 0, initialized: false });
  const pointerCurrentRef = useRef({ x: 0, y: 0, rot: 0 });
  const rafRef = useRef<number | null>(null);

  const liveCount = projects.reduce(
    (acc, project) => acc + (getSafeHttpUrl(project.demoUrl ?? project.url) ? 1 : 0),
    0,
  );
  const countLabel = String(projects.length).padStart(2, '0');
  const liveLabel = String(liveCount).padStart(2, '0');

  const activePreviewProject =
    hoveredIndex && hoveredIndex !== expandedIndex
      ? projects.find((p) => p.index === hoveredIndex) ?? null
      : null;

  const activePreviewDemoUrl = activePreviewProject
    ? getSafeHttpUrl(activePreviewProject.demoUrl ?? activePreviewProject.url)
    : null;

  const canUseFloatingPreview = useCallback(() => {
    if (typeof window === 'undefined') return false;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return finePointer && !reducedMotion;
  }, []);

  const clampPreviewPosition = useCallback((clientX: number, clientY: number) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const preferLeft = clientX + 26 + PREVIEW_WIDTH > vw - VIEWPORT_PAD;
    const rawX = preferLeft ? clientX - PREVIEW_WIDTH - 26 : clientX + 26;
    const rawY = clientY - PREVIEW_HEIGHT * 0.52;

    const x = Math.max(VIEWPORT_PAD, Math.min(vw - PREVIEW_WIDTH - VIEWPORT_PAD, rawX));
    const y = Math.max(VIEWPORT_PAD, Math.min(vh - PREVIEW_HEIGHT - VIEWPORT_PAD, rawY));
    return { x, y };
  }, []);

  const handleRowPointerEnter = useCallback(
    (index: string, event: React.PointerEvent<HTMLLIElement>) => {
      if (event.pointerType !== 'mouse' || !canUseFloatingPreview()) return;
      const pos = clampPreviewPosition(event.clientX, event.clientY);
      pointerTargetRef.current = { x: pos.x, y: pos.y, initialized: true };
      if (!hoveredIndex) {
        pointerCurrentRef.current = { x: pos.x, y: pos.y, rot: 0 };
        if (previewRef.current) {
          previewRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(0deg)`;
        }
      }
      setHoveredIndex(index);
    },
    [canUseFloatingPreview, clampPreviewPosition, hoveredIndex],
  );

  const handleRowPointerMove = useCallback(
    (event: React.PointerEvent<HTMLLIElement>) => {
      if (event.pointerType !== 'mouse' || !canUseFloatingPreview()) return;
      const pos = clampPreviewPosition(event.clientX, event.clientY);
      pointerTargetRef.current = { x: pos.x, y: pos.y, initialized: true };
    },
    [canUseFloatingPreview, clampPreviewPosition],
  );

  const handleListPointerLeave = useCallback(() => {
    setHoveredIndex(null);
  }, []);

  useEffect(() => {
    if (!activePreviewProject || !canUseFloatingPreview()) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    const tick = () => {
      const el = previewRef.current;
      const target = pointerTargetRef.current;
      const cur = pointerCurrentRef.current;

      if (el && target.initialized) {
        const dx = target.x - cur.x;
        const dy = target.y - cur.y;
        cur.x += dx * 0.16;
        cur.y += dy * 0.16;

        const targetRot = Math.max(-2.6, Math.min(2.6, dx * 0.045));
        cur.rot += (targetRot - cur.rot) * 0.14;

        el.style.transform = `translate3d(${cur.x.toFixed(1)}px, ${cur.y.toFixed(1)}px, 0) rotate(${cur.rot.toFixed(2)}deg)`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [activePreviewProject, canUseFloatingPreview]);

  const toggleProject = (index: string) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="work"
      className="editorial-section dossier-projects"
      aria-labelledby="projects-heading"
      tabIndex={-1}
    >
      <div className="content-wrap">
        <div className="section-header-row">
          <h2 id="projects-heading" className="mono-label">
            {t.heading}
          </h2>
          <div className="dossier-header-meta mono-label">
            <span>{countLabel}</span>
            {liveCount > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="dossier-live-dot" aria-hidden="true" />
                <span>{t.liveCountLabel(liveLabel)}</span>
              </>
            )}
          </div>
        </div>

        <ol className="dossier-projects-list" onPointerLeave={handleListPointerLeave}>
          {projects.map((project) => {
            const demoUrl = getSafeHttpUrl(project.demoUrl ?? project.url);
            const repoLinks = (
              project.repos && project.repos.length > 0
                ? project.repos
                : project.repoUrl
                  ? [{ label: t.sourceCode, url: project.repoUrl }]
                  : []
            )
              .map((repo) => {
                const safeUrl = getSafeHttpUrl(repo.url);
                return safeUrl ? { label: repo.label, url: safeUrl } : null;
              })
              .filter((repo): repo is { label: string; url: string } => repo !== null);
            const isExpanded = expandedIndex === project.index;
            const panelId = `project-dossier-${project.index}`;
            const titleId = `project-title-${project.index}`;
            const stackItems =
              project.stack && project.stack.length > 0
                ? project.stack
                : project.tag.split('·').map((part) => part.trim()).filter(Boolean);

            return (
              <li
                key={project.index}
                className={`dossier-project-item${isExpanded ? ' is-expanded' : ''}`}
                onPointerEnter={(e) => handleRowPointerEnter(project.index, e)}
                onPointerMove={handleRowPointerMove}
              >
                <div className="dossier-project-row">
                  <button
                    type="button"
                    className="dossier-row-trigger"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => toggleProject(project.index)}
                  >
                    <span className="dossier-row-meta">
                      <span>{project.index}</span>
                      {project.year && (
                        <span className="dossier-row-year">· {project.year}</span>
                      )}
                    </span>

                    <span id={titleId} className="dossier-name-roll">
                      <span className="dossier-name-primary">{project.name}</span>
                      <span className="dossier-name-clone" aria-hidden="true">
                        {project.name}
                      </span>
                    </span>

                    <p className="dossier-row-desc">{project.description}</p>
                  </button>

                  <div className="dossier-row-actions">
                    {demoUrl ? (
                      <a
                        href={demoUrl}
                        className="dossier-live-pill"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="dossier-live-dot" aria-hidden="true" />
                        <span>{t.liveDemo}</span>
                        <span className="dossier-pill-arrow" aria-hidden="true">
                          ↗
                        </span>
                        <span className="sr-only">
                          {t.forProjectNewTab(project.name)}
                        </span>
                      </a>
                    ) : (
                      <span className="dossier-row-tag">{project.tag}</span>
                    )}

                    <button
                      type="button"
                      className="dossier-expand-btn"
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      aria-label={
                        isExpanded
                          ? t.closeDetailsAria(project.name)
                          : t.viewDetailsAria(project.name)
                      }
                      onClick={() => toggleProject(project.index)}
                    >
                      <span>{isExpanded ? t.close : t.details}</span>
                      <span className="dossier-expand-glyph" aria-hidden="true">
                        {isExpanded ? '−' : '+'}
                      </span>
                    </button>
                  </div>
                </div>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={titleId}
                  aria-hidden={!isExpanded}
                  inert={!isExpanded}
                  className="dossier-slip-collapse"
                >
                  <div className="dossier-slip-inner">
                    <div className="dossier-slip">
                      <div className="dossier-slip-grid">
                        <div>
                          {demoUrl ? (
                            <a
                              href={demoUrl}
                              className="dossier-specimen-link"
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={t.openDemoAria(project.name)}
                            >
                              <ProjectSpecimenPlate project={project} demoUrl={demoUrl} copy={t} />
                            </a>
                          ) : (
                            <ProjectSpecimenPlate project={project} demoUrl={null} copy={t} />
                          )}
                        </div>

                        <div className="dossier-slip-body">
                          {(project.role || project.year || project.category) && (
                            <div className="dossier-meta-strip">
                              {project.role && (
                                <div className="dossier-meta-cell">
                                  <span className="dossier-meta-label">{t.metaRole}</span>
                                  <span className="dossier-meta-value">{project.role}</span>
                                </div>
                              )}
                              {project.year && (
                                <div className="dossier-meta-cell">
                                  <span className="dossier-meta-label">{t.metaYear}</span>
                                  <span className="dossier-meta-value">{project.year}</span>
                                </div>
                              )}
                              {project.category && (
                                <div className="dossier-meta-cell">
                                  <span className="dossier-meta-label">{t.metaType}</span>
                                  <span className="dossier-meta-value">{project.category}</span>
                                </div>
                              )}
                            </div>
                          )}

                          {project.highlights && project.highlights.length > 0 && (
                            <ul className="dossier-highlights">
                              {project.highlights.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          )}

                          {stackItems.length > 0 && (
                            <ul className="dossier-stack-list" aria-label={t.technologiesAria}>
                              {stackItems.map((tech) => (
                                <li key={tech} className="dossier-stack-chip">
                                  {tech}
                                </li>
                              ))}
                            </ul>
                          )}

                          <div className="dossier-slip-actions">
                            {demoUrl && (
                              <a
                                href={demoUrl}
                                className="dossier-primary-cta"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <span className="dossier-live-dot" aria-hidden="true" />
                                <span>{t.openLiveDemo}</span>
                                <span aria-hidden="true">↗</span>
                                <span className="sr-only">
                                  {t.forProjectNewTab(project.name)}
                                </span>
                              </a>
                            )}

                            {repoLinks.map((repo) => (
                              <a
                                key={repo.url}
                                href={repo.url}
                                className="dossier-secondary-cta"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <span>{repo.label}</span>
                                <span aria-hidden="true">↗</span>
                                <span className="sr-only">
                                  {t.forProjectNewTab(project.name)}
                                </span>
                              </a>
                            ))}

                            {!demoUrl && repoLinks.length === 0 && (
                              <span className="dossier-archive-note">
                                {t.privateArchiveNote}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Desktop pointer-tracking Polaroid / contact-sheet preview */}
      <div
        ref={previewRef}
        className={`dossier-floating-preview${activePreviewProject ? ' is-visible' : ''}`}
        aria-hidden="true"
      >
        {activePreviewProject && (
          <>
            <ProjectSpecimenPlate
              project={activePreviewProject}
              demoUrl={activePreviewDemoUrl}
              copy={t}
            />
            <div className="dossier-floating-caption">
              <span>
                FILE {activePreviewProject.index} · {activePreviewProject.name}
              </span>
              <span className="dossier-floating-badge">
                {activePreviewDemoUrl && <span className="dossier-live-dot" />}
                {activePreviewDemoUrl ? t.floatingLive : t.floatingArchive}
              </span>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
