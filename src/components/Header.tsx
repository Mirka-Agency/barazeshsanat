import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, type Lang } from '../data/siteData';
import { UI_COPY } from '../data/uiCopy';

interface HeaderProps {
  lang: Lang;
  variant: 'pill' | 'bar';
  onToggleLang: () => void;
}

const NAV_ITEMS = [
  { href: '#divisions', key: 'divisions' as const },
  { href: '#products', key: 'products' as const },
  { href: '#manufacturing', key: 'engineering' as const },
  { href: '#lab', key: 'lab' as const },
  { href: '#certificates', key: 'certificates' as const },
];

export function Header({ lang, variant, onToggleLang }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerMounted, setDrawerMounted] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (menuOpen) {
      setDrawerMounted(true);
      let raf2 = 0;
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => setDrawerVisible(true));
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        window.cancelAnimationFrame(raf2);
      };
    }

    setDrawerVisible(false);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setDrawerMounted(false), reduced ? 0 : 210);
    return () => window.clearTimeout(timer);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const closeDrawer = () => {
    setMenuOpen(false);
    toggleBtnRef.current?.focus();
  };

  const innerContent = (
    <>
      <a className="brand-mark" href="#top" rel="home">
        <img
          className="brand-mark__img"
          src="./images/logo-color.png"
          alt={BRAND.name[lang]}
          width={38}
          height={30}
        />
        <span className="brand-mark__name">{BRAND.shortName[lang]}</span>
      </a>

      <nav className="nav-links" aria-label={lang === 'fa' ? 'فهرست اصلی' : 'Primary navigation'}>
        {NAV_ITEMS.map((item) => (
          <a key={item.href} className="nav-links__a" href={item.href}>
            {UI_COPY.nav[item.key][lang]}
          </a>
        ))}
      </nav>

      <div className="hdr-actions">
        <button
          type="button"
          className="lang-btn"
          onClick={onToggleLang}
          aria-label={lang === 'fa' ? 'Switch language to English' : 'تغییر زبان به فارسی'}
        >
          {lang === 'fa' ? 'EN' : 'فا'}
        </button>

        <a className="btn btn--primary btn--sm hdr-cta-hide" href="#contact">
          {UI_COPY.nav.cta[lang]}
        </a>

        <button
          ref={toggleBtnRef}
          type="button"
          className="menu-btn"
          aria-label={UI_COPY.nav.openMenu[lang]}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={19} aria-hidden="true" />
        </button>
      </div>
    </>
  );

  return (
    <>
      <a className="skip-link" href="#main-content">
        {UI_COPY.skipToContent[lang]}
      </a>

      {variant === 'pill' ? (
        <header className="hdr-wrap">
          <div className="wrap">
            <div className="hdr-pill">{innerContent}</div>
          </div>
        </header>
      ) : (
        <header className="hdr-bar">
          <div className="wrap hdr-bar__inner">{innerContent}</div>
        </header>
      )}

      {drawerMounted && (
        <div
          id="mobile-nav-drawer"
          className={`mobile-drawer${drawerVisible ? ' is-open' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'fa' ? 'فهرست ناوبری موبایل' : 'Mobile navigation'}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDrawer();
          }}
        >
          <div className="mobile-drawer__panel">
            <div className="mobile-drawer__top">
              <a className="brand-mark" href="#top" onClick={() => setMenuOpen(false)}>
                <img
                  className="brand-mark__img"
                  src="./images/logo-color.png"
                  alt={BRAND.name[lang]}
                  width={36}
                  height={28}
                />
                <span className="brand-mark__name">{BRAND.shortName[lang]}</span>
              </a>

              <button
                ref={closeBtnRef}
                type="button"
                className="modal-card__close"
                aria-label={UI_COPY.nav.closeMenu[lang]}
                onClick={closeDrawer}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <nav className="mobile-drawer__nav" aria-label={lang === 'fa' ? 'لینک‌های سریع' : 'Quick links'}>
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  className="mobile-drawer__link"
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {UI_COPY.nav[item.key][lang]}
                </a>
              ))}
              <a className="mobile-drawer__link" href="#heritage" onClick={() => setMenuOpen(false)}>
                {UI_COPY.nav.about[lang]}
              </a>
              <a className="mobile-drawer__link" href="#contact" onClick={() => setMenuOpen(false)}>
                {UI_COPY.nav.contact[lang]}
              </a>
            </nav>

            <a className="btn btn--primary btn--full" href="#contact" onClick={() => setMenuOpen(false)}>
              {UI_COPY.nav.cta[lang]}
            </a>

            <div className="mobile-drawer__foot">
              <a className="tech-code" href={`mailto:${BRAND.emailSales}`}>
                {BRAND.emailSales}
              </a>
              <a className="tech-code" href={`tel:${BRAND.tehran.phones[0]}`}>
                {BRAND.tehran.phones[0]}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
