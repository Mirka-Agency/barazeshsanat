export type Lang = 'fa' | 'en';

export interface BiText {
  fa: string;
  en: string;
}

export type CategoryId = 'all' | 'mirror' | 'light' | 'lighter' | 'epart';

export interface ProductItem {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  name: BiText;
  vehicle: BiText;
  oemCodes: string[];
  image: string;
  imageMode?: 'cutout' | 'photo';
  process: BiText;
  standard: string;
  summary: BiText;
}

export interface PartnerItem {
  id: string;
  name: BiText;
  logo: string;
}

export interface ProcessStage {
  id: string;
  code: string;
  title: BiText;
  subtitle: BiText;
  description: BiText;
  specs: Array<{ label: BiText; value: BiText }>;
  image: string;
  fallbackImage: string;
  caption: BiText;
}

export interface CertificateItem {
  id: string;
  code: string;
  title: BiText;
  issuer: BiText;
  scope: BiText;
  image: string;
}

export const BRAND = {
  name: {
    fa: 'شرکت مهندسی برازش صنعت',
    en: 'Barazesh Sanat Engineering Co.',
  },
  shortName: {
    fa: 'برازش صنعت',
    en: 'Barazesh Sanat',
  },
  legalName: {
    fa: 'شرکت مهندسی برازش صنعت (سهامی خاص)',
    en: 'Barazesh Sanat Engineering Co. (Private Joint Stock)',
  },
  slogan: {
    fa: 'برازنده اعتماد شما',
    en: 'Worthy of Your Trust',
  },
  founded: {
    fa: '۱۳۷۵',
    en: '1996',
  },
  ceo: {
    fa: 'سید حسن خباز',
    en: 'Seyed Hassan Khabbaz',
  },
  ceoRole: {
    fa: 'مدیرعامل گروه شرکت‌های برازش صنعت و سازمند صنعت',
    en: 'CEO, Barazesh Sanat & Sazmand Sanat Industrial Group',
  },
  emailGeneral: 'info@barazeshsanat.com',
  emailSales: 'sale@barazeshsanat.com',
  instagram: 'https://www.instagram.com/barazeshsanat/',
  tehran: {
    title: { fa: 'دفتر مرکزی تهران', en: 'Tehran Headquarters' },
    address: {
      fa: 'تهران، خیابان سید جمال‌الدین اسدآبادی، خیابان شایان (۲۳)، خیابان موج (۲۳/۱)، پلاک ۱۰، طبقه دوم',
      en: 'No. 10, 2nd Floor, Moj St. (23/1), Shayan St. (23), Seyed Jamaloddin Asadabadi Ave., Yousef Abad, Tehran, Iran',
    },
    postalCode: '1433843636',
    area: { fa: '۵۰۰ متر مربع فضای اداری و بازرگانی', en: '500 m² commercial & executive offices' },
    phones: ['021-88709586', '021-88709587'],
  },
  qom: {
    title: { fa: 'کارخانه و آزمایشگاه فنی قم', en: 'Qom Manufacturing Plant & ISO 17025 Lab' },
    address: {
      fa: 'قم، شهرک صنعتی شکوهیه، میدان صنعت، بلوار آیت‌الله خامنه‌ای، خیابان بنفشه اول',
      en: '1st Banafsheh St., Ayatollah Khamenei Blvd., Sanat Sq., Shokouhieh Industrial Zone, Qom, Iran',
    },
    area: { fa: '۱.۵ هکتار مجتمع تولیدی و مهندسی', en: '1.5-hectare integrated manufacturing campus' },
    phones: ['025-33342096', '025-33342097', '025-33342098'],
  },
};

export const CATEGORIES: Array<{
  id: CategoryId;
  label: BiText;
  description: BiText;
}> = [
  {
    id: 'all',
    label: { fa: 'همه محصولات', en: 'All Components' },
    description: {
      fa: 'مجموعه کامل قطعات تولیدی OEM برای خطوط خودروسازی و خدمات پس از فروش',
      en: 'Complete OEM automotive product range for assembly lines and aftermarket networks',
    },
  },
  {
    id: 'mirror',
    label: { fa: 'آینه‌ها', en: 'Exterior & Interior Mirrors' },
    description: {
      fa: 'آینه‌های جانبی برقی، مکانیکی و داخلی خودروهای سواری، وانت و اتوبوس با لنز کروم تحت خلاء',
      en: 'Electric, manual exterior and cabin mirrors for passenger cars, pickups, and buses with vacuum-chromed lenses',
    },
  },
  {
    id: 'light',
    label: { fa: 'چراغ‌ها', en: 'Automotive Lighting' },
    description: {
      fa: 'چراغ‌های جلو، عقب، دی‌لایت، مه‌شکن و موتور تنظیم ارتفاع با پوشش آلومینیوم خلاء',
      en: 'Headlamps, rear combination lamps, DRLs, fog lamps, and leveling actuators with vacuum-aluminized reflectors',
    },
  },
  {
    id: 'epart',
    label: { fa: 'قطعات برقی', en: 'Electrical & Switchgear' },
    description: {
      fa: 'مجموعه کلیدهای داشبورد و درب، پنل کنترل بخاری، سوئیچ‌های ایمنی و بردهای الکترونیکی',
      en: 'Dashboard and door switch banks, HVAC control panels, safety switches, and automotive PCB modules',
    },
  },
  {
    id: 'lighter',
    label: { fa: 'فندک‌ها و رابط‌ها', en: 'Power Sockets & Lighters' },
    description: {
      fa: 'فندک‌های استاندارد خودرویی و رابط‌های شارژر برای خودروهای سواری، وانت و تجاری',
      en: 'OEM automotive lighter assemblies and 12V/USB auxiliary power sockets for passenger and commercial vehicles',
    },
  },
];

export const PRODUCTS: ProductItem[] = [
  // MIRRORS
  {
    id: 'mirror-dena-plus',
    category: 'mirror',
    name: { fa: 'آینه جانبی دنا پلاس', en: 'Dena Plus Exterior Mirror' },
    vehicle: { fa: 'ایران‌خودرو — دنا پلاس', en: 'IKCO — Dena Plus' },
    oemCodes: ['R: IK00556680', 'L: IK00549280'],
    image: './images/products/mirror-dena.jpg',
    imageMode: 'cutout',
    process: { fa: 'تزریق دقیق پلیمری + لنز کروم تحت خلاء', en: 'Precision polymer injection + vacuum chrome lens' },
    standard: 'IATF 16949 · ISO/IEC 17025',
    summary: {
      fa: 'آینه پیرامونی با میدان دید استاندارد، موتور تنظیم زاویه دقیق و مقاومت بالا در برابر لرزش و تغییرات دمایی.',
      en: 'OEM side mirror engineered for regulated optical field of view, precision actuator positioning, and thermal-vibration durability.',
    },
  },
  {
    id: 'mirror-shahin',
    category: 'mirror',
    name: { fa: 'آینه برقی شاهین', en: 'Shahin Electric Exterior Mirror' },
    vehicle: { fa: 'سایپا — شاهین', en: 'SAIPA — Shahin' },
    oemCodes: ['R: TN28396310A', 'L: TN28396320A'],
    image: './images/products/mirror-shahin.jpg',
    imageMode: 'cutout',
    process: { fa: 'پاشش رنگ خودرویی + مونتاژ راهنما و محرک برقی', en: 'Automotive paint line + integrated turn indicator & actuator' },
    standard: 'ISIRI Mandatory · ISO/IEC 17025',
    summary: {
      fa: 'آینه جانبی برقی با چراغ راهنمای یکپارچه، پوشش مقاوم در برابر UV و تست دوام تاشو و شوک حرارتی.',
      en: 'Electric side mirror with integrated indicator lens, UV-cured automotive coating, and full cyclic endurance testing.',
    },
  },
  {
    id: 'mirror-peugeot-207',
    category: 'mirror',
    name: { fa: 'آینه جانبی پژو ۲۰۷', en: 'Peugeot 207 Exterior Mirror' },
    vehicle: { fa: 'ایران‌خودرو — پژو ۲۰۷', en: 'IKCO — Peugeot 207' },
    oemCodes: ['OEM Series 207-EM'],
    image: './images/products/mirror-207.jpg',
    imageMode: 'cutout',
    process: { fa: 'قالب‌سازی CNC + دسته‌سیم و سوکت استاندارد OEM', en: 'CNC tooling + OEM harness connector assembly' },
    standard: 'SAPCO QMS · IATF 16949',
    summary: {
      fa: 'بدنه آیرودینامیک مقاوم در برابر ضربه با سوکت فابریک خط تولید و شیشه ضد انعکاس.',
      en: 'Impact-resistant aerodynamic housing with factory-grade wiring connector and anti-glare vacuum-coated glass.',
    },
  },
  {
    id: 'mirror-saina',
    category: 'mirror',
    name: { fa: 'آینه برقی ساینا', en: 'Saina Electric Exterior Mirror' },
    vehicle: { fa: 'سایپا — ساینا', en: 'SAIPA — Saina' },
    oemCodes: ['R: TN21496350B', 'L: TN21496360B'],
    image: './images/products/mirror-saina.jpg',
    imageMode: 'cutout',
    process: { fa: 'تزریق ABS مهندسی + تست ارتعاش', en: 'Engineering ABS molding + vibration testing' },
    standard: 'Sazeh Gostar · ISO 9001',
    summary: {
      fa: 'تأمین تیراژ اول خط مونتاژ سایپا با انطباق ابعادی کامل و لنز محدب استاندارد.',
      en: 'Tier-1 production supply for SAIPA assembly lines with tight dimensional tolerance and convex optical glass.',
    },
  },
  {
    id: 'mirror-l90',
    category: 'mirror',
    name: { fa: 'آینه برقی و مکانیکی رنو L90', en: 'Renault L90 Electric & Manual Mirror' },
    vehicle: { fa: 'پارس‌خودرو / ایران‌خودرو — تندر ۹۰', en: 'Pars Khodro / IKCO — Renault L90' },
    oemCodes: ['R: 6001547523', 'L: 6001547522'],
    image: './images/products/mirror-l90.jpg',
    imageMode: 'cutout',
    process: { fa: 'تولید تحت الزامات رنو-پارس و تست محیطی', en: 'Produced to Renault-Pars optical & environmental specs' },
    standard: 'IATF 16949 · ISO/IEC 17025',
    summary: {
      fa: 'عرضه‌شده در دو نسخه برقی و مکانیکی (963012533R / 963020194R) با دوام بالای مکانیزم تنظیم.',
      en: 'Available in both electric and manual variants (963012533R / 963020194R) with high-cycle adjustment mechanism.',
    },
  },
  {
    id: 'mirror-bus-agoura',
    category: 'mirror',
    name: { fa: 'آینه بزرگ اتوبوس آگورا', en: 'Agoura Bus Heavy-Duty Mirror' },
    vehicle: { fa: 'ایران‌خودرو دیزل — اتوبوس آگورا', en: 'IKCO Diesel — Agoura Bus' },
    oemCodes: ['IZXK4208100216/00', 'IZXK4208100116/00'],
    image: './images/products/mirror-bus.jpg',
    imageMode: 'cutout',
    process: { fa: 'دایکست بازو و پوشش مقاوم سنگین', en: 'Heavy-duty die-cast mounting + impact shell' },
    standard: 'ECE R46 · ISO/IEC 17025',
    summary: {
      fa: 'مجموعه آینه اصلی و کمکی خودروهای تجاری سنگین با دید گسترده و پایداری در سرعت‌های بزرگراهی.',
      en: 'Commercial wide-angle main and auxiliary mirror assembly engineered for highway vibration stability.',
    },
  },

  // LIGHTS
  {
    id: 'light-dena-head',
    category: 'light',
    name: { fa: 'چراغ جلو دنا پلاس', en: 'Dena Plus Projector Headlamp' },
    vehicle: { fa: 'ایران‌خودرو — دنا پلاس', en: 'IKCO — Dena Plus' },
    oemCodes: ['R: IK00603280', 'L: IK00603180'],
    image: './images/products/light-dena-head.jpg',
    imageMode: 'cutout',
    process: { fa: 'تزریق BMC + متالایزینگ آلومینیوم تحت خلاء + لاک UV', en: 'BMC injection + vacuum aluminum metallization + UV hardcoat' },
    standard: 'IATF 16949 · Photometric Certified',
    summary: {
      fa: 'چراغ جلو با عدسی پروژکتوری، نوار نور روز یکپارچه و طلق پلی‌کربنات مقاوم در برابر زردشدگی و خش.',
      en: 'Projector headlamp featuring integrated daytime light guide and UV-hardcoated polycarbonate lens for lasting optical clarity.',
    },
  },
  {
    id: 'light-saina-rear',
    category: 'light',
    name: { fa: 'چراغ عقب ساینا', en: 'Saina Rear Combination Lamp' },
    vehicle: { fa: 'سایپا — ساینا', en: 'SAIPA — Saina' },
    oemCodes: ['R: TN21026510E', 'L: TN21026520E'],
    image: './images/products/light-saina-rear.jpg',
    imageMode: 'photo',
    process: { fa: 'تزریق چندرنگ PMMA + جوش التراسونیک و صفحه داغ', en: 'Multi-shot PMMA molding + ultrasonic & hot-plate welding' },
    standard: 'Sazeh Gostar · IP67 Sealed',
    summary: {
      fa: 'عدسی منشوری با پخش نور یکنواخت، آب‌بندی کامل در برابر نفوذ آب و گردوغبار و دوام نوری بالا.',
      en: 'Prismatic PMMA optics delivering uniform luminance distribution with hermetically welded ingress protection.',
    },
  },
  {
    id: 'light-dena-rear',
    category: 'light',
    name: { fa: 'چراغ عقب دنا پلاس', en: 'Dena Plus Rear Lamp' },
    vehicle: { fa: 'ایران‌خودرو — دنا پلاس', en: 'IKCO — Dena Plus' },
    oemCodes: ['R: IK00603080', 'L: IK00602980'],
    image: './images/products/light-dena-rear.jpg',
    imageMode: 'cutout',
    process: { fa: 'متالایزینگ رفلکتور + تست فتومتری و آب‌بندی', en: 'Reflector vacuum metallization + photometric & leak test' },
    standard: 'SAPCO QMS · IATF 16949',
    summary: {
      fa: 'مجموعه چراغ عقب با رفلکتور آلومینیوم خلاء، طراحی اپتیکی دقیق و دوام رنگ پایدار.',
      en: 'Rear combination lamp built with vacuum-aluminized reflectors and high-stability optical polymers.',
    },
  },
  {
    id: 'light-quick-drl',
    category: 'light',
    name: { fa: 'چراغ دی‌لایت کوئیک', en: 'Quick Daytime Running Lamp (DRL)' },
    vehicle: { fa: 'سایپا — کوئیک', en: 'SAIPA — Quick' },
    oemCodes: ['R: TH21126630D', 'L: TH21126640D'],
    image: './images/products/light-quick-drl.jpg',
    imageMode: 'photo',
    process: { fa: 'مونتاژ برد LED + جوش التراسونیک بدنه', en: 'LED PCB assembly + ultrasonic housing seal' },
    standard: 'ECE R87 · IATF 16949',
    summary: {
      fa: 'چراغ روشنایی روز با رفلکتور چندسطحی، مصرف بهینه و مقاومت در برابر شوک حرارتی و رطوبت.',
      en: 'Multi-facet reflector DRL module engineered for thermal dissipation, moisture sealing, and daytime visibility.',
    },
  },
  {
    id: 'light-shahin-fog',
    category: 'light',
    name: { fa: 'چراغ مه‌شکن جلو شاهین', en: 'Shahin Front Fog Lamp' },
    vehicle: { fa: 'سایپا — شاهین', en: 'SAIPA — Shahin' },
    oemCodes: ['SP10026600'],
    image: './images/products/light-shahin-fog.jpg',
    imageMode: 'cutout',
    process: { fa: 'تزریق BMC مقاوم به حرارت + پوشش آلومینیوم', en: 'Heat-resistant BMC reflector + aluminum vapor deposition' },
    standard: 'Sazeh Gostar · ISO 9001',
    summary: {
      fa: 'طراحی شده با کات‌آف نوری دقیق برای رانندگی در مه و باران بدون خیرگی رانندگان مقابل.',
      en: 'Precision optical cut-off pattern designed for fog and rain penetration without oncoming glare.',
    },
  },
  {
    id: 'light-quick-motor',
    category: 'light',
    name: { fa: 'موتور تنظیم ارتفاع چراغ جلو کوئیک', en: 'Quick Headlamp Leveling Motor' },
    vehicle: { fa: 'سایپا — کوئیک / ساینا', en: 'SAIPA — Quick / Saina' },
    oemCodes: ['CPTN21026010G010'],
    image: './images/products/light-quick-motor.jpg',
    imageMode: 'cutout',
    process: { fa: 'مونتاژ الکترومکانیکی دقیق + کالیبراسیون خطی', en: 'Precision electromechanical assembly + stroke calibration' },
    standard: 'IATF 16949',
    summary: {
      fa: 'عملگر الکترومکانیکی تنظیم زاویه پرتو نور چراغ جلو متناسب با بار خودرو، دارای تست عمر چرخه‌ای.',
      en: 'Electromechanical actuator adjusting headlamp beam angle by vehicle load, validated under full cycle life tests.',
    },
  },

  // ELECTRICAL PARTS
  {
    id: 'epart-saina-switch',
    category: 'epart',
    name: { fa: 'مجموعه کلید داشبورد ساینا S', en: 'Saina (G) Dashboard Switch Bank' },
    vehicle: { fa: 'سایپا — ساینا S / G', en: 'SAIPA — Saina (G)' },
    oemCodes: ['TN29668840A'],
    image: './images/products/epart-2.jpg',
    imageMode: 'cutout',
    process: { fa: 'تولید برد الکترونیکی + حکاکی لیزری علائم + تست تماس', en: 'PCB assembly + laser-etched icons + tactile contact testing' },
    standard: 'IATF 16949 · Electrical Endurance',
    summary: {
      fa: 'مجموعه کلیدهای قفل مرکزی، مه‌شکن جلو و عقب و گرمکن شیشه با نورپس‌زمینه یکنواخت و لمس دقیق.',
      en: 'Integrated lock, front/rear fog, and defroster switch bank with uniform backlighting and calibrated actuation force.',
    },
  },
  {
    id: 'epart-saina-side-panel',
    category: 'epart',
    name: { fa: 'پنل کناری ساینا با تنظیم ارتفاع چراغ', en: 'Saina Side Switch Panel with HLLD' },
    vehicle: { fa: 'سایپا — ساینا S / G', en: 'SAIPA — Saina (G)' },
    oemCodes: ['TN21868850B'],
    image: './images/products/epart-3.jpg',
    imageMode: 'cutout',
    process: { fa: 'مونتاژ کلید چرخان تنظیم نور + تست دوام ۵۰ هزار سیکل', en: 'Rotary HLLD assembly + 50,000-cycle endurance test' },
    standard: 'Sazeh Gostar · IATF 16949',
    summary: {
      fa: 'مجموعه کلیدهای جانبی شامل تنظیم ارتفاع نور، صندوق‌پران و کنترل شیشه‌ها با مقاومت بالا در برابر سایش.',
      en: 'Driver-side panel integrating rotary headlamp leveler, trunk release, and auxiliary switches built for wear resistance.',
    },
  },
  {
    id: 'epart-nissan-hvac',
    category: 'epart',
    name: { fa: 'مجموعه کنترل بخاری وانت نیسان', en: 'Nissan Pickup HVAC Control Panel' },
    vehicle: { fa: 'زامیاد — وانت نیسان / نیسان بهینه', en: 'Zamyad — Nissan Pickup / Optimum' },
    oemCodes: ['IR1778', 'IR17781'],
    image: './images/products/epart-4.jpg',
    imageMode: 'cutout',
    process: { fa: 'مکانیزم کابلی و الکتریکی + چاپ تامپو مقاوم', en: 'Mechanical-electrical control mechanism + durable pad print' },
    standard: 'Zamyad OEM · ISO 9001',
    summary: {
      fa: 'واحد کنترل تهویه و بخاری با کلید فن چندسرعته و مکانیزم نرم برای کارکرد مداوم در خودروهای کار.',
      en: 'Heavy-duty heating and ventilation control module engineered for commercial daily operation.',
    },
  },
  {
    id: 'epart-206-panel',
    category: 'epart',
    name: { fa: 'مجموعه سوئیچ پنل کناری پژو ۲۰۶', en: 'Peugeot 206 Side Switch Panel (Type 2 & 5)' },
    vehicle: { fa: 'ایران‌خودرو — پژو ۲۰۶', en: 'IKCO — Peugeot 206' },
    oemCodes: ['YG20214881', 'YG20214882'],
    image: './images/products/epart-6.jpg',
    imageMode: 'cutout',
    process: { fa: 'تزریق دقیق ABS + کنتاکت‌های آلیاژ نقره', en: 'Precision ABS molding + silver-alloy contacts' },
    standard: 'SAPCO QMS · IATF 16949',
    summary: {
      fa: 'سوئیچ پنل استاندارد خط تولید پژو ۲۰۶ تیپ ۲ و تیپ ۵ با پایداری جریان بالا و اتصالات مطمئن.',
      en: 'Factory-spec switch panel for Peugeot 206 Type 2 and Type 5 with high current-carrying reliability.',
    },
  },
  {
    id: 'epart-quick-bank',
    category: 'epart',
    name: { fa: 'مجموعه کلید داشبورد کوئیک', en: 'Quick Dashboard Switch Bank' },
    vehicle: { fa: 'سایپا — کوئیک', en: 'SAIPA — Quick' },
    oemCodes: ['TH21068840'],
    image: './images/products/epart-7.jpg',
    imageMode: 'cutout',
    process: { fa: 'تولید برد SMD + آزمون الکتریکی ۱۰۰٪ خطوط', en: 'SMD PCB assembly + 100% end-of-line electrical test' },
    standard: 'Sazeh Gostar · IATF 16949',
    summary: {
      fa: 'واحد کلیدهای کنسول مرکزی کوئیک، آزموده‌شده از نظر مقاومت تماسی، دما و یکنواختی نورپردازی.',
      en: 'Central console switch bank for Quick, 100% end-of-line tested for contact resistance and luminance uniformity.',
    },
  },
  {
    id: 'epart-shahin-bsd',
    category: 'epart',
    name: { fa: 'سوئیچ‌های ایمنی شاهین (BSD و کنترل کشش)', en: 'Shahin Safety Switches (BSD / ESC / HLLD)' },
    vehicle: { fa: 'سایپا — شاهین', en: 'SAIPA — Shahin' },
    oemCodes: ['TN28525180', 'TN28025140'],
    image: './images/products/epart-8.jpg',
    imageMode: 'cutout',
    process: { fa: 'مونتاژ کلیدهای الکترونیکی دقیق + کنترل کیفیت آماری', en: 'Precision electronic switch assembly + SPC quality control' },
    standard: 'IATF 16949',
    summary: {
      fa: 'سوئیچ‌های سنسور نقطه کور (BSD)، کنترل کشش و تنظیم نور چراغ شاهین با دقت عملکردی بالا.',
      en: 'Blind-spot detection (BSD), traction control, and headlamp leveling switches built to strict OEM reliability specs.',
    },
  },

  // LIGHTERS
  {
    id: 'lighter-peugeot-samand',
    category: 'lighter',
    name: { fa: 'فندک پژو ۴۰۵، پارس و سمند', en: 'Peugeot 405, Pars & Samand Lighter' },
    vehicle: { fa: 'ایران‌خودرو — ۴۰۵ / پارس / سمند', en: 'IKCO — 405 / Pars / Samand' },
    oemCodes: ['9607653280'],
    image: './images/products/lighter-405.jpg',
    imageMode: 'cutout',
    process: { fa: 'پرسکاری دقیق فلزی + المنت حرارتی بی‌متال استاندارد', en: 'Precision metal stamping + calibrated bimetal heating element' },
    standard: 'SAPCO · Thermal Safety Tested',
    summary: {
      fa: 'مجموعه کامل فندک و حلقه نورانی با قطع خودکار حرارتی و بدنه نسوز مطابق الزامات ایمنی خودروساز.',
      en: 'Complete illuminated lighter assembly with automatic bimetal thermal cut-off and flame-retardant housing.',
    },
  },
  {
    id: 'lighter-pride',
    category: 'lighter',
    name: { fa: 'فندک پراید', en: 'Pride Automotive Lighter' },
    vehicle: { fa: 'سایپا — خانواده پراید', en: 'SAIPA — Pride Family' },
    oemCodes: ['SK93066205'],
    image: './images/products/lighter-pride.jpg',
    imageMode: 'cutout',
    process: { fa: 'تولید تمام‌داخلی اجزای فلزی و پلیمری', en: '100% localized metal & polymer fabrication' },
    standard: 'Sazeh Gostar · ISO 9001',
    summary: {
      fa: 'تیراژ بالای خط تولید با دوام تماس الکتریکی، فنر حرارتی کالیبره‌شده و مونتاژ دقیق.',
      en: 'High-volume OEM production lighter featuring calibrated thermal spring retention and verified electrical safety.',
    },
  },
  {
    id: 'lighter-206',
    category: 'lighter',
    name: { fa: 'فندک پژو ۲۰۶', en: 'Peugeot 206 Automotive Lighter' },
    vehicle: { fa: 'ایران‌خودرو — پژو ۲۰۶', en: 'IKCO — Peugeot 206' },
    oemCodes: ['96250392XT'],
    image: './images/products/lighter-206.jpg',
    imageMode: 'cutout',
    process: { fa: 'پرسکاری + تزریق پلیمر نسوز + تست اتصال و حرارت', en: 'Stamping + flame-retardant molding + thermal validation' },
    standard: 'SAPCO QMS · IATF 16949',
    summary: {
      fa: 'طراحی مطابق استاندارد PSA با حلقه نور نارنجی، اتصال ایمن ۱۲ ولت و عمر عملکردی بالا.',
      en: 'Built to PSA dimensional and thermal standards with amber illumination ring and reliable 12V auxiliary power.',
    },
  },
  {
    id: 'lighter-mazda-usb',
    category: 'lighter',
    name: { fa: 'رابط شارژر ۱۲ ولت وانت مزدا و خودروهای تجاری', en: 'Mazda Pickup & Commercial 12V Charger Socket' },
    vehicle: { fa: 'بهمن‌موتور — وانت مزدا / کارا', en: 'Bahman Motor — Mazda / Kara Pickup' },
    oemCodes: ['B00166250', '5010480543'],
    image: './images/products/lighter-mazda.jpg',
    imageMode: 'cutout',
    process: { fa: 'مونتاژ سوکت صنعتی با درپوش محافظ گردوغبار', en: 'Industrial socket assembly with dust-proof cap' },
    standard: 'Bahman OEM · ISO 9001',
    summary: {
      fa: 'رابط برق ۱۲ ولت مقاوم با درپوش فنری برای خودروهای کار و تجاری، در کنار مجموعه قاب فندک و USB جک J4.',
      en: 'Rugged 12V auxiliary charger socket with spring-loaded protective cover, alongside JAC J4 auxiliary USB/lighter console units.',
    },
  },
];

export const PARTNERS: PartnerItem[] = [
  { id: 'sapco', name: { fa: 'ساپکو (ایران‌خودرو)', en: 'SAPCO (IKCO)' }, logo: './images/partners/sapco.png' },
  { id: 'sazehgostar', name: { fa: 'سازه‌گستر سایپا', en: 'Sazeh Gostar SAIPA' }, logo: './images/partners/sazehgostar.png' },
  { id: 'parskhodro', name: { fa: 'پارس‌خودرو', en: 'Pars Khodro' }, logo: './images/partners/parskhodro.png' },
  { id: 'ikcod', name: { fa: 'ایران‌خودرو دیزل', en: 'IKCO Diesel' }, logo: './images/partners/ikcod.png' },
  { id: 'bahman', name: { fa: 'گروه بهمن', en: 'Bahman Motor' }, logo: './images/partners/bahman.png' },
  { id: 'zamyad', name: { fa: 'زامیاد', en: 'Zamyad' }, logo: './images/partners/zamyad.png' },
  { id: 'isaco', name: { fa: 'ایساکو', en: 'ISACO' }, logo: './images/partners/isaco.png' },
  { id: 'saipayadak', name: { fa: 'سایپا یدک', en: 'SAIPA Yadak' }, logo: './images/partners/saipayadak.png' },
  { id: 'kermanmotor', name: { fa: 'کرمان موتور', en: 'Kerman Motor' }, logo: './images/partners/kermanmotor.png' },
  { id: 'tractor', name: { fa: 'تراکتورسازی تبریز', en: 'Tractor Sazi Tabriz' }, logo: './images/partners/tractor.png' },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    id: 'vacuum-metallization',
    code: 'PVD / AL-CR',
    title: {
      fa: 'پوشش‌دهی خلاء برای اپتیک چراغ و آینه',
      en: 'Vacuum Chrome & Aluminum Metallization',
    },
    subtitle: {
      fa: 'بازتابش دقیق در سطح میکرون',
      en: 'Micron-level optical reflectivity',
    },
    description: {
      fa: 'تولید لنز آینه با پوشش‌دهی کروم تحت خلاء و متالایزینگ آلومینیوم رفلکتورهای چراغ خودرو، همراه با خطوط لاک محافظ و عملیات حرارتی مادون قرمز (IR) و فرابنفش (UV) برای پایداری درازمدت نوری.',
      en: 'In-house vacuum chrome deposition for distortion-free mirror lenses and vacuum aluminum coating for headlamp reflectors, paired with automated clear-coat spraying and IR/UV thermal curing lines.',
    },
    specs: [
      { label: { fa: 'فرآیند لنز آینه', en: 'Mirror Lens' }, value: { fa: 'پوشش کروم تحت خلاء', en: 'Vacuum Chrome PVD' } },
      { label: { fa: 'رفلکتور چراغ', en: 'Lamp Reflector' }, value: { fa: 'آلومینیوم تحت خلاء + UV', en: 'Vacuum Aluminum + UV' } },
      { label: { fa: 'ثبات سطحی', en: 'Surface Curing' }, value: { fa: 'تابش IR و UV کنترل‌شده', en: 'Controlled IR / UV Curing' } },
    ],
    image: './images/generated/factory-precision.jpg',
    fallbackImage: './images/products/light-saina-rear.jpg',
    caption: {
      fa: 'خطوط پوشش‌دهی خلاء و اپتیک دقیق — مجتمع صنعتی شکوهیه قم',
      en: 'Optical vacuum coating & precision finishing — Shokouhieh Plant, Qom',
    },
  },
  {
    id: 'tooling-molding',
    code: 'CNC / BMC / HPDC',
    title: {
      fa: 'قالب‌سازی CNC، دایکست و تزریق BMC',
      en: 'CNC Tooling, Die-Casting & BMC Injection',
    },
    subtitle: {
      fa: 'خودکفایی از طراحی قالب تا تولید انبوه',
      en: 'Vertical autonomy from steel mold to mass production',
    },
    description: {
      fa: 'کارگاه قالب‌سازی مجهز به ماشین‌های فرز CNC، اسپارک (EDM) و تراش در کنار خطوط ریخته‌گری تحت فشار (دایکست)، تزریق پلاستیک مهندسی، تزریق کامپوزیت حرارتی BMC و پرسکاری فلزی.',
      en: 'Dedicated mold-making shop equipped with CNC milling, EDM spark erosion, and turning centers, feeding high-pressure die-casting, engineering thermoplastics, BMC thermoset injection, and stamping presses.',
    },
    specs: [
      { label: { fa: 'قالب‌سازی داخلی', en: 'Toolroom' }, value: { fa: 'فرز CNC، اسپارک EDM، تراش', en: 'CNC Mill, EDM Spark, Lathe' } },
      { label: { fa: 'فرآیند فلز و پلیمر', en: 'Forming' }, value: { fa: 'دایکست، تزریق پلاستیک و BMC', en: 'Die-Cast, Thermoplastic & BMC' } },
      { label: { fa: 'وسعت مجتمع', en: 'Plant Footprint' }, value: { fa: '۱.۵ هکتار در شکوهیه قم', en: '1.5 Hectares in Qom' } },
    ],
    image: './images/generated/hero-optics-studio.jpg',
    fallbackImage: './images/products/light-dena-head.jpg',
    caption: {
      fa: 'یکپارچگی قالب‌سازی دقیق و تزریق چندماده‌ای قطعات اپتیکی و پلیمری',
      en: 'Integrated mold engineering and multi-material optical housing production',
    },
  },
  {
    id: 'assembly-electronics',
    code: 'USW / SMD',
    title: {
      fa: 'جوش التراسونیک، مونتاژ و بردهای الکترونیکی',
      en: 'Ultrasonic Welding, Assembly & Automotive Electronics',
    },
    subtitle: {
      fa: 'اتصال آب‌بند و آزمون ۱۰۰٪ عملکرد',
      en: 'Hermetic sealing and 100% functional verification',
    },
    description: {
      fa: 'خطوط تخصصی مونتاژ مجموعه کلیدها، رله‌ها و بردهای الکترونیکی خودرو، مجهز به دستگاه‌های جوش التراسونیک پلاستیک، پرس گرم، خطوط پاشش رنگ و چسب‌زنی دقیق برای تضمین آب‌بندی و دوام.',
      en: 'Dedicated lines for switch banks, relays, and automotive electronic boards, supported by ultrasonic plastic welding, hot-plate presses, robotic adhesive dispensing, and automotive paint booths.',
    },
    specs: [
      { label: { fa: 'اتصال پلیمری', en: 'Joining' }, value: { fa: 'جوش التراسونیک و پرس گرم', en: 'Ultrasonic & Hot-Plate Weld' } },
      { label: { fa: 'پوشش و رنگ', en: 'Finishing' }, value: { fa: 'خطوط پاشش رنگ، لاک و چسب', en: 'Paint, Lacquer & Adhesive Lines' } },
      { label: { fa: 'نیروی متخصص', en: 'Workforce' }, value: { fa: 'حدود ۶۰۰ مهندس و متخصص', en: '~600 Engineers & Specialists' } },
    ],
    image: './images/generated/electronics-studio.jpg',
    fallbackImage: './images/products/epart-2.jpg',
    caption: {
      fa: 'مونتاژ دقیق کلیدها، بردهای الکترونیکی و آزمون تماس الکتریکی',
      en: 'Precision switchgear, PCB assembly, and tactile electrical testing',
    },
  },
  {
    id: 'rd-localization',
    code: 'R&D / IATF',
    title: {
      fa: 'تحقیق و توسعه و تعمیق ساخت داخل',
      en: 'Accredited R&D & Deep OEM Localization',
    },
    subtitle: {
      fa: 'کاهش ارزبری با دانش مهندسی داخلی',
      en: 'Reducing import dependency through local engineering',
    },
    description: {
      fa: 'دارای پروانه رسمی واحد تحقیق و توسعه؛ تمرکز مستمر بر طراحی قطعات جدید، بومی‌سازی مجموعه‌های پیچیده الکترومکانیکی و انطباق کامل با الزامات کیفی IATF 16949 و استانداردهای خودروسازان.',
      en: 'Licensed R&D unit focused on engineering new automotive assemblies, localizing complex electromechanical subsystems, and maintaining full compliance with IATF 16949 automotive quality standards.',
    },
    specs: [
      { label: { fa: 'سابقه فعالیت', en: 'Track Record' }, value: { fa: 'تأسیس ۱۳۷۵ (۳۰ سال)', en: 'Est. 1996 (30 Years)' } },
      { label: { fa: 'نظام کیفیت', en: 'Quality System' }, value: { fa: 'IATF 16949:2016 · ISO 9001', en: 'IATF 16949:2016 · ISO 9001' } },
      { label: { fa: 'آزمایشگاه مرجع', en: 'Testing Lab' }, value: { fa: 'همکار استاندارد ISO/IEC 17025', en: 'ISO/IEC 17025 Accredited' } },
    ],
    image: './images/lab-1.jpg',
    fallbackImage: './images/lab-2.jpg',
    caption: {
      fa: 'آزمایشگاه فنی و تست عمر محیطی برازش صنعت — اتاقک Discovery و تجهیزات کشش',
      en: 'Barazesh Sanat Technical & Environmental Endurance Lab — Discovery chamber & tensile rigs',
    },
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'iatf-16949',
    code: 'IATF 16949:2016',
    title: { fa: 'نظام مدیریت کیفیت صنعت خودرو', en: 'Automotive Quality Management System' },
    issuer: { fa: 'RINA Services S.p.A / CISQ Automotive', en: 'RINA Services S.p.A / CISQ Automotive' },
    scope: {
      fa: 'تولید و مونتاژ قطعات پلیمری و الکتریکی خودرو شامل آینه، چراغ و کلیدهای برقی',
      en: 'Production and assembly of automotive polymer and electrical parts (mirrors, lights, switches)',
    },
    image: './images/certs/iatf-16949.jpg',
  },
  {
    id: 'iso-17025',
    code: 'ISO/IEC 17025',
    title: { fa: 'تأیید صلاحیت آزمایشگاه آزمون (همکار استاندارد)', en: 'Laboratory Competence Accreditation' },
    issuer: { fa: 'مرکز ملی تأیید صلاحیت ایران (NACI)', en: 'National Accreditation Center of Iran (NACI)' },
    scope: {
      fa: 'آزمون انواع آینه‌های جانبی و داخلی خودرو و آینه‌های موتورسیکلت (پیوست ۱ و ۲)',
      en: 'Testing of automotive exterior/interior mirrors and motorcycle mirrors (Annex 1 & 2)',
    },
    image: './images/certs/iso-17025.jpg',
  },
  {
    id: 'iso-9001',
    code: 'ISO 9001:2015',
    title: { fa: 'گواهینامه بین‌المللی مدیریت کیفیت', en: 'International Quality Management' },
    issuer: { fa: 'RINA / IQNet', en: 'RINA / IQNet' },
    scope: {
      fa: 'استقرار و بهبود مستمر فرآیندهای طراحی، تولید و تحویل به‌موقع قطعات صنعتی',
      en: 'Continuous improvement across industrial design, production, and on-time delivery',
    },
    image: './images/certs/iso-9001.jpg',
  },
  {
    id: 'sapco-qms',
    code: 'SAPCO QMS',
    title: { fa: 'گواهینامه نظام مدیریت کیفیت ساپکو', en: 'SAPCO Supplier Quality Certification' },
    issuer: { fa: 'شرکت طراحی مهندسی و تأمین قطعات ایران‌خودرو (ساپکو)', en: 'IKCO Supplying Automotive Parts Co. (SAPCO)' },
    scope: {
      fa: 'تأییدیه تأمین‌کننده معتبر خطوط تولید گروه صنعتی ایران‌خودرو',
      en: 'Approved Tier-1 supplier qualification for Iran Khodro production lines',
    },
    image: './images/certs/sapco-qms.jpg',
  },
  {
    id: 'sazehgostar',
    code: 'SG-SAIPA',
    title: { fa: 'گواهینامه تأمین‌کننده سازه‌گستر سایپا', en: 'Sazeh Gostar SAIPA Qualification' },
    issuer: { fa: 'شرکت سازه‌گستر سایپا', en: 'Sazeh Gostar SAIPA' },
    scope: {
      fa: 'ارزیابی و تأیید صلاحیت کیفی تولید قطعات خودرویی گروه سایپا',
      en: 'Quality system and manufacturing approval for SAIPA Group vehicle platforms',
    },
    image: './images/certs/sazehgostar.jpg',
  },
  {
    id: 'saipayadak',
    code: 'HONOR',
    title: { fa: 'تقدیرنامه عملکرد شرکت سایپا یدک', en: 'SAIPA Yadak Excellence Recognition' },
    issuer: { fa: 'سازمان خدمات پس از فروش سایپا (سایپا یدک)', en: 'SAIPA After-Sales Organization (SAIPA Yadak)' },
    scope: {
      fa: 'تقدیر برای کیفیت پایدار و تأمین به‌موقع قطعات یدکی اصلی',
      en: 'Recognition for consistent part quality and reliable genuine spare parts supply',
    },
    image: './images/certs/saipayadak.jpg',
  },
  {
    id: 'best-industry',
    code: 'AWARD',
    title: { fa: 'جشنواره بهترین‌های صنعت (واحد برتر مدیریت کیفیت)', en: 'Industry Excellence Award — Top Quality Unit' },
    issuer: { fa: 'جشنواره بهترین‌های صنعت و واحد صنعتی نمونه استان قم', en: 'Best of Industry Festival & Qom Exemplary Industrial Unit' },
    scope: {
      fa: 'برگزیده به عنوان واحد برتر مدیریت کیفیت و واحد صنعتی نمونه استان قم',
      en: 'Selected as Top Quality Management Unit and Exemplary Industrial Unit of Qom Province',
    },
    image: './images/certs/best-industry.jpg',
  },
  {
    id: 'iapma',
    code: 'IAPMA',
    title: { fa: 'عضویت انجمن سازندگان قطعات و مجموعه‌های خودرو', en: 'Iran Auto Parts Manufacturers Association' },
    issuer: { fa: 'انجمن تخصصی صنایع همگن نیرو محرکه و قطعه‌سازان خودرو', en: 'Iran Auto Parts Manufacturers Association (IAPMA)' },
    scope: {
      fa: 'عضویت رسمی در شبکه سازندگان تخصصی قطعات و مجموعه‌های خودرویی کشور',
      en: 'Official membership in the Iranian automotive component manufacturers guild',
    },
    image: './images/certs/iapma.jpg',
  },
];

export const LAB_TESTS: Array<{ title: BiText; detail: BiText }> = [
  {
    title: { fa: 'آزمون‌های محیطی و شوک حرارتی (اتاقک Discovery)', en: 'Environmental & Thermal Shock (Discovery Chamber)' },
    detail: {
      fa: 'شبیه‌سازی سیکل‌های دمایی و رطوبتی شدید برای بررسی پایداری پوشش‌های کروم، آلومینیوم، چسب و پلیمرها.',
      en: 'Simulated extreme temperature and humidity cycles verifying chrome/aluminum coatings, seals, and polymers.',
    },
  },
  {
    title: { fa: 'تست دوام مکانیکی، کشش و ارتعاش', en: 'Mechanical Endurance, Tensile & Vibration Testing' },
    detail: {
      fa: 'ارزیابی استحکام کششی قطعات پلیمری و دایکست، تست ضربه بدنه آینه و آزمون عمر چرخه‌ای کلیدها و موتورها.',
      en: 'Tensile evaluation of polymers and die-cast parts, mirror impact resistance, and cyclic life testing of switches and actuators.',
    },
  },
  {
    title: { fa: 'سنجش اپتیکی و استاندارد اجباری آینه و چراغ', en: 'Optical Photometry & Mandatory Mirror/Lamp Standards' },
    detail: {
      fa: 'اندازه‌گیری شعاع انحنا، ضریب بازتاب لنز آینه و انطباق کامل با استانداردهای ملی و بین‌المللی تحت گواهینامه ISO/IEC 17025.',
      en: 'Radius of curvature, mirror lens reflectance, and mandatory national/international compliance under ISO/IEC 17025 accreditation.',
    },
  },
  {
    title: { fa: 'پذیرش آزمون برای متقاضیان صنعتی خارج از شرکت', en: 'External Industrial Testing Services' },
    detail: {
      fa: 'ارائه خدمات رسمی آزمایشگاهی با قابلیت اطمینان بالا به سایر قطعه‌سازان، خودروسازان و واحدهای صنعتی کشور.',
      en: 'Accredited third-party laboratory testing services available to external automotive manufacturers and industrial clients.',
    },
  },
];

export const QUALITY_PILLARS: Array<{ title: BiText; detail: BiText }> = [
  {
    title: { fa: 'دستیابی به ضایعات صفر و تحویل به‌موقع', en: 'Zero-Defect Target & On-Time Delivery' },
    detail: {
      fa: 'کاهش پیوسته درصد شکایات و مرجوعی مشتریان از طریق پایش دقیق خط تولید و تعهد کامل به زمان‌بندی تحویل خودروسازان.',
      en: 'Continuous reduction of customer complaints and returns through inline process control and strict OEM delivery discipline.',
    },
  },
  {
    title: { fa: 'بهبود مستمر قابلیت اطمینان فرآیندها', en: 'Continuous Process Reliability' },
    detail: {
      fa: 'افزایش پایداری مشخصه‌های ویژه محصول و فرآیند تحت استاندارد IATF 16949 و حذف ریشه‌ای عدم‌انطباق‌ها.',
      en: 'Strengthening special product/process characteristics under IATF 16949 and eliminating non-conformities at the root.',
    },
  },
  {
    title: { fa: 'توسعه مهارت و مشارکت سرمایه‌های انسانی', en: 'Workforce Mastery & Quality Culture' },
    detail: {
      fa: 'سرمایه‌گذاری مستمر بر آموزش تخصصی ۶۰۰ همکار و نهادینه‌سازی فرهنگ کیفیت در تمام سطوح سازمان.',
      en: 'Ongoing technical training across ~600 specialists, embedding quality ownership at every organizational tier.',
    },
  },
];
