/* ==========================================================================
   Barazesh Sanat — Shared Interactive Engine for All 3 Designs
   Iran 31-Province Map, Engineering Studio, Specimen Filter, Datasheet Modal,
   Era Toggle, Scroll Reveals & Counters
   ========================================================================== */

(() => {
  'use strict';

  const toFa = (v) => String(v).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
  const $ = (id) => document.getElementById(id);

  const DIVISIONS = {
    mirrors: { label: 'آینه‌های خودرو', full: 'دپارتمان آینه‌های خودرو · ۳۵+ کد مهندسی' },
    lights: { label: 'چراغ‌های خودرو', full: 'دپارتمان چراغ‌های خودرو · ۴۰+ کد مهندسی' },
    lighters: { label: 'فندک و سوکت برق', full: 'دپارتمان فندک و سوکت برق · ۲۰+ کد مهندسی' },
    electrical: { label: 'برقی و الکترونیک', full: 'دپارتمان قطعات برقی و الکترونیک · ۳۰+ کد مهندسی' },
  };

  const SPECIMENS = [
    {
      id: 'bz-mr-207e',
      code: 'BZ-MR-207E',
      div: 'mirrors',
      title: 'آینه جانبی برقی راهنمادار پژو ۲۰۷',
      platform: 'ایران‌خودرو',
      grade: 'استاندارد خط تولید OEM',
      vehicles: 'پژو ۲۰۷i، ۲۰۷ پانوراما (چپ و راست)',
      voltage: '12V DC',
      testStd: 'تست ۱۵,۰۰۰ سیکل',
      material: 'بدنه ABS/ASA مهندسی مقاوم UV، شیشه محدب ضدبازتاب',
      standard: 'منطبق با نقشه فنی ساپکو · تست لرزش و دوام موتور',
      image: 'assets/images/cat-mirror.jpg',
      desc: 'مجموعه آینه جانبی برقی مجهز به موتور تنظیم دوجهته بی‌صدا، چراغ راهنمای LED شفاف و قاب بیرونی رنگ‌پذیر با استحکام بالا در سرعت‌های بزرگراهی.',
    },
    {
      id: 'bz-lg-207f',
      code: 'BZ-LG-207F',
      div: 'lights',
      title: 'چراغ جلو عدسی‌دار دی‌لایت پژو ۲۰۷',
      platform: 'ایران‌خودرو',
      grade: 'نورسنجی استاندارد E-Mark',
      vehicles: 'پژو ۲۰۷i اتوماتیک و دنده‌ای',
      voltage: '12V · LED DRL',
      testStd: 'الگوی نور E-Mark',
      material: 'لنز پلی‌کربنات ضدخش و ضدزردی UV + رفلکتور آلومینیومی',
      standard: 'آزمون نورسنجی، آب‌بندی کامل و شوک حرارتی خط تولید',
      image: 'assets/images/cat-light.jpg',
      desc: 'چراغ جلو مجهز به نوار روشنایی روز (DRL)، عدسی متمرکزکننده نور و درپوش‌های آب‌بندی مهندسی مقاوم در برابر نفوذ رطوبت و گردوغبار.',
    },
    {
      id: 'bz-cl-12v1',
      code: 'BZ-CL-12V01',
      div: 'lighters',
      title: 'مجموعه کامل فندک ۱۲ ولت نورانی سبز',
      platform: 'ایران‌خودرو',
      grade: 'استاندارد خط تولید OEM',
      vehicles: 'پژو ۴۰۵، پارس، سمند، دنا، رانا',
      voltage: '12V DC · 10A',
      testStd: 'قطع ایمن بی‌متال',
      material: 'استوانه استیل ضدزنگ + رینگ نورانی سبز + بی‌متال ایمن',
      standard: 'تست قطع خودکار حرارتی در ۱۸ ثانیه و حفاظت اضافه جریان',
      image: 'assets/images/cat-lighter.jpg',
      desc: 'مجموعه کامل فندک شامل سر فندک، المنت حرارتی ایمن، سوکت فلزی مقاوم و رینگ روشنایی سبز هماهنگ با نورپردازی داشبورد.',
    },
    {
      id: 'bz-el-sw01',
      code: 'BZ-EL-SW01',
      div: 'electrical',
      title: 'مجموعه کلید بالابر شیشه و قفل کودک',
      platform: 'ایران‌خودرو',
      grade: 'الکترونیک نسل جدید CAN/LIN',
      vehicles: 'دنا پلاس، پژو ۲۰۷، تارا، رانا پلاس',
      voltage: '12V · CAN/LIN',
      testStd: '۵۰,۰۰۰ سیکل کلیدزنی',
      material: 'کنتاکت آلیاژ نقره + برد SMD با پوشش محافظ Conformal',
      standard: 'تست ۱۰۰٪ عملکردی ICT و آزمون عمر مکانیکی OEM',
      image: 'assets/images/prod-switch.jpg',
      desc: 'پنل کلید اصلی شیشه‌بالابر سمت راننده با حس لمسی دقیق، نورپس‌زمینه یکنواخت و مدار حفاظت الکترونیکی در برابر اضافه‌جریان.',
    },
    {
      id: 'bz-mr-sh03',
      code: 'BZ-MR-SH03',
      div: 'mirrors',
      title: 'آینه جانبی برقی شاهین و ساینا S',
      platform: 'سایپا',
      grade: 'تأییدیه کیفی سازه‌گستر',
      vehicles: 'شاهین G/GL، ساینا S، کوییک R',
      voltage: '12V DC',
      testStd: 'تأییدیه سازه‌گستر',
      material: 'بدنه پلیمری ضدلرزش + شیشه استاندارد دید وسیع',
      standard: 'آزمون لرزش و شوک حرارتی · استاندارد پلتفرم X200 و SP100',
      image: 'assets/images/prod-mirror-sh03.jpg',
      desc: 'آینه پیرامونی با دقت زاویه‌دهی بالا، مقاومت ممتاز در برابر لرزش و نصب فابریک روی خودروهای گروه سایپا.',
    },
    {
      id: 'bz-lg-sh02',
      code: 'BZ-LG-SH02',
      div: 'lights',
      title: 'چراغ جلو لنزدار و دی‌لایت شاهین',
      platform: 'سایپا',
      grade: 'درجه حفاظت IP65',
      vehicles: 'شاهین، ساینا S، تیبا ۲، کوییک',
      voltage: '12V · LED DRL',
      testStd: 'حفاظت رطوبت IP65',
      material: 'لنز پلی‌کربنات مقاوم UV + کاسه مقاوم حرارتی BMC/PBT',
      standard: 'الگوی پخش نور استاندارد و مقاومت کامل در برابر رطوبت',
      image: 'assets/images/prod-light-sh02.jpg',
      desc: 'چراغ جلو عدسی‌دار با توزیع یکنواخت نور و دی‌لایت مدرن، مهندسی‌شده برای کارکرد پایدار در شرایط آب‌وهوایی مختلف.',
    },
    {
      id: 'bz-cl-pw03',
      code: 'BZ-CL-PW03',
      div: 'lighters',
      title: 'سوکت برق ۱۲ ولت کنسول (Power Outlet)',
      platform: 'پارس‌خودرو',
      grade: 'گرید خودرویی پیوسته',
      vehicles: 'تندر ۹۰، ساندرو، شاهین، تارا',
      voltage: '12V · 15A (180W)',
      testStd: 'توان پیوسته 180W',
      material: 'بدنه فلزی روکش نیکل + رینگ عایق حرارتی + کنتاکت برنجی',
      standard: 'طراحی‌شده برای توان پیوسته تا ۱۸۰ وات بدون افت ولتاژ',
      image: 'assets/images/prod-power-outlet.jpg',
      desc: 'خروجی برق ۱۲ ولت اختصاصی کنسول خودرو با رسانایی بالا و مقاومت حرارتی مناسب برای تجهیزات جانبی و شارژرهای پرقدرت.',
    },
    {
      id: 'bz-el-rl02',
      code: 'BZ-EL-RL02',
      div: 'electrical',
      title: 'رله ۴ و ۵ پایه خودرویی ۴۰ آمپر',
      platform: 'تجاری و عمومی',
      grade: 'گرید سنگین صنعتی',
      vehicles: 'ایران‌خودرو، سایپا، پارس‌خودرو، زامیاد و دیزل',
      voltage: '12V DC · 40A',
      testStd: '-40°C تا +105°C',
      material: 'سیم‌پیچ مس خالص + ترمینال‌های برنجی ضخیم ضد اکسیداسیون',
      standard: 'دمای کاری -40°C تا +105°C با تحمل جریان لحظه‌ای بالا',
      image: 'assets/images/prod-relay-40a.jpg',
      desc: 'رله خودرویی مهندسی‌شده برای مدار فن رادیاتور، کمپرسور کولر، بوق و چراغ‌های پرمصرف با دوام بالا در شرایط حرارتی سخت.',
    },
  ];

  // 1. Header Scroll State & Mobile Drawer
  function initNavigation() {
    const header = $('siteHeader');
    const burger = $('menuToggle');
    const drawer = $('mobileDrawer');

    if (header) {
      const sync = () => header.classList.toggle('is-scrolled', window.scrollY > 32);
      window.addEventListener('scroll', sync, { passive: true });
      sync();
    }

    if (burger && drawer) {
      burger.addEventListener('click', () => {
        const open = drawer.hidden;
        drawer.hidden = !open;
        burger.classList.toggle('is-open', open);
        burger.setAttribute('aria-expanded', String(open));
      });
      drawer.querySelectorAll('a').forEach((a) =>
        a.addEventListener('click', () => {
          drawer.hidden = true;
          burger.classList.remove('is-open');
          burger.setAttribute('aria-expanded', 'false');
        })
      );
    }

    const links = Array.from(document.querySelectorAll('[data-nav-link]'));
    const secs = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    if ('IntersectionObserver' in window && secs.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (!en.isIntersecting) return;
            const id = `#${en.target.id}`;
            links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === id));
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      secs.forEach((s) => io.observe(s));
    }
  }

  // 2. Corporate Engineering Studio Inspector (used in corporate.html)
  function initStudio() {
    const stageImage = $('stageImage');
    const specimenIndex = $('specimenIndex');
    const modelSelector = $('modelSelector');
    if (!stageImage || !specimenIndex) return;

    let activeDiv = 'mirrors';
    let activeId = SPECIMENS[0].id;

    function renderIndex() {
      specimenIndex.innerHTML = SPECIMENS.map(
        (s) => `
        <button type="button" class="index-row ${s.id === activeId ? 'is-active' : ''}" data-pick-id="${s.id}">
          <span class="index-row__code" dir="ltr">${s.code}</span>
          <span class="index-row__title">${s.title}</span>
          <span class="index-row__dept">${DIVISIONS[s.div].label}</span>
          <span class="index-row__volt" dir="ltr">${s.voltage}</span>
          <span class="index-row__arrow" aria-hidden="true">←</span>
        </button>
      `
      ).join('');
    }

    function renderPills() {
      if (!modelSelector) return;
      const items = SPECIMENS.filter((s) => s.div === activeDiv);
      modelSelector.innerHTML = items
        .map(
          (s) => `
          <button type="button" class="model-btn ${s.id === activeId ? 'is-active' : ''}" data-pick-id="${s.id}">
            ${s.title}
          </button>
        `
        )
        .join('');
    }

    function select(id, animate = true) {
      const item = SPECIMENS.find((s) => s.id === id);
      if (!item) return;
      activeId = item.id;
      activeDiv = item.div;

      document.querySelectorAll('.div-tab').forEach((t) => {
        const act = t.dataset.div === activeDiv;
        t.classList.toggle('is-active', act);
        t.setAttribute('aria-selected', String(act));
      });

      if (animate && stageImage.getAttribute('src') !== item.image) {
        stageImage.classList.add('is-swapping');
        setTimeout(() => {
          stageImage.src = item.image;
          stageImage.alt = item.title;
          stageImage.classList.remove('is-swapping');
        }, 160);
      } else {
        stageImage.src = item.image;
        stageImage.alt = item.title;
      }

      if ($('stageCode')) $('stageCode').textContent = item.code;
      if ($('stageGrade')) $('stageGrade').textContent = item.grade;
      if ($('stageDept')) $('stageDept').textContent = DIVISIONS[item.div].full;
      if ($('stageTitle')) $('stageTitle').textContent = item.title;
      if ($('stageDesc')) $('stageDesc').textContent = item.desc;
      if ($('specVehicles')) $('specVehicles').textContent = item.vehicles;
      if ($('specVoltage')) $('specVoltage').textContent = item.voltage;
      if ($('specMaterial')) $('specMaterial').textContent = item.material;
      if ($('specStandard')) $('specStandard').textContent = item.standard;

      renderPills();
      renderIndex();
    }

    document.querySelectorAll('.div-tab').forEach((t) =>
      t.addEventListener('click', () => {
        const first = SPECIMENS.find((s) => s.div === t.dataset.div);
        if (first) select(first.id, true);
      })
    );

    if (modelSelector) {
      modelSelector.addEventListener('click', (e) => {
        const b = e.target.closest('[data-pick-id]');
        if (b) select(b.dataset.pickId, true);
      });
    }

    specimenIndex.addEventListener('click', (e) => {
      const r = e.target.closest('[data-pick-id]');
      if (r) select(r.dataset.pickId, true);
    });

    select(activeId, false);
  }

  // 3. Filterable 8-Specimen Showcase + Datasheet Modal (used in landing.html & luxury.html)
  function initShowcaseGrid() {
    const grid = $('specimenGrid');
    const modal = $('datasheetModal');

    function openDatasheet(id) {
      if (!modal) return;
      const s = SPECIMENS.find((x) => x.id === id);
      if (!s) return;
      $('dsCode').textContent = s.code;
      $('dsTitle').textContent = s.title;
      $('dsBody').innerHTML = `
        <div class="ds-hero">
          <div class="ds-media"><img src="${s.image}" alt="${s.title}" /></div>
          <p class="ds-desc">${s.desc}</p>
        </div>
        <table class="ds-table">
          <tr><th>دپارتمان تولید</th><td>${DIVISIONS[s.div].label}</td></tr>
          <tr><th>پلتفرم خودروساز</th><td>${s.platform}</td></tr>
          <tr><th>خودروهای سازگار</th><td>${s.vehicles}</td></tr>
          <tr><th>مشخصه الکتریکی</th><td dir="ltr">${s.voltage}</td></tr>
          <tr><th>متریال و ساختار</th><td>${s.material}</td></tr>
          <tr><th>استاندارد کیفی</th><td>${s.standard}</td></tr>
        </table>
      `;
      modal.hidden = false;
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeDatasheet() {
      if (!modal) return;
      modal.hidden = true;
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    if (modal) {
      if ($('closeDsModal')) $('closeDsModal').addEventListener('click', closeDatasheet);
      if ($('dsCloseBtn')) $('dsCloseBtn').addEventListener('click', closeDatasheet);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeDatasheet();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) closeDatasheet();
      });
      document.body.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-ds-id]');
        if (trigger) openDatasheet(trigger.dataset.dsId);
      });
    }

    if (!grid) return;
    let activeFilter = 'all';

    function render() {
      const items = activeFilter === 'all' ? SPECIMENS : SPECIMENS.filter((s) => s.div === activeFilter);
      grid.innerHTML = items
        .map(
          (s) => `
          <article class="lp-card">
            <div class="lp-card__media" data-ds-id="${s.id}" role="button" tabindex="0">
              <span class="lp-code" dir="ltr">${s.code}</span>
              <span class="lp-grade">${s.platform}</span>
              <img src="${s.image}" alt="${s.title}" loading="lazy" />
            </div>
            <div class="lp-card__body">
              <span class="lp-card__dept">${DIVISIONS[s.div].label}</span>
              <h3 class="lp-card__title">${s.title}</h3>
              <p class="lp-card__veh">${s.vehicles}</p>
              <div class="lp-card__meta">
                <span dir="ltr">${s.voltage}</span>
                <span>${s.testStd}</span>
              </div>
              <button type="button" class="lp-card__btn" data-ds-id="${s.id}">
                <span>مشاهده مشخصات فنی</span>
                <span aria-hidden="true">←</span>
              </button>
            </div>
          </article>
        `
        )
        .join('');
    }

    document.querySelectorAll('[data-lp-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.lpFilter;
        document.querySelectorAll('[data-lp-filter]').forEach((b) => {
          const act = b === btn;
          b.classList.toggle('is-active', act);
          b.setAttribute('aria-selected', String(act));
        });
        render();
      });
    });

    render();
  }

  // 4. Interactive Era Toggle (used in landing.html)
  function initEraToggle() {
    const btns = document.querySelectorAll('[data-era-toggle]');
    const panels = document.querySelectorAll('[data-era-panel]');
    if (!btns.length) return;

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.eraToggle;
        btns.forEach((b) => {
          const act = b === btn;
          b.classList.toggle('is-active', act);
          b.setAttribute('aria-selected', String(act));
        });
        panels.forEach((p) => {
          p.hidden = p.dataset.eraPanel !== target;
        });
      });
    });
  }

  // 4b. Innovative 4-Blade Expanding Luxury Vitrine (Desktop Pillars + Collapsible Animated Mobile Accordion)
  function initLuxuryAtelier() {
    const vault = $('luxVault');
    if (!vault) return;
    const blades = Array.from(vault.querySelectorAll('.blade'));
    const mqMobile = window.matchMedia('(max-width: 1080px)');

    // Pre-decode all 4 vitrine images eagerly so opening any blade has zero decode delay
    vault.querySelectorAll('.vitrine__orb img').forEach((img) => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
    });

    function setExpanded(targetBlade) {
      blades.forEach((b) => {
        const active = b === targetBlade;
        b.classList.toggle('is-expanded', active);
        b.setAttribute('aria-selected', String(active));
        b.setAttribute('aria-expanded', String(active));
      });
    }

    // On mobile/tablet accordion, start all 4 cards collapsed by default
    if (mqMobile.matches) {
      setExpanded(null);
    }

    // Keep state sensible when crossing desktop/mobile breakpoint
    const onBreakpointChange = (e) => {
      if (e.matches) {
        setExpanded(null);
      } else if (!blades.some((b) => b.classList.contains('is-expanded'))) {
        setExpanded(blades[0]);
      }
    };
    if (mqMobile.addEventListener) mqMobile.addEventListener('change', onBreakpointChange);

    function activate(blade) {
      const isOpen = blade.classList.contains('is-expanded');
      if (mqMobile.matches) {
        // Toggle open/close on mobile so all 4 cards can be closed
        setExpanded(isOpen ? null : blade);
        return;
      }
      if (isOpen) return;
      setExpanded(blade);
    }

    blades.forEach((blade) => {
      blade.addEventListener('click', (e) => {
        if (e.target.closest('[data-ds-id], [data-category-filter]')) return;
        activate(blade);
      });
      blade.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        if (e.target.closest('[data-ds-id], [data-category-filter]')) return;
        e.preventDefault();
        activate(blade);
      });
    });
  }

  // 5. Interactive Iran 31-Province Dealership Map (Shared across all 3 designs)
  function initIranMap() {
    const data = window.IRAN_DEALER_MAP;
    const mapWrap = $('iranMapWrap');
    if (!data || !mapWrap) return;

    const tooltip = $('mapTooltip');
    const nameEl = $('selectedProvinceName');
    const badgeEl = $('selectedProvinceBadge');
    const hubEl = $('selectedProvinceHub');
    const listEl = $('selectedProvinceList');
    const chipsEl = $('provinceQuickChips');

    const byId = new Map(data.provinces.map((p) => [p.id, p]));
    const active = data.provinces
      .filter((p) => p.reps.length > 0)
      .sort((a, b) => b.reps.length - a.reps.length || a.name.localeCompare(b.name, 'fa'));

    const totalReps = active.reduce((s, p) => s + p.reps.length, 0);
    if ($('dealerTotalProvinces')) $('dealerTotalProvinces').textContent = toFa(active.length);
    if ($('dealerTotalCount')) $('dealerTotalCount').textContent = toFa(totalReps);

    let selectedId = 'tehran';
    const tier = (n) => (n >= 3 ? 3 : n === 2 ? 2 : n === 1 ? 1 : 0);

    mapWrap.insertAdjacentHTML(
      'afterbegin',
      `
      <svg class="iran-svg" viewBox="${data.viewBox}" role="img" aria-label="نقشه نمایندگی‌های شرکت مهندسی برازش صنعت در ایران">
        <g class="iran-svg__seas" aria-hidden="true">${data.seas.map((s) => `<path d="${s.d}" />`).join('')}</g>
        <g class="iran-svg__provinces">
          ${data.provinces
            .map((p) => {
              const n = p.reps.length;
              const lbl = n > 0 ? `${p.name}: ${toFa(n)} نمایندگی فعال` : `${p.name}: بدون نمایندگی فعال`;
              return `<path class="iran-province iran-province--t${tier(n)} ${p.id === selectedId ? 'is-active' : ''}" data-province-id="${p.id}" d="${p.d}" tabindex="0" role="button" aria-label="${lbl}" />`;
            })
            .join('')}
        </g>
        <g class="iran-svg__islands" aria-hidden="true">${data.islands.map((i) => `<polygon points="${i.points}" />`).join('')}</g>
        <g class="iran-svg__pins">
          ${active
            .map((p) => {
              const n = p.reps.length;
              const hub = Boolean(p.hub);
              return `
                <g class="map-pin ${hub ? 'map-pin--hub' : ''} ${p.id === selectedId ? 'is-active' : ''}" data-province-id="${p.id}" transform="translate(${p.x}, ${p.y})">
                  ${hub ? '<circle class="map-pin__pulse" r="24" />' : ''}
                  <circle class="map-pin__circle" r="${n >= 3 ? 19 : 16}" />
                  <text class="map-pin__count" y="1" text-anchor="middle" dominant-baseline="central">${toFa(n)}</text>
                </g>
              `;
            })
            .join('')}
        </g>
      </svg>
    `
    );

    if (chipsEl) {
      chipsEl.innerHTML = active
        .map(
          (p) => `
          <button type="button" class="prov-btn ${p.id === selectedId ? 'is-active' : ''}" data-province-id="${p.id}">
            ${p.name}<span>(${toFa(p.reps.length)})</span>
          </button>
        `
        )
        .join('');
    }

    function selectProvince(id) {
      const p = byId.get(id);
      if (!p) return;
      selectedId = p.id;

      mapWrap.querySelectorAll('[data-province-id]').forEach((n) => {
        n.classList.toggle('is-active', n.dataset.provinceId === selectedId);
      });
      if (chipsEl) {
        chipsEl.querySelectorAll('[data-province-id]').forEach((c) => {
          c.classList.toggle('is-active', c.dataset.provinceId === selectedId);
        });
      }

      const n = p.reps.length;
      if (nameEl) nameEl.textContent = p.name;
      if (badgeEl) {
        badgeEl.textContent = n > 0 ? `${toFa(n)} نمایندگی فعال` : 'آماده پذیرش نمایندگی';
        badgeEl.classList.toggle('is-empty', n === 0);
      }

      if (hubEl) {
        if (p.hub) {
          hubEl.hidden = false;
          hubEl.innerHTML = `محور اصلی برازش صنعت: <strong>${p.hub}</strong>`;
        } else {
          hubEl.hidden = true;
        }
      }

      if (listEl) {
        if (n === 0) {
          listEl.innerHTML = `
            <div class="rep-empty">
              در حال حاضر نمایندگی ثبت‌شده‌ای در استان <strong>${p.name}</strong> درج نشده است. برای دریافت شرایط نمایندگی با دفتر مرکزی تماس بگیرید.
              <br />
              <a href="tel:+982188709586" dir="ltr">021-88709586</a>
            </div>
          `;
        } else {
          listEl.innerHTML = p.reps
            .map(
              (rep) => `
              <article class="rep-row">
                <div class="rep-row__top">
                  <h4>${rep.name}</h4>
                  <span>${rep.city}</span>
                </div>
                <p>${rep.address}</p>
                <a href="tel:${rep.phone.replace(/[^0-9+]/g, '')}" dir="ltr">${rep.phone}</a>
              </article>
            `
            )
            .join('');
        }
      }
    }

    if (tooltip) {
      mapWrap.addEventListener('mousemove', (e) => {
        const t = e.target.closest('[data-province-id]');
        if (!t) {
          tooltip.hidden = true;
          return;
        }
        const p = byId.get(t.dataset.provinceId);
        if (!p) return;
        const rect = mapWrap.getBoundingClientRect();
        tooltip.innerHTML = `<strong>${p.name}</strong><span>${p.reps.length > 0 ? `${toFa(p.reps.length)} نمایندگی فعال` : 'بدون نمایندگی فعال'}</span>`;
        tooltip.style.left = `${e.clientX - rect.left}px`;
        tooltip.style.top = `${e.clientY - rect.top}px`;
        tooltip.hidden = false;
      });
      mapWrap.addEventListener('mouseleave', () => {
        tooltip.hidden = true;
      });
    }

    mapWrap.addEventListener('click', (e) => {
      const t = e.target.closest('[data-province-id]');
      if (t) selectProvince(t.dataset.provinceId);
    });

    mapWrap.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const t = e.target.closest('[data-province-id]');
      if (t) {
        e.preventDefault();
        selectProvince(t.dataset.provinceId);
      }
    });

    if (chipsEl) {
      chipsEl.addEventListener('click', (e) => {
        const c = e.target.closest('[data-province-id]');
        if (c) selectProvince(c.dataset.provinceId);
      });
    }

    selectProvince(selectedId);
  }

  // 6. Scroll Reveals & Animated Counters
  function initMotion() {
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const ro = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add('is-visible');
              ro.unobserve(en.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      reveals.forEach((r) => ro.observe(r));
    } else {
      reveals.forEach((r) => r.classList.add('is-visible'));
    }

    const counters = document.querySelectorAll('[data-counter]');
    const runCounter = (node) => {
      const target = Number(node.dataset.counter || 0);
      const suffix = node.dataset.suffix || '';
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / 880, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        node.textContent = `${toFa(Math.round(target * eased))}${suffix}`;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in window) {
      const co = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              runCounter(en.target);
              co.unobserve(en.target);
            }
          });
        },
        { threshold: 0.3 }
      );
      counters.forEach((c) => co.observe(c));
    } else {
      counters.forEach(runCounter);
    }
  }

  /* ========================================================================
     6.5. LUXURY HERO MULTI-LAYER PARALLAX (Scroll + Subtle Pointer Depth)
     ======================================================================== */
  function initHeroParallax() {
    const hero = document.querySelector('.lux-hero');
    if (!hero) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

    const state = {
      scroll: 0,
      targetScroll: 0,
      mx: 0,
      my: 0,
      targetMx: 0,
      targetMy: 0,
      rafId: 0
    };

    const getProgress = (y) => {
      const h = hero.offsetHeight || window.innerHeight || 800;
      return Math.max(0, Math.min(1.2, y / h));
    };

    const apply = () => {
      const p = getProgress(state.scroll);
      const h = hero.offsetHeight || window.innerHeight || 800;

      // Background glides slower downward with subtle cinematic zoom
      const bgY = Math.min(h * 0.38, state.scroll * 0.42);
      const bgScale = 1 + Math.min(p, 1) * 0.11;

      // Ambient emerald/gold light veil floats at mid-depth
      const glowY = Math.min(h * 0.24, state.scroll * 0.24);

      // Foreground typography drifts softly upward and fades as hero exits
      const contentY = -Math.min(110, state.scroll * 0.16);
      const contentOp = Math.max(0.08, 1 - Math.max(0, p - 0.08) * 1.25);

      // Scroll cue fades out quickly on initial scroll
      const scrollOp = Math.max(0, 0.78 * (1 - state.scroll / 220));

      hero.style.setProperty('--hero-bg-y', `${bgY.toFixed(2)}px`);
      hero.style.setProperty('--hero-bg-scale', bgScale.toFixed(4));
      hero.style.setProperty('--hero-glow-y', `${glowY.toFixed(2)}px`);
      hero.style.setProperty('--hero-content-y', `${contentY.toFixed(2)}px`);
      hero.style.setProperty('--hero-content-op', contentOp.toFixed(3));
      hero.style.setProperty('--hero-scroll-op', scrollOp.toFixed(3));
      hero.style.setProperty('--hero-mx', `${state.mx.toFixed(2)}px`);
      hero.style.setProperty('--hero-my', `${state.my.toFixed(2)}px`);
    };

    const tick = () => {
      state.scroll += (state.targetScroll - state.scroll) * 0.14;
      state.mx += (state.targetMx - state.mx) * 0.08;
      state.my += (state.targetMy - state.my) * 0.08;
      apply();

      const settled =
        Math.abs(state.targetScroll - state.scroll) < 0.25 &&
        Math.abs(state.targetMx - state.mx) < 0.08 &&
        Math.abs(state.targetMy - state.my) < 0.08;

      if (settled) {
        state.scroll = state.targetScroll;
        state.mx = state.targetMx;
        state.my = state.targetMy;
        apply();
        state.rafId = 0;
        return;
      }
      state.rafId = requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (!state.rafId) state.rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const limit = (hero.offsetHeight || window.innerHeight || 900) * 1.25;
      state.targetScroll = Math.max(0, Math.min(window.scrollY || 0, limit));
      schedule();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    if (finePointer) {
      hero.addEventListener(
        'pointermove',
        (e) => {
          const rect = hero.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          state.targetMx = nx * 16;
          state.targetMy = ny * 12;
          schedule();
        },
        { passive: true }
      );
      hero.addEventListener('pointerleave', () => {
        state.targetMx = 0;
        state.targetMy = 0;
        schedule();
      });
    }

    onScroll();
  }

  /* ========================================================================
     6.6. LUXURY CERTIFICATES LIGHTBOX GALLERY
     ======================================================================== */
  function initCertLightbox() {
    const modal = $('certModal');
    const allCards = Array.from(document.querySelectorAll('[data-cert-src]'));
    if (!modal || !allCards.length) return;

    const primaryGroup = document.querySelector('.cert-group');
    const uniqueCards = primaryGroup
      ? Array.from(primaryGroup.querySelectorAll('[data-cert-src]'))
      : allCards;

    const imgEl = $('certModalImg');
    const codeEl = $('certModalCode');
    const titleEl = $('certModalTitle');
    const issuerEl = $('certModalIssuer');
    const closeBtn = $('closeCertModal');
    const prevBtn = $('certPrevBtn');
    const nextBtn = $('certNextBtn');

    let currentIdx = 0;

    function show(idx) {
      currentIdx = (idx + uniqueCards.length) % uniqueCards.length;
      const card = uniqueCards[currentIdx];
      if (imgEl) {
        imgEl.src = card.dataset.certSrc || '';
        imgEl.alt = card.dataset.certTitle || '';
      }
      if (codeEl) codeEl.textContent = card.dataset.certCode || '';
      if (titleEl) titleEl.textContent = card.dataset.certTitle || '';
      if (issuerEl) issuerEl.textContent = card.dataset.certIssuer || '';
    }

    function open(idx) {
      show(idx);
      modal.hidden = false;
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function close() {
      modal.hidden = true;
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    allCards.forEach((card, fallbackIdx) => {
      const idx = card.dataset.certIndex !== undefined ? Number(card.dataset.certIndex) : fallbackIdx % uniqueCards.length;
      card.addEventListener('click', () => open(idx));
    });

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', () => show(currentIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => show(currentIdx + 1));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });
    document.addEventListener('keydown', (e) => {
      if (modal.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(currentIdx - 1);
      if (e.key === 'ArrowLeft') show(currentIdx + 1);
    });
  }

  initNavigation();
  initStudio();
  initShowcaseGrid();
  initEraToggle();
  initLuxuryAtelier();
  initIranMap();
  initMotion();
  initHeroParallax();
  initCertLightbox();
})();
