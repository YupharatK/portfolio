import { useEffect, useRef, useState } from 'react';
import { SITE } from '../config';
import { getCopy, type Lang } from '../i18n';

type CopyStatus = 'idle' | 'copied' | 'fallback';
type CopyField = 'email' | 'phone';

interface ContactSectionProps {
  lang: Lang;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const t = getCopy(lang);
  const [copiedField, setCopiedField] = useState<CopyField | null>(null);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
  const [liveMessage, setLiveMessage] = useState('');
  const emailRef = useRef<HTMLSpanElement>(null);
  const phoneRef = useRef<HTMLSpanElement>(null);
  const timerRef = useRef<number | null>(null);
  const announceRafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      if (announceRafRef.current !== null) {
        window.cancelAnimationFrame(announceRafRef.current);
      }
    };
  }, []);

  const announce = (message: string) => {
    setLiveMessage('');
    if (announceRafRef.current !== null) {
      window.cancelAnimationFrame(announceRafRef.current);
    }
    announceRafRef.current = window.requestAnimationFrame(() => {
      setLiveMessage(message);
    });
  };

  const setTransientStatus = (
    field: CopyField,
    status: Exclude<CopyStatus, 'idle'>,
    message: string,
  ) => {
    setCopiedField(field);
    setCopyStatus(status);
    announce(message);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopiedField(null);
      setCopyStatus('idle');
    }, 2200);
  };

  const selectNodeText = (node: HTMLSpanElement | null) => {
    if (!node) return;
    const selection = window.getSelection();
    if (!selection) return;
    const range = document.createRange();
    range.selectNodeContents(node);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  const handleCopy = async (field: CopyField, value: string, node: HTMLSpanElement | null) => {
    const label = field === 'email' ? t.contact.emailFieldName : t.contact.phoneFieldName;
    try {
      await navigator.clipboard.writeText(value);
      setTransientStatus(field, 'copied', t.contact.copiedAnnouncement(label));
      return;
    } catch {
      selectNodeText(node);
      try {
        if (document.execCommand('copy')) {
          setTransientStatus(field, 'copied', t.contact.copiedAnnouncement(label));
          return;
        }
      } catch {
        // Fall through to manual copy prompt
      }
    }

    setTransientStatus(
      field,
      'fallback',
      t.contact.fallbackAnnouncement(label),
    );
  };

  const socials = [
    { label: 'GitHub', url: SITE.github },
    { label: 'LinkedIn', url: SITE.linkedin },
    { label: 'Instagram', url: SITE.instagram },
  ].filter((item) => Boolean(item.url && item.url.trim()));

  const getButtonLabel = (field: CopyField, idleLabel: string) => {
    if (copiedField !== field) return idleLabel;
    if (copyStatus === 'copied') return t.contact.copied;
    if (copyStatus === 'fallback') return t.contact.copyFallback;
    return idleLabel;
  };

  return (
    <section id="contact" className="editorial-section" aria-labelledby="contact-heading" tabIndex={-1}>
      <div className="content-wrap">
        <div className="section-header-row">
          <span className="mono-label">{t.contact.sectionLabel}</span>
          <span className="mono-label">{t.contact.availability}</span>
        </div>

        <h2 id="contact-heading" className="contact-heading">
          {t.contact.heading}
        </h2>

        <div className="contact-channels">
          <div className="contact-email-row">
            <span className="contact-email-text" ref={emailRef}>
              {SITE.email}
            </span>
            <button
              type="button"
              className={`copy-pill${copiedField === 'email' && copyStatus === 'copied' ? ' is-copied' : ''}`}
              onClick={() => handleCopy('email', SITE.email, emailRef.current)}
            >
              {getButtonLabel('email', t.contact.copyEmail)}
            </button>
          </div>

          {SITE.phone.trim() && (
            <div className="contact-phone-row">
              <span className="contact-phone-text" ref={phoneRef}>
                {SITE.phone}
              </span>
              <button
                type="button"
                className={`copy-pill${copiedField === 'phone' && copyStatus === 'copied' ? ' is-copied' : ''}`}
                onClick={() => handleCopy('phone', SITE.phone, phoneRef.current)}
              >
                {getButtonLabel('phone', t.contact.copyPhone)}
              </button>
            </div>
          )}

          <span className="sr-only" aria-live="polite" role="status">
            {liveMessage}
          </span>
        </div>

        {socials.length > 0 && (
          <nav className="social-links" aria-label={t.contact.socialsAriaLabel}>
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                className="social-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.label}
                <span className="sr-only">{t.contact.opensInNewTab}</span>
              </a>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}
