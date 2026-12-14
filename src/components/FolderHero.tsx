import { useLayoutEffect, useRef } from 'react';
import { INFO } from '../config';
import { getCopy, getLocalizedInfo, type Lang } from '../i18n';
import { Paperclip } from './Paperclip';

interface FolderHeroProps {
  lang: Lang;
  photoSrc: string;
}

function clamp01(value: number): number {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

function phase(p: number, start: number, end: number): number {
  return clamp01((p - start) / (end - start));
}

function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function PortraitPlaceholder({ label }: { label: string }) {
  return (
    <div className="photo-placeholder" aria-hidden="true">
      <svg viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="27" r="12.5" stroke="currentColor" strokeWidth="2.2" />
        <path
          d="M12 68 C13 52 21 45 32 45 C43 45 51 52 52 68"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="photo-placeholder-text">{label}</span>
    </div>
  );
}

export function FolderHero({ lang, photoSrc }: FolderHeroProps) {
  const t = getCopy(lang);
  const info = getLocalizedInfo(lang);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLHeadingElement>(null);
  const leftWordRef = useRef<HTMLSpanElement>(null);
  const rightWordRef = useRef<HTMLSpanElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const sceneRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const groundShadowRef = useRef<HTMLDivElement>(null);
  const coverPivotRef = useRef<HTMLDivElement>(null);
  const coverInnerRef = useRef<HTMLDivElement>(null);
  const coverSheenRef = useRef<HTMLDivElement>(null);
  const coverFrontShadeRef = useRef<HTMLDivElement>(null);
  const coverInnerShadeRef = useRef<HTMLDivElement>(null);
  const sheetCastShadowRef = useRef<HTMLDivElement>(null);
  const coverOpenTriggerRef = useRef<HTMLButtonElement>(null);
  const coverPhotoGroupRef = useRef<HTMLDivElement>(null);
  const bottomSheetRef = useRef<HTMLDivElement>(null);
  const middleSheetRef = useRef<HTMLDivElement>(null);
  const topSheetRef = useRef<HTMLDivElement>(null);

  const fieldRefs = useRef<(HTMLElement | null)[]>([]);
  const metricsRef = useRef({ sectionTop: 0, scrollRange: 1 });

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const word = wordRef.current;
    const leftWord = leftWordRef.current;
    const rightWord = rightWordRef.current;
    const slot = slotRef.current;
    const caption = captionRef.current;
    const cue = cueRef.current;
    const progressBar = progressBarRef.current;
    const scene = sceneRef.current;
    const rig = rigRef.current;
    const groundShadow = groundShadowRef.current;
    const coverPivot = coverPivotRef.current;
    const coverInner = coverInnerRef.current;
    const coverSheen = coverSheenRef.current;
    const coverFrontShade = coverFrontShadeRef.current;
    const coverInnerShade = coverInnerShadeRef.current;
    const sheetCastShadow = sheetCastShadowRef.current;
    const coverOpenTrigger = coverOpenTriggerRef.current;
    const coverPhotoGroup = coverPhotoGroupRef.current;
    const bottomSheet = bottomSheetRef.current;
    const middleSheet = middleSheetRef.current;
    const topSheet = topSheetRef.current;

    if (
      !section ||
      !stage ||
      !word ||
      !leftWord ||
      !rightWord ||
      !slot ||
      !caption ||
      !cue ||
      !progressBar ||
      !scene ||
      !rig ||
      !coverPivot ||
      !coverInner ||
      !coverPhotoGroup ||
      !bottomSheet ||
      !middleSheet ||
      !topSheet
    ) {
      return;
    }

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = reducedMotionQuery.matches;

    const metrics = {
      sectionTop: 0,
      scrollRange: 1,
      fullWidth: 420,
      fullHeight: 552,
      smallWidth: 64,
      s0: 0.16,
      isWide: window.innerWidth >= 1040,
    };

    let target = 0;
    let cur = 0;
    let rafId: number | null = null;
    let resizeRafId: number | null = null;
    let lastTime = 0;

    const computeTarget = (): number => {
      if (prefersReduced) return 1;
      const scrolled = window.scrollY - metrics.sectionTop;
      return clamp01(scrolled / metrics.scrollRange);
    };

    const render = (p: number) => {
      const effectiveP = prefersReduced ? 1 : p;

      // Phase 1: 0 -> 0.30 (grow folder, push letters apart, fade in cover photo)
      const rawGrow = phase(effectiveP, 0, 0.3);
      const eGrow = easeInOutCubic(rawGrow);
      const scale = Math.pow(metrics.s0, 1 - eGrow);

      const push = Math.max(0, (metrics.fullWidth * scale - metrics.smallWidth) / 2);
      leftWord.style.transform = `translate3d(${-push.toFixed(2)}px, 0, 0)`;
      rightWord.style.transform = `translate3d(${push.toFixed(2)}px, 0, 0)`;

      const wordFade = easeInOutCubic(phase(rawGrow, 0.55, 0.96));
      word.style.opacity = (1 - wordFade).toFixed(4);

      const captionFade = easeInOutCubic(phase(rawGrow, 0.08, 0.48));
      caption.style.opacity = (1 - captionFade).toFixed(4);
      caption.style.transform = `translate3d(0, ${(captionFade * 10).toFixed(2)}px, 0)`;

      const cueOpacity = 1 - phase(effectiveP, 0, 0.07);
      cue.style.opacity = cueOpacity.toFixed(4);

      // Cover photo group fades & scales in during second half of phase 1
      const photoE = easeInOutCubic(phase(rawGrow, 0.5, 1));
      const photoScale = 0.82 + 0.18 * photoE;
      coverPhotoGroup.style.opacity = photoE.toFixed(4);
      coverPhotoGroup.style.transform = `scale(${photoScale.toFixed(4)})`;

      // Phase 2: 0.30 -> 0.60 (open cover around left hinge + center spread on >=1040px)
      const eOpen = easeInOutCubic(phase(effectiveP, 0.3, 0.6));
      const coverAngle = -178 * eOpen;
      coverPivot.style.transform = `translateZ(6px) rotateY(${coverAngle.toFixed(3)}deg)`;

      const shiftX = metrics.isWide ? metrics.fullWidth * 0.5 * eOpen : 0;
      rig.style.transform = `translate3d(${shiftX.toFixed(2)}px, 0, 0) scale(${scale.toFixed(5)})`;

      // Dynamic 3D lighting & cast shadows driven by eGrow + eOpen (GPU-composited)
      if (groundShadow) {
        const liftOpacity = 0.42 + 0.58 * eGrow;
        const liftY = 2 + 5 * eGrow;
        const spreadScaleX = 1 + 0.05 * eOpen;
        groundShadow.style.opacity = liftOpacity.toFixed(4);
        groundShadow.style.transform = `translate3d(0, ${liftY.toFixed(2)}px, -2px) scaleX(${spreadScaleX.toFixed(4)})`;
      }

      if (coverSheen) {
        const sheenWave = Math.sin(clamp01(eOpen * 2) * Math.PI);
        const frontVisible = 1 - phase(eOpen, 0.44, 0.54);
        const sheenOpacity = (0.14 + 0.86 * sheenWave) * frontVisible;
        const sheenShift = -22 + eOpen * 95;
        coverSheen.style.opacity = sheenOpacity.toFixed(4);
        coverSheen.style.transform = `translate3d(${sheenShift.toFixed(2)}%, 0, 0)`;
      }

      if (coverFrontShade) {
        const frontDarken = 0.54 * phase(eOpen, 0.04, 0.52);
        coverFrontShade.style.opacity = frontDarken.toFixed(4);
      }

      if (coverInnerShade) {
        const innerDarken = 0.46 * (1 - phase(eOpen, 0.48, 0.96));
        coverInnerShade.style.opacity = innerDarken.toFixed(4);
      }

      if (sheetCastShadow) {
        const castOpacity = 1 - phase(eOpen, 0.08, 0.68);
        const castShift = -eOpen * 110;
        sheetCastShadow.style.opacity = castOpacity.toFixed(4);
        sheetCastShadow.style.transform = `translate3d(${castShift.toFixed(2)}%, 0, 0)`;
      }

      // Keep cover polaroid clickable & focusable only when visible and not yet flipped past 90deg
      const coverPhotoInteractive = !prefersReduced && photoE > 0.35 && eOpen < 0.45;
      coverPhotoGroup.classList.toggle('is-interactive', coverPhotoInteractive);
      coverPhotoGroup.inert = !coverPhotoInteractive;
      coverPhotoGroup.style.visibility = eOpen >= 0.5 ? 'hidden' : 'visible';

      if (coverOpenTrigger) {
        const coverClickable = !prefersReduced && eOpen < 0.35;
        coverOpenTrigger.inert = !coverClickable;
        coverOpenTrigger.style.pointerEvents = coverClickable ? 'auto' : 'none';
      }

      // Fade inner cover face out past -90deg on narrow viewports so no clipped sliver lingers
      if (!metrics.isWide) {
        const innerFade = 1 - phase(eOpen, 0.48, 0.72);
        coverInner.style.opacity = innerFade.toFixed(4);
        coverInner.style.visibility = eOpen > 0.75 ? 'hidden' : 'visible';
      } else {
        coverInner.style.opacity = '1';
        coverInner.style.visibility = 'visible';
      }

      // Phase 3: 0.62 -> 0.84 (sheets rise out of folder + form fields stagger in)
      const eRise = easeInOutCubic(phase(effectiveP, 0.62, 0.84));
      const topY = -4.5 * eRise;
      const topScale = 1 + 0.045 * eRise;
      const topZ = 3 + 6 * eRise;
      topSheet.style.transform = `translate3d(0, ${topY.toFixed(3)}%, ${topZ.toFixed(2)}px) scale(${topScale.toFixed(5)})`;
      topSheet.inert = eRise < 0.45;

      middleSheet.style.transform = `translate3d(0, ${(-2.4 * eRise).toFixed(3)}%, 2px) rotate(1deg)`;
      bottomSheet.style.transform = `translate3d(0, ${(-1.2 * eRise).toFixed(3)}%, 1px) rotate(-1.5deg)`;

      // Stagger form items by ~0.028 in progress, each rising 10px
      const items = fieldRefs.current;
      for (let i = 0; i < items.length; i += 1) {
        const el = items[i];
        if (!el) continue;
        if (prefersReduced) {
          el.style.opacity = '1';
          el.style.transform = 'none';
          continue;
        }
        const itemStart = 0.62 + i * 0.028;
        const itemEnd = itemStart + 0.09;
        const ef = easeInOutCubic(phase(effectiveP, itemStart, itemEnd));
        el.style.opacity = ef.toFixed(4);
        el.style.transform = `translate3d(0, ${((1 - ef) * 10).toFixed(2)}px, 0)`;
      }

      progressBar.style.transform = `scaleX(${effectiveP.toFixed(4)})`;
    };

    const tick = (now: number) => {
      const dt = Math.min(64, Math.max(0, now - lastTime));
      lastTime = now;

      const alpha = 1 - Math.exp(-dt / 110);
      cur += (target - cur) * alpha;

      if (Math.abs(target - cur) < 0.0001) {
        cur = target;
        render(cur);
        rafId = null;
        return;
      }

      render(cur);
      rafId = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      if (prefersReduced) {
        cur = 1;
        target = 1;
        render(1);
        return;
      }
      if (rafId === null) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const measure = (snapCurrent = false) => {
      const rect = section.getBoundingClientRect();
      metrics.sectionTop = rect.top + window.scrollY;
      metrics.scrollRange = Math.max(1, section.offsetHeight - stage.offsetHeight);
      metricsRef.current = {
        sectionTop: metrics.sectionTop,
        scrollRange: metrics.scrollRange,
      };

      const fullWidth = scene.offsetWidth || 420;
      const fullHeight = scene.offsetHeight || fullWidth / 0.76;
      const fontSize = parseFloat(window.getComputedStyle(word).fontSize) || 120;

      const smallHeight = fontSize * 0.72;
      const smallWidth = smallHeight * (fullWidth / fullHeight);
      const slotWidth = smallWidth + 0.4 * fontSize;

      metrics.fullWidth = fullWidth;
      metrics.fullHeight = fullHeight;
      metrics.smallWidth = smallWidth;
      metrics.s0 = Math.min(1, smallWidth / fullWidth);
      metrics.isWide = window.innerWidth >= 1040;

      slot.style.width = `${slotWidth.toFixed(2)}px`;

      target = computeTarget();
      if (snapCurrent || prefersReduced) {
        cur = target;
        render(cur);
      } else {
        render(cur);
        scheduleTick();
      }
    };

    const handleScroll = () => {
      if (prefersReduced) return;
      const nextTarget = computeTarget();
      if (nextTarget === target && cur === target) return;
      target = nextTarget;
      scheduleTick();
    };

    const handleResize = () => {
      if (resizeRafId !== null) return;
      resizeRafId = window.requestAnimationFrame(() => {
        resizeRafId = null;
        measure(false);
      });
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      if (prefersReduced && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      measure(true);
    };

    measure(true);

    let cancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          measure(false);
        }
      });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    return () => {
      cancelled = true;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      if (resizeRafId !== null) {
        window.cancelAnimationFrame(resizeRafId);
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  const setFieldRef = (index: number) => (el: HTMLElement | null) => {
    fieldRefs.current[index] = el;
  };

  const handleOpenFolderClick = () => {
    const { sectionTop, scrollRange } = metricsRef.current;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: sectionTop + scrollRange * 0.85,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const portraitImage = photoSrc ? (
    <img src={photoSrc} alt={t.hero.photo.portraitAlt(info.name, info.nickname)} />
  ) : (
    <PortraitPlaceholder label="" />
  );

  const polaroidImage = photoSrc ? (
    <img src={photoSrc} alt={t.hero.photo.polaroidAlt(INFO.name, INFO.nickname)} />
  ) : (
    <PortraitPlaceholder label="" />
  );

  return (
    <section
      id="top"
      className="hero-section"
      ref={sectionRef}
      aria-label={t.hero.sectionAriaLabel}
      tabIndex={-1}
    >
      <div className="hero-stage" ref={stageRef}>
        {/* Big split wordmark */}
        <div className="hero-word-layer">
          <h1 className="hero-word" ref={wordRef} aria-label="YUPHARAT" style={{ margin: 0 }}>
            <span className="hero-word-left" ref={leftWordRef} aria-hidden="true">
              YUPH
            </span>
            <span className="hero-slot" ref={slotRef} aria-hidden="true" />
            <span className="hero-word-right" ref={rightWordRef} aria-hidden="true">
              ARAT
            </span>
          </h1>
          <p className="hero-caption" ref={captionRef}>
            {t.hero.caption}
          </p>
        </div>

        {/* 3D Scroll-Driven Physical Folder */}
        <div className="folder-scene" ref={sceneRef}>
          <div className="folder-rig" ref={rigRef}>
            {/* Dynamic lift ground shadow */}
            <div className="folder-ground-shadow" ref={groundShadowRef} aria-hidden="true" />

            {/* Back panel + trapezoid index tab + right fore-edge paper stack */}
            <div className="folder-back paper-grain">
              <div className="folder-tab paper-grain">
                <span className="folder-tab-label">{INFO.name.split(' ')[0]} · 001</span>
              </div>
              <div className="folder-fore-edge" aria-hidden="true" />
              <div className="folder-back-spine-shadow" />
            </div>

            {/* Loose sheet 1 (bottom — warm kraft/manila divider with side micro-tab) */}
            <div
              className="folder-sheet folder-sheet--bottom paper-grain"
              ref={bottomSheetRef}
              aria-hidden="true"
            >
              <span className="sheet-side-tab">02</span>
            </div>

            {/* Loose sheet 2 (middle — faint architectural dot-grid sheet) */}
            <div
              className="folder-sheet folder-sheet--middle paper-grain"
              ref={middleSheetRef}
              aria-hidden="true"
            />

            {/* Top sheet: Editorial Swiss-meets-Archival Personal Information form */}
            <div className="folder-sheet folder-sheet--top paper-grain" ref={topSheetRef}>
              <div className="sheet-spine-shadow" aria-hidden="true" />
              <div
                className="sheet-cover-cast-shadow"
                ref={sheetCastShadowRef}
                aria-hidden="true"
              />
              <div className="sheet-binder-holes" aria-hidden="true">
                <span className="binder-hole" />
                <span className="binder-hole" />
                <span className="binder-hole" />
              </div>
              <div className="sheet-reg-marks" aria-hidden="true" />

              <div className="info-form">
                <div className="form-header" ref={setFieldRef(0)}>
                  <h2 style={{ margin: 0, font: 'inherit', letterSpacing: 'inherit' }}>
                    {t.hero.dossierHeading}
                  </h2>
                  <span>{t.hero.fileNo}</span>
                </div>

                <div className="form-top-block">
                  <dl className="form-left-fields" style={{ margin: 0 }}>
                    <div className="form-field" ref={setFieldRef(2)}>
                      <dt className="form-label">
                        <span className="form-label-num">01</span> {t.hero.fields.name}
                      </dt>
                      <dd className="form-value-single" style={{ margin: 0 }}>
                        <span className="form-handwriting form-handwriting--tilt-a">
                          {info.name}
                        </span>
                      </dd>
                    </div>

                    <div className="form-field" ref={setFieldRef(3)}>
                      <dt className="form-label">
                        <span className="form-label-num">02</span> {t.hero.fields.nickname}
                      </dt>
                      <dd className="form-value-single" style={{ margin: 0 }}>
                        <span className="form-handwriting form-handwriting--tilt-b">
                          {info.nickname}
                        </span>
                      </dd>
                    </div>

                    <div className="form-field" ref={setFieldRef(4)}>
                      <dt className="form-label">
                        <span className="form-label-num">03</span> {t.hero.fields.dob}
                      </dt>
                      <dd className="form-value-single" style={{ margin: 0 }}>
                        <span className="form-handwriting form-handwriting--tilt-a">
                          {info.dob}
                        </span>
                      </dd>
                    </div>
                  </dl>

                  <div className="form-portrait-wrap" ref={setFieldRef(1)}>
                    <Paperclip className="form-portrait-clip form-portrait-clip--back" variant="back" />
                    <div className="form-portrait-btn" style={{ cursor: 'default' }}>
                      {portraitImage}
                    </div>
                    <Paperclip className="form-portrait-clip form-portrait-clip--front" variant="front" />
                  </div>
                </div>

                <dl className="form-body-fields" style={{ margin: 0 }}>
                  <div className="form-field" ref={setFieldRef(5)}>
                    <dt className="form-label">
                      <span className="form-label-num">04</span> {t.hero.fields.address}
                    </dt>
                    <dd className="form-value-single" style={{ margin: 0 }}>
                      <span className="form-handwriting form-handwriting--tilt-b">
                        {info.address}
                      </span>
                    </dd>
                  </div>

                  <div className="form-row-two">
                    <div className="form-field" ref={setFieldRef(6)}>
                      <dt className="form-label">
                        <span className="form-label-num">05</span> {t.hero.fields.phone}
                      </dt>
                      <dd className="form-value-single" style={{ margin: 0 }}>
                        <span className="form-handwriting form-handwriting--tilt-a form-handwriting--compact">
                          {info.phone}
                        </span>
                      </dd>
                    </div>

                    <div className="form-field" ref={setFieldRef(7)}>
                      <dt className="form-label">
                        <span className="form-label-num">06</span> {t.hero.fields.email}
                      </dt>
                      <dd className="form-value-single" style={{ margin: 0 }}>
                        <span className="form-handwriting form-handwriting--tilt-b form-handwriting--compact">
                          {info.email}
                        </span>
                      </dd>
                    </div>
                  </div>

                  <div className="form-field" ref={setFieldRef(8)}>
                    <dt className="form-label">
                      <span className="form-label-num">07</span> {t.hero.fields.education}
                    </dt>
                    <dd className="form-value-double" style={{ margin: 0 }}>
                      <span className="form-handwriting form-handwriting--tilt-a">
                        {info.education}
                      </span>
                    </dd>
                  </div>
                </dl>

                {/* Archival vermilion rubber-stamp seal */}
                <svg
                  className="form-stamp"
                  viewBox="0 0 120 56"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <rect
                    x="2"
                    y="2"
                    width="116"
                    height="52"
                    rx="4"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  />
                  <rect
                    x="6"
                    y="6"
                    width="108"
                    height="44"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="0.9"
                    strokeDasharray="2 1.5"
                  />
                  <line x1="12" y1="33" x2="108" y2="33" stroke="currentColor" strokeWidth="0.9" />
                  <text
                    x="60"
                    y="25"
                    textAnchor="middle"
                    fill="currentColor"
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="11.5"
                    fontWeight="600"
                    letterSpacing="2.2"
                  >
                    ARCHIVE
                  </text>
                  <text
                    x="60"
                    y="44"
                    textAnchor="middle"
                    fill="currentColor"
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="8.5"
                    fontWeight="500"
                    letterSpacing="1.8"
                  >
                    FILE 001 · 2026
                  </text>
                </svg>
              </div>
            </div>

            {/* 3D Front Cover + Sculptural Inner Pocket Face */}
            <div className="folder-cover-pivot" ref={coverPivotRef}>
              <div className="cover-front">
                <div className="cover-front-texture" aria-hidden="true" />

                {/* Woven bookcloth spine band + saddle stitch + double-scored crease */}
                <div className="cover-spine-cloth" aria-hidden="true">
                  <svg
                    className="cover-stitch"
                    viewBox="0 0 6 400"
                    preserveAspectRatio="none"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <line
                      x1="3"
                      y1="14"
                      x2="3"
                      y2="386"
                      stroke="rgba(242, 236, 224, 0.22)"
                      strokeWidth="1.2"
                      strokeDasharray="4 6"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div className="cover-crease" aria-hidden="true" />
                <div className="cover-deboss-frame" aria-hidden="true" />

                {/* Dynamic 3D specular sheen + rotational ambient darkening */}
                <div className="cover-lighting-clip" aria-hidden="true">
                  <div className="cover-front-sheen" ref={coverSheenRef} />
                  <div className="cover-front-shade" ref={coverFrontShadeRef} />
                </div>

                <button
                  type="button"
                  className="cover-open-trigger"
                  ref={coverOpenTriggerRef}
                  onClick={handleOpenFolderClick}
                  aria-label={t.hero.coverOpenAria}
                />

                <div className="cover-meta-top" aria-hidden="true">
                  <span className="cover-foil-text">ARCHIVE · 2026</span>
                  <span className="cover-meta-sub">VOL. 01</span>
                </div>

                <div className="cover-masthead" aria-hidden="true">
                  <span className="cover-masthead-kicker">DOSSIER</span>
                  <span className="cover-masthead-num cover-foil-text">001</span>
                  <span className="cover-masthead-rule" />
                </div>

                <div className="cover-bottom-left" aria-hidden="true">
                  <span className="cover-dot" />
                  <span>Scroll to open</span>
                </div>

                <span className="cover-meta-bottom" aria-hidden="true">
                  {INFO.name.toUpperCase()} · 2026
                </span>

                {/* Clipped Polaroid + Translucent Frosted-Vellum Title Slip */}
                <div className="cover-photo-group" ref={coverPhotoGroupRef}>
                  <Paperclip className="cover-paperclip cover-paperclip--back" variant="back" />

                  <div className="polaroid-btn" style={{ cursor: 'default' }}>
                    <div className="polaroid-photo-frame">{polaroidImage}</div>
                    <span className="polaroid-caption">{INFO.nickname}</span>
                  </div>

                  <Paperclip className="cover-paperclip cover-paperclip--front" variant="front" />

                  <div className="cover-vellum-slip" aria-hidden="true">
                    <span className="vellum-tape" />
                    <span className="vellum-slip-kicker">SUBJECT / 001</span>
                    <span className="vellum-slip-name">{INFO.name}</span>
                    <span className="vellum-slip-role">Full-Stack Developer · Chaiyaphum</span>
                  </div>
                </div>
              </div>

              {/* Sculptural inside face of the cover (left side of open spread) */}
              <div className="cover-inner paper-grain" ref={coverInnerRef} aria-hidden="true">
                <div className="cover-inner-spine-shadow" />
                <div className="cover-inner-shade" ref={coverInnerShadeRef} />

                <div className="cover-inner-colophon">
                  <svg
                    className="colophon-mark"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1" />
                    <line x1="12" y1="1" x2="12" y2="23" stroke="currentColor" strokeWidth="1" />
                    <line x1="1" y1="12" x2="23" y2="12" stroke="currentColor" strokeWidth="1" />
                  </svg>
                  <span className="colophon-title">TOKYO ARCHIVAL EDITION</span>
                  <span className="colophon-sub">
                    PROPERTY OF {info.name.toUpperCase()} STUDIO · FILE 001
                  </span>
                </div>

                {/* Diagonal die-cut paper pocket + tucked studio calling card */}
                <div className="inner-pocket-wrap">
                  <div className="inner-calling-card paper-grain">
                    <div className="calling-card-top">
                      <span className="calling-card-status">
                        <span className="calling-card-dot" />
                        {t.hero.callingCardStatus}
                      </span>
                      <span className="calling-card-id">NO. 001</span>
                    </div>
                    <div className="calling-card-main">
                      <span className="calling-card-name">{info.name}</span>
                      <span className="calling-card-role">{t.hero.callingCardRole}</span>
                      <span className="calling-card-loc">{t.hero.callingCardLocation}</span>
                    </div>
                    <svg
                      className="calling-card-barcode"
                      viewBox="0 0 140 16"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect x="0" y="0" width="2" height="16" />
                      <rect x="4" y="0" width="1" height="16" />
                      <rect x="7" y="0" width="3" height="16" />
                      <rect x="13" y="0" width="1" height="16" />
                      <rect x="16" y="0" width="2" height="16" />
                      <rect x="21" y="0" width="4" height="16" />
                      <rect x="28" y="0" width="1" height="16" />
                      <rect x="31" y="0" width="2" height="16" />
                      <rect x="36" y="0" width="1" height="16" />
                      <rect x="40" y="0" width="3" height="16" />
                      <rect x="46" y="0" width="2" height="16" />
                      <rect x="51" y="0" width="1" height="16" />
                      <rect x="55" y="0" width="3" height="16" />
                      <rect x="61" y="0" width="1" height="16" />
                      <rect x="64" y="0" width="2" height="16" />
                      <rect x="69" y="0" width="4" height="16" />
                      <rect x="76" y="0" width="1" height="16" />
                      <rect x="80" y="0" width="2" height="16" />
                      <rect x="85" y="0" width="3" height="16" />
                      <rect x="91" y="0" width="1" height="16" />
                      <rect x="95" y="0" width="2" height="16" />
                      <rect x="100" y="0" width="1" height="16" />
                      <rect x="104" y="0" width="3" height="16" />
                      <rect x="110" y="0" width="2" height="16" />
                      <rect x="115" y="0" width="1" height="16" />
                      <rect x="119" y="0" width="2" height="16" />
                      <rect x="124" y="0" width="4" height="16" />
                      <rect x="131" y="0" width="1" height="16" />
                      <rect x="135" y="0" width="2" height="16" />
                    </svg>
                  </div>
                  <div className="inner-pocket-flap-wrap">
                    <div className="inner-pocket-flap paper-grain">
                      <svg
                        className="inner-pocket-lip"
                        viewBox="0 0 100 28"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <line
                          x1="0"
                          y1="27.5"
                          x2="100"
                          y2="0.5"
                          stroke="rgba(255, 252, 246, 0.72)"
                          strokeWidth="1.2"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom scroll cue */}
        <div className="hero-cue" ref={cueRef} aria-hidden="true">
          <span className="cue-dot" />
          <span>{t.hero.scrollCue}</span>
        </div>

        {/* 3px accent progress bar */}
        <div className="hero-progress-track" aria-hidden="true">
          <div className="hero-progress-bar" ref={progressBarRef} />
        </div>
      </div>
    </section>
  );
}
