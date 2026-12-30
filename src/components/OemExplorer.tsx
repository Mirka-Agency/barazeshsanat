import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Copy, Search, X } from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  type CategoryId,
  type Lang,
  type ProductItem,
} from '../data/siteData';
import { UI_COPY } from '../data/uiCopy';

export type ExplorerVariant = 'cards' | 'filmstrip' | 'matrix';

interface OemExplorerProps {
  lang: Lang;
  variant: ExplorerVariant;
  activeCategory: CategoryId;
  selectedProductId: string;
  onSelectCategory: (cat: CategoryId) => void;
  onSelectProduct: (id: string) => void;
  onInquireProduct: (product: ProductItem) => void;
}

type PlatformId = 'all' | 'dena' | 'shahin' | 'saina-quick' | 'peugeot' | 'l90' | 'commercial';

const PLATFORMS: Array<{
  id: PlatformId;
  label: { fa: string; en: string };
  match: (p: ProductItem) => boolean;
}> = [
  { id: 'all', label: { fa: 'همه خودروها', en: 'All Platforms' }, match: () => true },
  {
    id: 'dena',
    label: { fa: 'دنا پلاس', en: 'Dena Plus' },
    match: (p) => p.vehicle.en.toLowerCase().includes('dena'),
  },
  {
    id: 'shahin',
    label: { fa: 'شاهین', en: 'Shahin' },
    match: (p) => p.vehicle.en.toLowerCase().includes('shahin'),
  },
  {
    id: 'saina-quick',
    label: { fa: 'ساینا و کوئیک', en: 'Saina & Quick' },
    match: (p) =>
      p.vehicle.en.toLowerCase().includes('saina') ||
      p.vehicle.en.toLowerCase().includes('quick'),
  },
  {
    id: 'peugeot',
    label: { fa: 'پژو ۲۰۶ / ۲۰۷ / ۴۰۵', en: 'Peugeot Series' },
    match: (p) =>
      p.vehicle.en.toLowerCase().includes('peugeot') ||
      p.vehicle.en.toLowerCase().includes('405'),
  },
  {
    id: 'l90',
    label: { fa: 'رنو L90 و پراید', en: 'L90 & Pride' },
    match: (p) =>
      p.vehicle.en.toLowerCase().includes('l90') ||
      p.vehicle.en.toLowerCase().includes('pride'),
  },
  {
    id: 'commercial',
    label: { fa: 'تجاری و وانت', en: 'Commercial & Pickups' },
    match: (p) =>
      p.vehicle.en.toLowerCase().includes('bus') ||
      p.vehicle.en.toLowerCase().includes('pickup'),
  },
];

export function OemExplorer({
  lang,
  variant,
  activeCategory,
  selectedProductId,
  onSelectCategory,
  onSelectProduct,
  onInquireProduct,
}: OemExplorerProps) {
  const [platform, setPlatform] = useState<PlatformId>('all');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [mobileSheetMounted, setMobileSheetMounted] = useState(false);
  const [mobileSheetVisible, setMobileSheetVisible] = useState(false);

  const closeSheetBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const ChevronIcon = lang === 'fa' ? ChevronLeft : ChevronRight;

  useEffect(() => {
    if (mobileSheetOpen) {
      setMobileSheetMounted(true);
      let raf2 = 0;
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => setMobileSheetVisible(true));
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        window.cancelAnimationFrame(raf2);
      };
    }

    setMobileSheetVisible(false);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setMobileSheetMounted(false), reduced ? 0 : 210);
    return () => window.clearTimeout(timer);
  }, [mobileSheetOpen]);

  useEffect(() => {
    if (!mobileSheetOpen) return;
    closeSheetBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileSheetOpen(false);
        lastTriggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileSheetOpen]);

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId, number> = {
      all: PRODUCTS.length,
      mirror: 0,
      light: 0,
      epart: 0,
      lighter: 0,
    };
    for (const p of PRODUCTS) counts[p.category] += 1;
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const platformFilter = PLATFORMS.find((pl) => pl.id === platform) ?? PLATFORMS[0];
    const q = query.trim().toLowerCase();

    return PRODUCTS.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (!platformFilter.match(p)) return false;
      if (!q) return true;
      const haystack = [
        p.name.fa,
        p.name.en,
        p.vehicle.fa,
        p.vehicle.en,
        p.process.fa,
        p.process.en,
        p.standard,
        ...p.oemCodes,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, platform, query]);

  const limit = variant === 'matrix' ? 8 : 6;
  const isTruncated =
    activeCategory === 'all' &&
    platform === 'all' &&
    !query.trim() &&
    !expanded &&
    filteredProducts.length > limit;

  const visibleItems = isTruncated ? filteredProducts.slice(0, limit) : filteredProducts;

  const inspectedProduct = useMemo(() => {
    const inFiltered = filteredProducts.find((p) => p.id === selectedProductId);
    if (inFiltered) return inFiltered;
    return filteredProducts[0] ?? PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0];
  }, [filteredProducts, selectedProductId]);

  const handleReset = () => {
    setQuery('');
    setPlatform('all');
    setExpanded(false);
    onSelectCategory('all');
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode((curr) => (curr === code ? null : curr)), 1600);
    } catch {
      setCopiedCode(null);
    }
  };

  const handleSelectItem = (productId: string, trigger: HTMLButtonElement) => {
    onSelectProduct(productId);
    lastTriggerRef.current = trigger;
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setMobileSheetOpen(true);
    }
  };

  const handleInquireFromSheet = (product: ProductItem) => {
    setMobileSheetOpen(false);
    onInquireProduct(product);
  };

  const renderDatasheetContent = (isModal = false) => (
    <>
      <div
        className={`oem-sheet__stage${
          inspectedProduct.imageMode === 'photo' ? ' oem-sheet__stage--photo' : ''
        }`}
      >
        <img src={inspectedProduct.image} alt={inspectedProduct.name[lang]} />
        {isModal && (
          <button
            ref={closeSheetBtnRef}
            type="button"
            className="oem-sheet__close"
            aria-label={lang === 'fa' ? 'بستن مشخصات فنی' : 'Close technical datasheet'}
            onClick={() => {
              setMobileSheetOpen(false);
              lastTriggerRef.current?.focus();
            }}
          >
            <X size={18} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="oem-sheet__body">
        <span className="oem-sheet__vehicle">{inspectedProduct.vehicle[lang]}</span>
        <h3 id={isModal ? 'oem-modal-title' : undefined} className="oem-sheet__title">
          {inspectedProduct.name[lang]}
        </h3>
        <p className="oem-sheet__summary">{inspectedProduct.summary[lang]}</p>

        <dl className="oem-dl">
          <div className="oem-dl__row">
            <dt className="oem-dl__dt">{UI_COPY.catalog.inspector.oemLabel[lang]}</dt>
            <dd className="oem-dl__dd">
              <span className="code-chips">
                {inspectedProduct.oemCodes.map((code) => (
                  <button
                    key={code}
                    type="button"
                    className="code-chip tech-code"
                    onClick={() => handleCopyCode(code)}
                    title={lang === 'fa' ? 'کپی شماره فنی' : 'Copy OEM code'}
                  >
                    <span>{code}</span>
                    {copiedCode === code ? (
                      <Check size={12} aria-hidden="true" />
                    ) : (
                      <Copy size={12} aria-hidden="true" />
                    )}
                  </button>
                ))}
              </span>
            </dd>
          </div>
          <div className="oem-dl__row">
            <dt className="oem-dl__dt">{UI_COPY.catalog.inspector.processLabel[lang]}</dt>
            <dd className="oem-dl__dd">{inspectedProduct.process[lang]}</dd>
          </div>
          <div className="oem-dl__row">
            <dt className="oem-dl__dt">{UI_COPY.catalog.inspector.standardLabel[lang]}</dt>
            <dd className="oem-dl__dd tech-code">{inspectedProduct.standard}</dd>
          </div>
        </dl>

        <button
          type="button"
          className="btn btn--primary btn--full oem-sheet__cta"
          onClick={() => handleInquireFromSheet(inspectedProduct)}
        >
          {UI_COPY.catalog.inspector.inquireBtn[lang]}
        </button>
      </div>
    </>
  );

  return (
    <div className={`oem-explorer oem-explorer--${variant}`}>
      {/* Responsive Unified Filter Bar (Scrollable rails on mobile/tablet — never multi-row bloat) */}
      <div className="oem-controls-shell">
        <div className="oem-controls-top">
          <div
            className="pill-rail"
            role="group"
            aria-label={lang === 'fa' ? 'فیلتر گروه محصولات' : 'Filter by product division'}
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="pill-btn"
                aria-pressed={activeCategory === cat.id}
                onClick={() => onSelectCategory(cat.id)}
              >
                <span>{cat.label[lang]}</span>
                <span className="pill-btn__count tabular">{categoryCounts[cat.id]}</span>
              </button>
            ))}
          </div>

          <div className="search-field">
            <Search size={16} className="search-field__icon" aria-hidden="true" />
            <label htmlFor="catalog-search-input" className="sr-only">
              {UI_COPY.catalog.searchPlaceholder[lang]}
            </label>
            <input
              id="catalog-search-input"
              type="search"
              className="search-field__input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={UI_COPY.catalog.searchPlaceholder[lang]}
            />
            {query && (
              <button
                type="button"
                className="search-field__clear"
                aria-label={UI_COPY.catalog.clearSearch[lang]}
                onClick={() => setQuery('')}
              >
                <X size={15} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="oem-controls-sub">
          <div
            className="pill-rail pill-rail--platforms"
            role="group"
            aria-label={lang === 'fa' ? 'فیلتر بر اساس پلتفرم خودرو' : 'Filter by vehicle platform'}
          >
            {PLATFORMS.map((pl) => (
              <button
                key={pl.id}
                type="button"
                className="pill-btn pill-btn--platform"
                aria-pressed={platform === pl.id}
                onClick={() => setPlatform(pl.id)}
              >
                {pl.label[lang]}
              </button>
            ))}
          </div>

          <span className="oem-result-meta tabular">
            {lang === 'fa'
              ? `${filteredProducts.length} قطعه یافت شد`
              : `${filteredProducts.length} matching parts`}
          </span>
        </div>
      </div>

      {/* Main Responsive Workbench: Desktop Split Grid + Sticky Sheet | Mobile/Tablet Compact List + Instant Sheet Modal */}
      <div className="oem-workbench">
        <div className="oem-workbench__list">
          {visibleItems.length === 0 ? (
            <div className="oem-empty">
              <p>{UI_COPY.catalog.empty[lang]}</p>
              <button type="button" className="btn btn--outline" onClick={handleReset}>
                {UI_COPY.catalog.resetFilter[lang]}
              </button>
            </div>
          ) : variant === 'matrix' ? (
            <div className="oem-matrix">
              <div className="oem-matrix__head" aria-hidden="true">
                <span>{UI_COPY.catalog.tableHeaders.component[lang]}</span>
                <span>{UI_COPY.catalog.tableHeaders.vehicle[lang]}</span>
                <span style={{ textAlign: 'end' }}>{UI_COPY.catalog.tableHeaders.code[lang]}</span>
              </div>
              <div role="list">
                {visibleItems.map((product) => {
                  const isSelected = inspectedProduct.id === product.id;
                  return (
                    <button
                      key={product.id}
                      type="button"
                      role="listitem"
                      className="oem-matrix__row"
                      aria-current={isSelected ? 'true' : undefined}
                      onClick={(e) => handleSelectItem(product.id, e.currentTarget)}
                    >
                      <span className="oem-matrix__name">{product.name[lang]}</span>
                      <span className="oem-matrix__vehicle">{product.vehicle[lang]}</span>
                      <span className="oem-matrix__code tech-code">{product.oemCodes[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="oem-card-grid" role="list">
              {visibleItems.map((product) => {
                const isSelected = inspectedProduct.id === product.id;
                return (
                  <button
                    key={product.id}
                    type="button"
                    role="listitem"
                    className="oem-tile"
                    aria-current={isSelected ? 'true' : undefined}
                    onClick={(e) => handleSelectItem(product.id, e.currentTarget)}
                  >
                    <div className="oem-tile__surface">
                      <div
                        className={`oem-tile__media${
                          product.imageMode === 'photo' ? ' oem-tile__media--photo' : ''
                        }`}
                      >
                        <img src={product.image} alt={product.name[lang]} loading="lazy" />
                      </div>
                      <div className="oem-tile__body">
                        <span className="oem-tile__vehicle">{product.vehicle[lang]}</span>
                        <h3 className="oem-tile__name">{product.name[lang]}</h3>
                        <span className="oem-tile__foot">
                          <span className="oem-tile__code tech-code">{product.oemCodes[0]}</span>
                          <span className="oem-tile__arrow" aria-hidden="true">
                            <ChevronIcon size={15} />
                          </span>
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {isTruncated && (
            <div className="oem-more">
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => setExpanded(true)}
              >
                {lang === 'fa'
                  ? `نمایش تمام ${filteredProducts.length} قطعه OEM`
                  : `Show all ${filteredProducts.length} OEM components`}
              </button>
            </div>
          )}
        </div>

        {/* Desktop Sticky Datasheet Panel */}
        <aside
          className="oem-sheet oem-sheet--desktop"
          aria-label={lang === 'fa' ? 'برگه مشخصات فنی قطعه' : 'Component technical datasheet'}
        >
          {renderDatasheetContent(false)}
        </aside>
      </div>

      {/* Tablet & Mobile Instant Technical Datasheet Bottom-Sheet Modal */}
      {mobileSheetMounted && (
        <div
          className={`oem-modal-backdrop${mobileSheetVisible ? ' is-open' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="oem-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setMobileSheetOpen(false);
              lastTriggerRef.current?.focus();
            }
          }}
        >
          <div className="oem-sheet oem-sheet--modal">{renderDatasheetContent(true)}</div>
        </div>
      )}
    </div>
  );
}
