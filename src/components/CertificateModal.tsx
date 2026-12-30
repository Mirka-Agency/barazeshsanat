import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { type CertificateItem, type Lang } from '../data/siteData';
import { UI_COPY } from '../data/uiCopy';

interface CertificateModalProps {
  lang: Lang;
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({ lang, certificate, onClose }: CertificateModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [renderedCert, setRenderedCert] = useState<CertificateItem | null>(certificate);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (certificate) {
      setRenderedCert(certificate);
      let raf2 = 0;
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => setIsVisible(true));
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        window.cancelAnimationFrame(raf2);
      };
    }

    setIsVisible(false);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setRenderedCert(null), reduced ? 0 : 210);
    return () => window.clearTimeout(timer);
  }, [certificate]);

  useEffect(() => {
    if (!certificate) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certificate, onClose]);

  if (!renderedCert) return null;

  return (
    <div
      className={`modal-backdrop${isVisible ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <div className="modal-card__media">
          <img src={renderedCert.image} alt={renderedCert.title[lang]} />
        </div>

        <div className="modal-card__info">
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-card__close"
            aria-label={UI_COPY.certificates.closeModal[lang]}
            onClick={onClose}
          >
            <X size={18} aria-hidden="true" />
          </button>

          <span className="cert-modal__code tech-code">{renderedCert.code}</span>
          <h3 id="cert-modal-title" className="cert-modal__title">
            {renderedCert.title[lang]}
          </h3>
          <p className="cert-modal__scope">{renderedCert.scope[lang]}</p>

          <div className="cert-modal__issuer">
            <span className="cert-modal__issuer-label">
              {lang === 'fa' ? 'مرجع صادرکننده' : 'Issuing Authority'}
            </span>
            <span className="cert-modal__issuer-val">{renderedCert.issuer[lang]}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
