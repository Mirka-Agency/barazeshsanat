import { useEffect, useRef, useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, Cpu, Eye, Lightbulb, Zap } from 'lucide-react';
import {
  CATEGORIES,
  PARTNERS,
  PROCESS_STAGES,
  PRODUCTS,
  type CategoryId,
  type Lang,
  type ProductItem,
} from '../../data/siteData';
import { UI_COPY } from '../../data/uiCopy';
import { Header } from '../Header';
import { HeroOpticalAnimation } from '../HeroOpticalAnimation';
import { OemExplorer } from '../OemExplorer';
import { CertsBand, HeritageBand, LabBand } from '../SharedSections';
import { ContactSection, type InquiryType } from '../ContactSection';
import { Footer } from '../Footer';

export interface MainTemplateProps {
  lang: Lang;
  onToggleLang: () => void;
  activeCategory: CategoryId;
  selectedProductId: string;
  onSelectCategory: (cat: CategoryId) => void;
  onSelectProduct: (id: string) => void;
  onJumpToDivision: (cat: CategoryId) => void;
  onInquireProduct: (product: ProductItem) => void;
  onRequestLabTesting: () => void;
  inquiryProduct: ProductItem | null;
  onClearInquiryProduct: () => void;
  inquiryType: InquiryType;
  onChangeInquiryType: (type: InquiryType) => void;
}

interface AtelierDivisionItem {
  id: Exclude<CategoryId, 'all'>;
  icon: typeof Lightbulb;
  mediaType: 'video' | 'image';
  mediaSrc: string;
  poster?: string;
  processTag: { fa: string; en: string };
  standardTag: string;
  platforms: { fa: string; en: string };
}

const ATELIER_DIVISIONS: AtelierDivisionItem[] = [
  {
    id: 'light',
    icon: Lightbulb,
    mediaType: 'video',
    mediaSrc: './video/headlamp-focus.mp4',
    poster: './images/generated/poster-headlamp.jpg',
    processTag: { fa: 'تزریق BMC + متالایزینگ آلومینیوم خلاء + لاک UV', en: 'BMC Injection + Vacuum Aluminum + UV Coat' },
    standardTag: 'IATF 16949 · ECE Photometric',
    platforms: { fa: 'دنا پلاس · ساینا · کوئیک · شاهین', en: 'Dena Plus · Saina · Quick · Shahin' },
  },
  {
    id: 'mirror',
    icon: Eye,
    mediaType: 'video',
    mediaSrc: './video/mirror-focus.mp4',
    poster: './images/generated/poster-mirror.jpg',
    processTag: { fa: 'لنز کروم تحت خلاء + پاشش رنگ خودرویی + تست شوک حرارتی', en: 'Vacuum Chrome Lens + Paint Line + Thermal Test' },
    standardTag: 'ISO/IEC 17025 · ECE R46',
    platforms: { fa: 'دنا پلاس · شاهین · پژو ۲۰۷ · رنو L90 · آگورا', en: 'Dena Plus · Shahin · 207 · L90 · Agoura Bus' },
  },
  {
    id: 'epart',
    icon: Cpu,
    mediaType: 'video',
    mediaSrc: './video/electronics-focus.mp4',
    poster: './images/generated/poster-electronics.jpg',
    processTag: { fa: 'مونتاژ برد SMD + حکاکی لیزری علائم + آزمون ۱۰۰٪ خط تولید', en: 'SMD PCB Assembly + Laser Etching + 100% EOL Test' },
    standardTag: 'IATF 16949 · 50k Cycles',
    platforms: { fa: 'ساینا S/G · کوئیک · پژو ۲۰۶ · شاهین · نیسان', en: 'Saina S/G · Quick · 206 · Shahin · Zamyad' },
  },
  {
    id: 'lighter',
    icon: Zap,
    mediaType: 'video',
    mediaSrc: './video/tooling-focus.mp4',
    poster: './images/generated/poster-tooling.jpg',
    processTag: { fa: 'پرسکاری دقیق فلزی + المنت بی‌متال نسوز + مونتاژ رباتیک', en: 'Precision Metal Stamping + Flame-Retardant Assembly' },
    standardTag: 'SAPCO & Sazeh Gostar OEM',
    platforms: { fa: 'پژو ۴۰۵ / ۲۰۶ / پارس · پراید · مزدا · کارا', en: 'Peugeot 405 / 206 / Pars · Pride · Mazda Pickup' },
  },
];

export function AtelierTemplate(props: MainTemplateProps) {
  const { lang } = props;
  const [activeDivisionId, setActiveDivisionId] = useState<Exclude<CategoryId, 'all'>>('light');
  const [activeStageId, setActiveStageId] = useState(PROCESS_STAGES[0].id);
  const divisionVideoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const ArrowIcon = lang === 'fa' ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    for (const item of ATELIER_DIVISIONS) {
      const video = divisionVideoRefs.current[item.id];
      if (!video) continue;
      if (item.id === activeDivisionId) {
        if (video.readyState >= 1) {
          video.currentTime = 0;
        }
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }
  }, [activeDivisionId]);

  const activeDivision =
    ATELIER_DIVISIONS.find((d) => d.id === activeDivisionId) ?? ATELIER_DIVISIONS[0];
  const activeDivisionCat =
    CATEGORIES.find((c) => c.id === activeDivision.id) ?? CATEGORIES[1];
  const activeDivisionCount = PRODUCTS.filter((p) => p.category === activeDivision.id).length;
  const activeStage = PROCESS_STAGES.find((s) => s.id === activeStageId) ?? PROCESS_STAGES[0];

  return (
    <>
      <Header lang={lang} variant="pill" onToggleLang={props.onToggleLang} />

      <main id="main-content">
        {/* 1. DAYLIGHT OPTICAL ATELIER HERO WITH INTERACTIVE HOTSPOTS */}
        <section id="top" className="atelier-hero" aria-labelledby="hero-heading">
          <div className="wrap atelier-hero__grid">
            <div className="atelier-hero__copy">
              <h1 id="hero-heading" className="atelier-hero__title">
                {UI_COPY.hero.titleTop[lang]}
                <span>{UI_COPY.hero.titleAccent[lang]}</span>
              </h1>
              <p className="atelier-hero__lead">{UI_COPY.hero.lead[lang]}</p>
              <div className="atelier-hero__actions">
                <a className="btn btn--primary" href="#products">
                  {UI_COPY.hero.primaryCta[lang]}
                </a>
                <a className="btn btn--outline" href="#contact">
                  {UI_COPY.hero.secondaryCta[lang]}
                </a>
              </div>
              <p className="atelier-hero__proof">
                {lang === 'fa'
                  ? '۳۰ سال تأمین تیراژ اول · +۶۰۰ متخصص · مجتمع ۱.۵ هکتاری شکوهیه قم · IATF 16949 و ISO 17025'
                  : '30 Years Tier-1 Supply · 600+ Specialists · 1.5-Ha Qom Campus · IATF 16949 & ISO/IEC 17025'}
              </p>
            </div>

            <HeroOpticalAnimation lang={lang} onJumpToDivision={props.onJumpToDivision} />
          </div>
        </section>

        {/* 2. INFINITE OEM AUTOMAKER MARQUEE */}
        <section className="marquee-band" aria-labelledby="partners-heading">
          <h2 id="partners-heading" className="marquee-band__label">
            {UI_COPY.partners.title[lang]}
          </h2>
          <div className="marquee-viewport">
            <div className="marquee-track">
              {PARTNERS.map((p) => (
                <div key={p.id} className="marquee-pill">
                  <img src={p.logo} alt={p.name[lang]} loading="lazy" />
                  <span>{p.name[lang]}</span>
                </div>
              ))}
              {PARTNERS.map((p) => (
                <div key={`${p.id}-dup`} className="marquee-pill marquee-dup" aria-hidden="true">
                  <img src={p.logo} alt="" loading="lazy" />
                  <span>{p.name[lang]}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. INTERACTIVE ARCHITECTURAL DIVISION SPOTLIGHT (COHESIVE STUDIO MEDIA) */}
        <section id="divisions" className="sec" aria-labelledby="divisions-heading">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="divisions-heading" className="sec-head__title">
                {UI_COPY.divisions.title[lang]}
              </h2>
              <p className="sec-head__lead">{UI_COPY.divisions.lead[lang]}</p>
            </div>

            <div className="division-spotlight">
              <div
                className="division-rail"
                role="tablist"
                aria-label={UI_COPY.divisions.title[lang]}
              >
                {ATELIER_DIVISIONS.map((item) => {
                  const cat = CATEGORIES.find((c) => c.id === item.id);
                  const count = PRODUCTS.filter((p) => p.category === item.id).length;
                  if (!cat) return null;
                  const Icon = item.icon;
                  const isActive = item.id === activeDivision.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`division-rail__item${isActive ? ' is-active' : ''}`}
                      onClick={() => setActiveDivisionId(item.id)}
                    >
                      <span className="division-rail__icon" aria-hidden="true">
                        <Icon size={19} />
                      </span>
                      <span className="division-rail__text">
                        <span className="division-rail__head">
                          <span className="division-rail__title">{cat.label[lang]}</span>
                          <span className="division-rail__count tabular">
                            {lang === 'fa' ? `${count} محصول` : `${count} SKUs`}
                          </span>
                        </span>
                        <span className="division-rail__desc">{cat.description[lang]}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="division-preview" role="tabpanel" aria-live="polite">
                <div className="division-preview__media">
                  {ATELIER_DIVISIONS.map((item) => {
                    const isActive = item.id === activeDivision.id;
                    return (
                      <video
                        key={item.id}
                        ref={(el) => {
                          divisionVideoRefs.current[item.id] = el;
                        }}
                        className={`division-preview__asset${isActive ? ' is-active' : ''}`}
                        src={item.mediaSrc}
                        poster={item.poster}
                        preload="auto"
                        autoPlay={isActive}
                        loop
                        muted
                        playsInline
                        aria-hidden={!isActive}
                      />
                    );
                  })}
                </div>

                <div className="division-preview__footer">
                  <div className="division-preview__specs">
                    <div className="division-preview__meta-row">
                      <span className="division-preview__badge tech-code">
                        {activeDivision.standardTag}
                      </span>
                      <span className="division-preview__count tabular">
                        {lang === 'fa'
                          ? `${activeDivisionCount} قطعه در کاتالوگ فنی`
                          : `${activeDivisionCount} OEM components`}
                      </span>
                    </div>
                    <h3 className="division-preview__title">{activeDivisionCat.label[lang]}</h3>
                    <p className="division-preview__desc">{activeDivisionCat.description[lang]}</p>
                    <p className="division-preview__process">{activeDivision.processTag[lang]}</p>
                    <p className="division-preview__platforms">{activeDivision.platforms[lang]}</p>
                  </div>

                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={() => props.onJumpToDivision(activeDivision.id)}
                  >
                    <span>{UI_COPY.divisions.action[lang]}</span>
                    <ArrowIcon size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. INTERACTIVE OEM COMPONENT EXPLORER (VISUAL CARDS + STICKY DATASHEET) */}
        <section id="products" className="sec sec--soft" aria-labelledby="catalog-heading">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="catalog-heading" className="sec-head__title">
                {UI_COPY.catalog.title[lang]}
              </h2>
              <p className="sec-head__lead">{UI_COPY.catalog.lead[lang]}</p>
            </div>

            <OemExplorer
              lang={lang}
              variant="cards"
              activeCategory={props.activeCategory}
              selectedProductId={props.selectedProductId}
              onSelectCategory={props.onSelectCategory}
              onSelectProduct={props.onSelectProduct}
              onInquireProduct={props.onInquireProduct}
            />
          </div>
        </section>

        {/* 5. ROUNDED MIDNIGHT-SAPPHIRE INSET MANUFACTURING THEATER */}
        <section id="manufacturing" className="sec" aria-labelledby="manufacturing-heading">
          <div className="wrap">
            <div className="dark-island">
              <div className="sec-head">
                <h2 id="manufacturing-heading" className="sec-head__title">
                  {UI_COPY.engineering.title[lang]}
                </h2>
                <p className="sec-head__lead">{UI_COPY.engineering.lead[lang]}</p>
              </div>

              <div className="theater-grid">
                <div className="theater-steps" role="group">
                  {PROCESS_STAGES.map((stage) => {
                    const isActive = stage.id === activeStage.id;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        className={`theater-step${isActive ? ' is-active' : ''}`}
                        aria-pressed={isActive}
                        onClick={() => setActiveStageId(stage.id)}
                      >
                        <div className="theater-step__top">
                          <h3 className="theater-step__title">{stage.title[lang]}</h3>
                          <span className="theater-step__sub tech-code">{stage.code}</span>
                        </div>
                        <p className="theater-step__desc">{stage.description[lang]}</p>
                      </button>
                    );
                  })}
                </div>

                <div className="theater-visual">
                  <figure className="theater-frame">
                    <div className="theater-frame__media">
                      {PROCESS_STAGES.map((stage) => (
                        <img
                          key={stage.id}
                          src={stage.image}
                          alt={stage.caption[lang]}
                          className={`theater-frame__img${stage.id === activeStage.id ? ' is-active' : ''}`}
                          loading="lazy"
                        />
                      ))}
                    </div>
                    <dl className="theater-frame__specs" style={{ margin: 0 }}>
                      {activeStage.specs.map((spec) => (
                        <div key={spec.label.en}>
                          <dt className="theater-frame__spec-lbl">{spec.label[lang]}</dt>
                          <dd className="theater-frame__spec-val" style={{ margin: 0 }}>
                            {spec.value[lang]}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. ISO/IEC 17025 LAB + LIVE OPTICAL RAY SIMULATOR */}
        <LabBand lang={lang} onRequestLabTesting={props.onRequestLabTesting} />

        {/* 7. CERTIFICATIONS GALLERY */}
        <CertsBand lang={lang} />

        {/* 8. HERITAGE & CEO VISION */}
        <HeritageBand lang={lang} />

        {/* 9. B2B RFQ WORKBENCH & DUAL CAMPUS DIRECTORY */}
        <ContactSection
          lang={lang}
          selectedProduct={props.inquiryProduct}
          onClearSelectedProduct={props.onClearInquiryProduct}
          inquiryType={props.inquiryType}
          onChangeInquiryType={props.onChangeInquiryType}
        />
      </main>

      <Footer lang={lang} onJumpToCategory={props.onJumpToDivision} />
    </>
  );
}
