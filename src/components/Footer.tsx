import { getCopy, getLocalizedInfo, type Lang } from '../i18n';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  const t = getCopy(lang);
  const info = getLocalizedInfo(lang);

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'auto',
    });

    const topEl = document.getElementById('top');
    if (topEl) {
      topEl.focus({ preventScroll: true });
    }
  };

  return (
    <footer className="site-footer">
      <div className="content-wrap footer-inner">
        <span className="footer-copy">
          {t.footer.copyright(info.name, info.nickname)}
        </span>
        <button type="button" className="back-to-top" onClick={handleBackToTop}>
          {t.footer.backToTop}
        </button>
      </div>
    </footer>
  );
}
