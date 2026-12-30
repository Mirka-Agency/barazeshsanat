import { BRAND, CATEGORIES, type CategoryId, type Lang } from '../data/siteData';
import { UI_COPY } from '../data/uiCopy';

interface FooterProps {
  lang: Lang;
  onJumpToCategory: (cat: CategoryId) => void;
}

export function Footer({ lang, onJumpToCategory }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <a className="brand-mark" href="#top">
              <img
                className="brand-mark__img"
                src="./images/logo-white.png"
                alt={BRAND.name[lang]}
                width={46}
                height={30}
              />
              <span className="footer-brand__name">{BRAND.name[lang]}</span>
            </a>
            <p className="footer-brand__desc">
              {lang === 'fa'
                ? 'تأمین‌کننده تیراژ اول آینه‌های پیرامونی و داخلی، چراغ‌های خودرویی، فندک‌ها و قطعات برقی خودرو با استاندارد IATF 16949 و آزمایشگاه همکار ISO/IEC 17025 از سال ۱۳۷۵.'
                : 'Tier-1 OEM supplier of automotive mirrors, lighting systems, auxiliary power sockets, and cockpit switchgear under IATF 16949 and ISO/IEC 17025 since 1996.'}
            </p>
          </div>

          <div>
            <h3 className="footer-col__title">{UI_COPY.footer.sectionsTitle[lang]}</h3>
            <ul className="footer-col__list">
              <li><a href="#divisions">{UI_COPY.nav.divisions[lang]}</a></li>
              <li><a href="#products">{UI_COPY.nav.products[lang]}</a></li>
              <li><a href="#manufacturing">{UI_COPY.nav.engineering[lang]}</a></li>
              <li><a href="#lab">{UI_COPY.nav.lab[lang]}</a></li>
              <li><a href="#certificates">{UI_COPY.nav.certificates[lang]}</a></li>
              <li><a href="#heritage">{UI_COPY.nav.about[lang]}</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col__title">{UI_COPY.footer.productsTitle[lang]}</h3>
            <ul className="footer-col__list">
              {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                <li key={cat.id}>
                  <a href="#products" onClick={() => onJumpToCategory(cat.id)}>
                    {cat.label[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-col__title">{UI_COPY.footer.contactTitle[lang]}</h3>
            <ul className="footer-col__list">
              <li>
                <a className="tech-code" href={`mailto:${BRAND.emailSales}`}>
                  {BRAND.emailSales}
                </a>
              </li>
              <li>
                <a className="tech-code" href={`mailto:${BRAND.emailGeneral}`}>
                  {BRAND.emailGeneral}
                </a>
              </li>
              <li>
                <a className="tech-code" href={`tel:${BRAND.tehran.phones[0]}`}>
                  {BRAND.tehran.phones[0]}
                </a>
              </li>
              <li>
                <a className="tech-code" href={`tel:${BRAND.qom.phones[0]}`}>
                  {BRAND.qom.phones[0]}
                </a>
              </li>
              <li>
                <a href={BRAND.instagram} target="_blank" rel="noreferrer">
                  Instagram (@barazeshsanat)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{UI_COPY.footer.copyright[lang]}</span>

          <a
            className="mirka-credit"
            href="https://mirka.agency/"
            target="_blank"
            rel="noreferrer"
          >
            {lang === 'fa' ? '💎درخشان با میرکا' : '💎Brilliant with Mirka'}
          </a>
        </div>
      </div>
    </footer>
  );
}
