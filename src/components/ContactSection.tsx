import { useState, type FormEvent } from 'react';
import { Building2, Factory } from 'lucide-react';
import { BRAND, type Lang, type ProductItem } from '../data/siteData';
import { UI_COPY } from '../data/uiCopy';

export type InquiryType = 'sales' | 'lab' | 'careers' | 'feedback';

interface ContactSectionProps {
  lang: Lang;
  selectedProduct: ProductItem | null;
  onClearSelectedProduct: () => void;
  inquiryType: InquiryType;
  onChangeInquiryType: (type: InquiryType) => void;
}

export function ContactSection({
  lang,
  selectedProduct,
  onClearSelectedProduct,
  inquiryType,
  onChangeInquiryType,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const targetEmail = inquiryType === 'sales' ? BRAND.emailSales : BRAND.emailGeneral;

  const buildSummaryText = () => {
    const typeLabel =
      UI_COPY.contact.types.find((t) => t.value === inquiryType)?.label[lang] ?? inquiryType;
    return [
      `${UI_COPY.contact.fields.type[lang]}: ${typeLabel}`,
      `${UI_COPY.contact.fields.name[lang].replace(' *', '')}: ${name.trim()}`,
      company.trim() ? `${UI_COPY.contact.fields.company[lang]}: ${company.trim()}` : null,
      `${UI_COPY.contact.fields.email[lang].replace(' *', '')}: ${email.trim()}`,
      phone.trim() ? `${UI_COPY.contact.fields.phone[lang]}: ${phone.trim()}` : null,
      selectedProduct
        ? `${UI_COPY.contact.selectedPrefix[lang]} ${selectedProduct.name[lang]} (${selectedProduct.oemCodes.join(', ')})`
        : null,
      '',
      message.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join('\n');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCopied(false);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(
        lang === 'fa'
          ? 'لطفاً نام، ایمیل و شرح درخواست را تکمیل کنید.'
          : 'Please complete your name, email address, and inquiry details.',
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(
        lang === 'fa'
          ? 'نشانی ایمیل واردشده معتبر نیست.'
          : 'Please enter a valid email address.',
      );
      return;
    }

    setError(null);
    const typeLabel =
      UI_COPY.contact.types.find((t) => t.value === inquiryType)?.label[lang] ?? inquiryType;
    const subject = [
      BRAND.shortName[lang],
      typeLabel,
      selectedProduct ? selectedProduct.oemCodes[0] : null,
    ]
      .filter(Boolean)
      .join(' — ');
    setPreparedMailto(
      `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildSummaryText())}`,
    );
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="sec sec--soft" aria-labelledby="contact-heading">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="contact-heading" className="sec-head__title">
            {UI_COPY.contact.title[lang]}
          </h2>
          <p className="sec-head__lead">{UI_COPY.contact.lead[lang]}</p>
        </div>

        <div className="contact-grid">
          <div className="rfq-box">
            {selectedProduct && (
              <div className="rfq-selected">
                <div>
                  <span style={{ color: 'var(--ink-muted)', marginInlineEnd: '0.4rem' }}>
                    {UI_COPY.contact.selectedPrefix[lang]}
                  </span>
                  <strong>{selectedProduct.name[lang]}</strong>{' '}
                  <span className="tech-code" style={{ fontSize: '0.82rem', color: 'var(--accent-hover)' }}>
                    ({selectedProduct.oemCodes.join(' · ')})
                  </span>
                </div>
                <button
                  type="button"
                  className="rfq-selected__clear"
                  onClick={onClearSelectedProduct}
                >
                  {UI_COPY.contact.removeSelected[lang]}
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="field field--full">
                  <label htmlFor="inquiry-type" className="field__label">
                    {UI_COPY.contact.fields.type[lang]}
                  </label>
                  <select
                    id="inquiry-type"
                    className="field__select"
                    value={inquiryType}
                    onChange={(e) => {
                      onChangeInquiryType(e.target.value as InquiryType);
                      setPreparedMailto(null);
                    }}
                  >
                    {UI_COPY.contact.types.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="inquiry-name" className="field__label">
                    {UI_COPY.contact.fields.name[lang]}
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    className="field__input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                  />
                </div>

                <div className="field">
                  <label htmlFor="inquiry-company" className="field__label">
                    {UI_COPY.contact.fields.company[lang]}
                  </label>
                  <input
                    id="inquiry-company"
                    type="text"
                    className="field__input"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    autoComplete="organization"
                  />
                </div>

                <div className="field">
                  <label htmlFor="inquiry-email" className="field__label">
                    {UI_COPY.contact.fields.email[lang]}
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    dir="ltr"
                    className="field__input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                  />
                </div>

                <div className="field">
                  <label htmlFor="inquiry-phone" className="field__label">
                    {UI_COPY.contact.fields.phone[lang]}
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    dir="ltr"
                    className="field__input"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    autoComplete="tel"
                  />
                </div>

                <div className="field field--full">
                  <label htmlFor="inquiry-message" className="field__label">
                    {UI_COPY.contact.fields.message[lang]}
                  </label>
                  <textarea
                    id="inquiry-message"
                    required
                    className="field__textarea"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>
              </div>

              {error && (
                <p role="alert" style={{ margin: '1rem 0 0', color: '#b91c1c', fontSize: '0.88rem', fontWeight: 600 }}>
                  {error}
                </p>
              )}

              <div style={{ marginTop: '1.35rem' }}>
                <button type="submit" className="btn btn--primary">
                  {UI_COPY.contact.submit[lang]}
                </button>
              </div>

              <p className="form-notice">{UI_COPY.contact.formNote[lang]}</p>

              {preparedMailto && (
                <div className="form-feedback" role="status" aria-live="polite">
                  <strong style={{ display: 'block', marginBottom: '0.35rem' }}>
                    {UI_COPY.contact.successTitle[lang]}
                  </strong>
                  <p style={{ margin: '0 0 0.85rem' }}>{UI_COPY.contact.successBody[lang]}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                    <a className="btn btn--dark btn--sm" href={preparedMailto}>
                      {UI_COPY.contact.openMailto[lang]} ({targetEmail})
                    </a>
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={handleCopySummary}
                    >
                      {copied
                        ? lang === 'fa'
                          ? 'متن درخواست کپی شد'
                          : 'Inquiry copied'
                        : lang === 'fa'
                          ? 'کپی متن درخواست'
                          : 'Copy inquiry text'}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          <div className="campus-stack">
            <article className="campus-card">
              <div className="campus-card__head">
                <h3 className="campus-card__title">
                  <Building2 size={18} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                  <span>{BRAND.tehran.title[lang]}</span>
                </h3>
                <span className="campus-card__area">{BRAND.tehran.area[lang]}</span>
              </div>
              <p className="campus-card__addr">{BRAND.tehran.address[lang]}</p>
              <div className="campus-card__links">
                <span>
                  <span style={{ color: 'var(--ink-muted)', marginInlineEnd: '0.35rem' }}>
                    {UI_COPY.contact.postalLabel[lang]}
                  </span>
                  <span className="tech-code">{BRAND.tehran.postalCode}</span>
                </span>
              </div>
              <div className="campus-card__links">
                {BRAND.tehran.phones.map((ph) => (
                  <a key={ph} className="tech-code" href={`tel:${ph}`}>
                    {ph}
                  </a>
                ))}
              </div>
              <div className="campus-card__links">
                <a className="tech-code" href={`mailto:${BRAND.emailSales}`}>
                  {BRAND.emailSales}
                </a>
                <a className="tech-code" href={`mailto:${BRAND.emailGeneral}`}>
                  {BRAND.emailGeneral}
                </a>
              </div>
            </article>

            <article className="campus-card">
              <div className="campus-card__head">
                <h3 className="campus-card__title">
                  <Factory size={18} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                  <span>{BRAND.qom.title[lang]}</span>
                </h3>
                <span className="campus-card__area">{BRAND.qom.area[lang]}</span>
              </div>
              <p className="campus-card__addr">{BRAND.qom.address[lang]}</p>
              <div className="campus-card__links">
                {BRAND.qom.phones.map((ph) => (
                  <a key={ph} className="tech-code" href={`tel:${ph}`}>
                    {ph}
                  </a>
                ))}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
