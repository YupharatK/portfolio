import { MouseEvent, useEffect, useState } from 'react';
import { getCopy, type Lang } from '../i18n';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  lang: Lang;
  onToggleLang: () => void;
  inert?: boolean;
}

function formatBangkokTime(date: Date): { label: string; iso: string } {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Bangkok',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const timeStr = formatter.format(date);
  return {
    label: `${timeStr} GMT+7`,
    iso: timeStr,
  };
}

export function Header({ theme, onToggleTheme, lang, onToggleLang, inert }: HeaderProps) {
  const [clock, setClock] = useState(() => formatBangkokTime(new Date()));
  const [isScrolled, setIsScrolled] = useState(false);
  const t = getCopy(lang);

  useEffect(() => {
    const update = () => setClock(formatBangkokTime(new Date()));
    update();

    const interval = window.setInterval(update, 15_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const updateScroll = () => {
      const scrolled = window.scrollY > 80;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    event.preventDefault();
    if (targetId === 'top') {
      window.history.pushState(null, '', '#top');
      window.scrollTo({ top: 0, behavior: 'auto' });
      const topEl = document.getElementById('top');
      topEl?.focus({ preventScroll: true });
      return;
    }

    const target = document.getElementById(targetId);
    if (!target) return;

    window.history.pushState(null, '', `#${targetId}`);
    target.scrollIntoView({ behavior: 'auto', block: 'start' });
    target.focus({ preventScroll: true });
  };

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`} inert={inert}>
      <a
        href="#top"
        className="header-brand"
        aria-label={t.header.brandBackToTop('YUPHARAT')}
        onClick={(e) => handleAnchorClick(e, 'top')}
      >
        <span className="header-name">YUPHARAT</span>
        <span className="header-role">{t.header.role}</span>
      </a>

      <time className="header-clock" dateTime={clock.iso}>
        <span className="sr-only">{t.header.clockPrefix}</span>
        {clock.label}
      </time>

      <nav className="header-nav" aria-label={t.header.navAriaLabel}>
        <a
          href="#work"
          className="nav-link"
          onClick={(e) => handleAnchorClick(e, 'work')}
        >
          {t.header.navWork}
        </a>
        <a
          href="#about"
          className="nav-link"
          onClick={(e) => handleAnchorClick(e, 'about')}
        >
          {t.header.navAbout}
        </a>
        <a
          href="#contact"
          className="nav-link"
          onClick={(e) => handleAnchorClick(e, 'contact')}
        >
          {t.header.navContact}
        </a>
        <button
          type="button"
          className="lang-toggle"
          onClick={onToggleLang}
          aria-label={t.header.langToggleAria}
        >
          <span className={`lang-opt${lang === 'en' ? ' is-active' : ''}`}>EN</span>
          <span className="lang-sep" aria-hidden="true">/</span>
          <span className={`lang-opt${lang === 'th' ? ' is-active' : ''}`}>TH</span>
        </button>
        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? t.header.themeToLightAria : t.header.themeToDarkAria}
          aria-pressed={theme === 'dark'}
        >
          {theme === 'dark' ? t.header.themeLight : t.header.themeDark}
        </button>
      </nav>
    </header>
  );
}
