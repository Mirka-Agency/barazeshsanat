import { useEffect, useState } from 'react';
import {
  BRAND,
  PRODUCTS,
  type CategoryId,
  type Lang,
  type ProductItem,
} from './data/siteData';
import { type InquiryType } from './components/ContactSection';
import { AtelierTemplate } from './components/templates/AtelierTemplate';

export function App() {
  const [lang, setLang] = useState<Lang>('fa');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[0].id);
  const [inquiryProduct, setInquiryProduct] = useState<ProductItem | null>(null);
  const [inquiryType, setInquiryType] = useState<InquiryType>('sales');

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.title =
      lang === 'fa'
        ? `${BRAND.name.fa} | مهندسی و تولید قطعات اصلی خودرو`
        : `${BRAND.name.en} | Tier-1 Automotive Optics & Electronics`;
  }, [lang]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'fa' ? 'en' : 'fa'));
  };

  const handleJumpToDivision = (category: CategoryId) => {
    setActiveCategory(category);
    const firstInCat = PRODUCTS.find((p) => category === 'all' || p.category === category);
    if (firstInCat) {
      setSelectedProductId(firstInCat.id);
    }
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInquireProduct = (product: ProductItem) => {
    setInquiryProduct(product);
    setInquiryType('sales');
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRequestLabTesting = () => {
    setInquiryType('lab');
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AtelierTemplate
      lang={lang}
      onToggleLang={handleToggleLang}
      activeCategory={activeCategory}
      selectedProductId={selectedProductId}
      onSelectCategory={setActiveCategory}
      onSelectProduct={setSelectedProductId}
      onJumpToDivision={handleJumpToDivision}
      onInquireProduct={handleInquireProduct}
      onRequestLabTesting={handleRequestLabTesting}
      inquiryProduct={inquiryProduct}
      onClearInquiryProduct={() => setInquiryProduct(null)}
      inquiryType={inquiryType}
      onChangeInquiryType={setInquiryType}
    />
  );
}

export default App;
