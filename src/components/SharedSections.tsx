import { useRef, useState } from 'react';
import { Award, CheckCircle2, ShieldCheck } from 'lucide-react';
import {
  BRAND,
  CERTIFICATES,
  LAB_TESTS,
  QUALITY_PILLARS,
  type CertificateItem,
  type Lang,
} from '../data/siteData';
import { UI_COPY } from '../data/uiCopy';
import { InteractiveOpticsLab } from './InteractiveOpticsLab';
import { CertificateModal } from './CertificateModal';

interface LabBandProps {
  lang: Lang;
  onRequestLabTesting: () => void;
}

export function LabBand({ lang, onRequestLabTesting }: LabBandProps) {
  return (
    <section id="lab" className="sec sec--pure" aria-labelledby="lab-heading">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="lab-heading" className="sec-head__title">
            {UI_COPY.lab.title[lang]}
          </h2>
          <p className="sec-head__lead">{UI_COPY.lab.lead[lang]}</p>
        </div>

        <div className="lab-top">
          <div className="lab-collage">
            <figure className="lab-collage__main">
              <img src="./images/lab-1.jpg" alt={UI_COPY.lab.mainCaption[lang]} loading="lazy" />
              <figcaption className="lab-collage__cap">{UI_COPY.lab.mainCaption[lang]}</figcaption>
            </figure>

            <figure className="lab-collage__inset">
              <img src="./images/lab-2.jpg" alt={UI_COPY.lab.insetCaption[lang]} loading="lazy" />
              <figcaption className="lab-collage__cap">{UI_COPY.lab.insetCaption[lang]}</figcaption>
            </figure>
          </div>

          <ul className="lab-protocols">
            {LAB_TESTS.map((test) => (
              <li key={test.title.en} className="lab-protocol">
                <h3 className="lab-protocol__title">{test.title[lang]}</h3>
                <p className="lab-protocol__detail">{test.detail[lang]}</p>
              </li>
            ))}
          </ul>
        </div>

        <InteractiveOpticsLab lang={lang} onRequestLabTesting={onRequestLabTesting} />
      </div>
    </section>
  );
}

interface CertsBandProps {
  lang: Lang;
}

export function CertsBand({ lang }: CertsBandProps) {
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleClose = () => {
    setActiveCert(null);
    triggerRef.current?.focus();
  };

  return (
    <section id="certificates" className="sec sec--soft" aria-labelledby="certificates-heading">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="certificates-heading" className="sec-head__title">
            {UI_COPY.certificates.title[lang]}
          </h2>
          <p className="sec-head__lead">{UI_COPY.certificates.lead[lang]}</p>
        </div>

        <div className="cert-grid" role="list">
          {CERTIFICATES.map((cert) => (
            <button
              key={cert.id}
              type="button"
              role="listitem"
              className="cert-tile"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setActiveCert(cert);
              }}
              aria-label={`${cert.title[lang]} — ${UI_COPY.certificates.inspectHint[lang]}`}
            >
              <div className="cert-tile__surface">
                <div className="cert-tile__paper">
                  <img src={cert.image} alt={cert.title[lang]} loading="lazy" />
                </div>
                <div className="cert-tile__body">
                  <span className="cert-tile__code tech-code">{cert.code}</span>
                  <h3 className="cert-tile__title">{cert.title[lang]}</h3>
                  <p className="cert-tile__issuer">{cert.issuer[lang]}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <CertificateModal lang={lang} certificate={activeCert} onClose={handleClose} />
    </section>
  );
}

interface HeritageBandProps {
  lang: Lang;
}

const PILLAR_ICONS = [ShieldCheck, CheckCircle2, Award];

export function HeritageBand({ lang }: HeritageBandProps) {
  return (
    <section id="heritage" className="sec sec--pure" aria-labelledby="heritage-heading">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="heritage-heading" className="sec-head__title">
            {UI_COPY.heritage.title[lang]}
          </h2>
          <p className="sec-head__lead">{UI_COPY.heritage.lead[lang]}</p>
        </div>

        <div className="heritage-card">
          <blockquote className="ceo-quote">
            <p className="ceo-quote__text">{UI_COPY.heritage.quote[lang]}</p>
            <footer className="ceo-quote__author">
              <span className="ceo-quote__name">{BRAND.ceo[lang]}</span>
              <span className="ceo-quote__role">{BRAND.ceoRole[lang]}</span>
            </footer>
          </blockquote>

          <div className="commitment-list">
            {QUALITY_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div key={pillar.title.en} className="commitment-item">
                  <span className="commitment-item__icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <div>
                    <h3 className="commitment-item__title">{pillar.title[lang]}</h3>
                    <p className="commitment-item__detail">{pillar.detail[lang]}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
