import { useEffect, useState } from 'react';
import { SITE } from './config';
import { getCopy, type Lang } from './i18n';
import { Loader } from './components/Loader';
import { Header } from './components/Header';
import { FolderHero } from './components/FolderHero';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const THEME_STORAGE_KEY = 'minip-theme';

type ThemeMode = 'light' | 'dark';

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.dataset.theme;
    if (attr === 'dark' || attr === 'light') return attr;
  }
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') return stored;
  } catch {
    // Ignore storage access errors
  }
  return 'dark';
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [lang, setLang] = useState<Lang>('en');
  const [loaderActive, setLoaderActive] = useState(false);

  const t = getCopy(lang);
  const activePhoto = SITE.photo.trim();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'th' : 'en'));
  };

  return (
    <>
      <Loader lang={lang} onActiveChange={setLoaderActive} />

      <a href="#main-content" className="skip-link" inert={loaderActive}>
        {t.skipToContent}
      </a>

      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        lang={lang}
        onToggleLang={handleToggleLang}
        inert={loaderActive}
      />

      <main id="main-content" tabIndex={-1} inert={loaderActive}>
        <FolderHero lang={lang} photoSrc={activePhoto} />
        <ProjectsSection lang={lang} />
        <AboutSection lang={lang} />
        <ContactSection lang={lang} />
      </main>

      <div inert={loaderActive}>
        <Footer lang={lang} />
      </div>
    </>
  );
}

export default App;
