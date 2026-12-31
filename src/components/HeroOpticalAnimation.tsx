import { useEffect, useState, type PointerEvent } from 'react';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { type CategoryId, type Lang } from '../data/siteData';

type SceneId = 'headlamp' | 'mirror' | 'electronics';

interface HeroOpticalAnimationProps {
  lang: Lang;
  onJumpToDivision: (category: CategoryId) => void;
}

interface SceneMeta {
  id: SceneId;
  category: Exclude<CategoryId, 'all'>;
  label: { fa: string; en: string };
  title: { fa: string; en: string };
  detail: { fa: string; en: string };
  chips: Array<{ fa: string; en: string }>;
}

const SCENES: SceneMeta[] = [
  {
    id: 'headlamp',
    category: 'light',
    label: { fa: 'اپتیک و چراغ جلو', en: 'Projector Optics' },
    title: { fa: 'متالایزینگ آلومینیوم خلاء و همگرایی نور ECE', en: 'Vacuum Aluminum & ECE Collimation' },
    detail: {
      fa: 'تزریق کامپوزیت حرارتی BMC، پوشش آلومینیوم تحت خلاء و عدسی پلی‌کربنات با لاک محافظ UV.',
      en: 'Thermoset BMC reflector with vacuum-deposited aluminum and UV-hardcoated polycarbonate optics.',
    },
    chips: [
      { fa: 'آلومینیوم تحت خلاء', en: 'Vacuum Al PVD' },
      { fa: 'کات‌آف استاندارد ECE', en: 'ECE R112 Cut-Off' },
      { fa: 'طلق UV مقاوم', en: 'UV Hardcoat' },
    ],
  },
  {
    id: 'mirror',
    category: 'mirror',
    label: { fa: 'آینه جانبی برقی', en: 'Exterior Mirror' },
    title: { fa: 'لنز کروم تحت خلاء و میدان دید ISO/IEC 17025', en: 'Vacuum Chrome Lens · ISO/IEC 17025' },
    detail: {
      fa: 'شعاع انحنای کنترل‌شده بدون اعوجاج تصویر، راهنمای LED یکپارچه و تست شوک حرارتی.',
      en: 'Calibrated convex curvature eliminating blind-spot distortion, paired with sequential LED signaling.',
    },
    chips: [
      { fa: 'کروم تحت خلاء', en: 'Chrome PVD Lens' },
      { fa: 'آزمایشگاه ۱۷۰۲۵', en: 'ISO/IEC 17025' },
      { fa: 'راهنمای LED خطی', en: 'Sequential LED' },
    ],
  },
  {
    id: 'electronics',
    category: 'epart',
    label: { fa: 'الکترونیک و تولید', en: 'Electronics & Plant' },
    title: { fa: 'زنجیره یکپارچه از قالب CNC تا بردهای SMD', en: 'Vertical Autonomy: CNC to SMD' },
    detail: {
      fa: 'قالب‌سازی CNC، جوش التراسونیک و مونتاژ کلیدهای خودرو با آزمون الکتریکی ۱۰۰٪ خط تولید.',
      en: 'In-house CNC tooling, ultrasonic sealing, and automotive switch banks with 100% EOL testing.',
    },
    chips: [
      { fa: 'استاندارد IATF 16949', en: 'IATF 16949' },
      { fa: 'آزمون ۱۰۰٪ خط', en: '100% EOL QC' },
      { fa: 'مجتمع ۱.۵ هکتاری قم', en: '1.5 Ha Qom Plant' },
    ],
  },
];

export function HeroOpticalAnimation({ lang, onJumpToDivision }: HeroOpticalAnimationProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });

  const ArrowIcon = lang === 'fa' ? ArrowUpLeft : ArrowUpRight;
  const activeScene = SCENES[activeIndex] ?? SCENES[0];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches || !autoCycle) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SCENES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [autoCycle]);

  const handleSelectScene = (index: number) => {
    setActiveIndex(index);
    setAutoCycle(false);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setPointer({ x, y });
  };

  return (
    <div className="atelier-stage">
      <div
        className="hero-anim-stage"
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setPointer({ x: 50, y: 50 })}
        style={
          {
            '--mx': `${pointer.x}%`,
            '--my': `${pointer.y}%`,
          } as React.CSSProperties
        }
      >
        {/* Subtle Interactive Daylight Refraction Glow */}
        <div className="hero-anim-glow" aria-hidden="true" />

        {/* Floating Spec Telemetry Pills */}
        <div className="hero-anim-badges" aria-hidden="true">
          {activeScene.chips.map((chip) => (
            <span key={chip.en} className="hero-anim-badge">
              <span className="hero-anim-badge__dot" />
              <span>{chip[lang]}</span>
            </span>
          ))}
        </div>

        {/* SCENE 1: PROJECTOR HEADLAMP OPTICS ANIMATION */}
        <div className={`hero-anim-scene${activeScene.id === 'headlamp' ? ' is-active' : ''}`}>
          <svg
            className="hero-anim-svg"
            viewBox="0 0 680 380"
            role="img"
            aria-label={
              lang === 'fa'
                ? 'انیمیشن مهندسی همگرایی پرتو نور در چراغ پروژکتوری و رفلکتور آلومینیوم خلاء'
                : 'Animated engineering schematic of projector headlamp optical beam collimation'
            }
          >
            <defs>
              <linearGradient id="beamGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.26" />
                <stop offset="55%" stopColor="var(--accent-secondary)" stopOpacity="0.11" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="chromeArc" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--ink)" />
                <stop offset="50%" stopColor="var(--accent)" />
                <stop offset="100%" stopColor="var(--ink)" />
              </linearGradient>
              <radialGradient id="ledCore" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.95" />
                <stop offset="45%" stopColor="var(--accent-bright)" stopOpacity="0.35" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Architectural Measurement Grid */}
            <g stroke="rgba(11,18,32,0.055)" strokeWidth="1">
              <line x1="0" y1="95" x2="680" y2="95" />
              <line x1="0" y1="190" x2="680" y2="190" />
              <line x1="0" y1="285" x2="680" y2="285" />
              <line x1="170" y1="0" x2="170" y2="380" />
              <line x1="340" y1="0" x2="340" y2="380" />
              <line x1="510" y1="0" x2="510" y2="380" />
            </g>

            {/* Volumetric Collimated Light Beam Cone */}
            <polygon
              className="anim-beam-breathe"
              points="196,102 630,90 630,290 196,278"
              fill="url(#beamGrad)"
            />

            {/* Optical Center Axis */}
            <line
              x1="76"
              y1="190"
              x2="636"
              y2="190"
              stroke="rgba(11,18,32,0.2)"
              strokeWidth="1"
              strokeDasharray="6 6"
            />

            {/* BMC Housing Outer Shell */}
            <path
              d="M 244 74 Q 82 190 244 306"
              fill="none"
              stroke="#0B1220"
              strokeWidth="9"
              strokeLinecap="round"
            />
            {/* Vacuum-Deposited Aluminum Reflective Layer */}
            <path
              d="M 250 80 Q 94 190 250 300"
              fill="none"
              stroke="url(#chromeArc)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />

            {/* Flowing Optical Rays (Animated Photon Pulses) */}
            <g fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.28">
              <polyline points="208,190 182,110 622,110" />
              <polyline points="208,190 162,148 622,148" />
              <polyline points="208,190 162,232 622,232" />
              <polyline points="208,190 182,270 622,270" />
            </g>
            <g fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" className="anim-ray-flow">
              <polyline points="208,190 182,110 622,110" />
              <polyline points="208,190 162,148 622,148" style={{ animationDelay: '-0.5s' }} />
              <polyline points="208,190 162,232 622,232" style={{ animationDelay: '-1.0s' }} />
              <polyline points="208,190 182,270 622,270" style={{ animationDelay: '-1.5s' }} />
            </g>

            {/* UV-Coated Polycarbonate Projector Lens */}
            <path
              d="M 332 72 Q 358 190 332 308"
              fill="none"
              stroke="var(--accent-secondary)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M 326 76 Q 350 190 326 304"
              fill="none"
              stroke="var(--secondary-pulse)"
              strokeWidth="8"
              strokeLinecap="round"
            />

            {/* LED Core Emitter + Breathing Halo */}
            <circle cx="208" cy="190" r="30" fill="url(#ledCore)" className="anim-core-pulse" />
            <circle cx="208" cy="190" r="8" fill="var(--accent)" />
            <circle cx="208" cy="190" r="3.5" fill="#FFFFFF" />

            {/* ECE Cut-Off Verification Plane + Moving Scanner */}
            <line
              x1="622"
              y1="78"
              x2="622"
              y2="302"
              stroke="var(--ink)"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <circle cx="622" cy="190" r="5" fill="var(--accent-secondary)" className="anim-scan-dot" />

            {/* Clean Architectural Labels */}
            <g fontFamily="Public Sans, system-ui, sans-serif" fontSize="11.5" fontWeight="600" fill="#5C6B7F">
              <text x="58" y="346">BMC + AL PVD REFLECTOR</text>
              <text x="292" y="346">UV PC LENS</text>
              <text x="524" y="346">ECE CUT-OFF</text>
            </g>
          </svg>
        </div>

        {/* SCENE 2: EXTERIOR WING MIRROR & FIELD-OF-VIEW ANIMATION */}
        <div className={`hero-anim-scene${activeScene.id === 'mirror' ? ' is-active' : ''}`}>
          <svg
            className="hero-anim-svg"
            viewBox="0 0 680 380"
            role="img"
            aria-label={
              lang === 'fa'
                ? 'انیمیشن مهندسی لنز محدب کروم تحت خلاء و زاویه دید آینه جانبی'
                : 'Animated engineering diagram of vacuum-chromed exterior mirror field of view'
            }
          >
            <defs>
              <linearGradient id="fovGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--accent-secondary)" stopOpacity="0.22" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            <g stroke="rgba(11,18,32,0.055)" strokeWidth="1">
              <line x1="0" y1="95" x2="680" y2="95" />
              <line x1="0" y1="190" x2="680" y2="190" />
              <line x1="0" y1="285" x2="680" y2="285" />
              <line x1="170" y1="0" x2="170" y2="380" />
              <line x1="340" y1="0" x2="340" y2="380" />
              <line x1="510" y1="0" x2="510" y2="380" />
            </g>

            {/* Wide Peripheral Field-of-View Sector */}
            <polygon
              className="anim-beam-breathe"
              points="250,126 624,62 624,318 250,254"
              fill="url(#fovGrad)"
            />

            {/* Expanding Optical FOV Arcs */}
            <g fill="none" stroke="var(--accent-secondary)" strokeWidth="1.5">
              <path d="M 355 112 A 145 145 0 0 1 355 268" className="anim-fov-arc" />
              <path
                d="M 435 90 A 225 225 0 0 1 435 290"
                className="anim-fov-arc"
                style={{ animationDelay: '-0.8s' }}
              />
              <path
                d="M 520 72 A 310 310 0 0 1 520 308"
                className="anim-fov-arc"
                style={{ animationDelay: '-1.6s' }}
              />
            </g>

            {/* Sculpted Mirror Housing Silhouette */}
            <path
              d="M 105 264 L 166 132 Q 194 94 252 104 L 252 276 Q 198 282 146 274 Z"
              fill="#FFFFFF"
              stroke="#0B1220"
              strokeWidth="2.5"
            />
            {/* Sequential Amber Turn Indicator Strip */}
            <line
              x1="136"
              y1="252"
              x2="232"
              y2="256"
              stroke="#F59E0B"
              strokeWidth="4.5"
              strokeLinecap="round"
              className="anim-amber-blink"
            />

            {/* Convex Vacuum-Chromed Mirror Glass Arc */}
            <path
              d="M 248 104 Q 278 190 248 276"
              fill="none"
              stroke="#0B1220"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M 253 108 Q 282 190 253 272"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Animated Reflection Sightlines */}
            <g fill="none" stroke="var(--accent)" strokeWidth="2.1" strokeLinecap="round" className="anim-ray-flow">
              <polyline points="612,78 264,140 554,192" />
              <polyline points="618,190 268,190 554,192" style={{ animationDelay: '-0.7s' }} />
              <polyline points="612,302 264,240 554,192" style={{ animationDelay: '-1.4s' }} />
            </g>

            {/* Driver Observation Point */}
            <circle cx="554" cy="192" r="16" fill="var(--accent-pulse)" className="anim-core-pulse" />
            <circle cx="554" cy="192" r="6.5" fill="var(--ink)" />
            <circle cx="554" cy="192" r="2.5" fill="#FFFFFF" />

            <g fontFamily="Public Sans, system-ui, sans-serif" fontSize="11.5" fontWeight="600" fill="#5C6B7F">
              <text x="108" y="346">AERODYNAMIC HOUSING + LED</text>
              <text x="342" y="346">CHROME PVD R1400</text>
              <text x="518" y="346">EXPANDED FOV</text>
            </g>
          </svg>
        </div>

        {/* SCENE 3: AUTOMOTIVE ELECTRONICS & VERTICAL MANUFACTURING FLOW */}
        <div className={`hero-anim-scene${activeScene.id === 'electronics' ? ' is-active' : ''}`}>
          <svg
            className="hero-anim-svg"
            viewBox="0 0 680 380"
            role="img"
            aria-label={
              lang === 'fa'
                ? 'انیمیشن جریان مدار الکترونیک خودرو و زنجیره ساخت داخل برازش صنعت'
                : 'Animated automotive SMD electronics circuit and vertical manufacturing flow'
            }
          >
            <g stroke="rgba(11,18,32,0.055)" strokeWidth="1">
              <line x1="0" y1="95" x2="680" y2="95" />
              <line x1="0" y1="190" x2="680" y2="190" />
              <line x1="0" y1="285" x2="680" y2="285" />
              <line x1="170" y1="0" x2="170" y2="380" />
              <line x1="340" y1="0" x2="340" y2="380" />
              <line x1="510" y1="0" x2="510" y2="380" />
            </g>

            {/* Static Architectural Circuit Buses */}
            <g fill="none" stroke="rgba(11,18,32,0.16)" strokeWidth="2">
              <path d="M 110 190 L 245 190 L 285 130 L 420 130 L 460 190 L 575 190" />
              <path d="M 110 190 L 245 190 L 285 250 L 420 250 L 460 190 L 575 190" />
              <line x1="110" y1="190" x2="575" y2="190" />
            </g>

            {/* Live Animated Signal Pulses Along Automotive Bus */}
            <g fill="none" stroke="var(--accent)" strokeWidth="2.8" strokeLinecap="round" className="anim-ray-flow">
              <path d="M 110 190 L 245 190 L 285 130 L 420 130 L 460 190 L 575 190" />
              <path
                d="M 110 190 L 245 190 L 285 250 L 420 250 L 460 190 L 575 190"
                stroke="var(--accent-secondary)"
                style={{ animationDelay: '-0.9s' }}
              />
              <line x1="110" y1="190" x2="575" y2="190" style={{ animationDelay: '-1.5s' }} />
            </g>

            {/* Node 1: CNC & BMC Molding */}
            <g>
              <rect x="64" y="154" width="92" height="72" rx="14" fill="#FFFFFF" stroke="var(--ink)" strokeWidth="2" />
              <circle cx="110" cy="184" r="6" fill="var(--accent)" />
              <text x="110" y="210" textAnchor="middle" fontFamily="Public Sans, system-ui, sans-serif" fontSize="11" fontWeight="700" fill="var(--ink)">
                CNC / BMC
              </text>
            </g>

            {/* Central SMD Controller Core */}
            <g>
              <rect x="292" y="148" width="116" height="84" rx="16" fill="var(--ground-dark)" />
              <rect
                x="306"
                y="162"
                width="88"
                height="56"
                rx="10"
                fill="none"
                stroke="var(--accent-bright)"
                strokeWidth="1.5"
                className="anim-core-pulse"
              />
              <text x="350" y="187" textAnchor="middle" fontFamily="Public Sans, system-ui, sans-serif" fontSize="11.5" fontWeight="700" fill="#FFFFFF">
                SMD PCB
              </text>
              <text x="350" y="205" textAnchor="middle" fontFamily="Public Sans, system-ui, sans-serif" fontSize="10" fontWeight="600" fill="var(--accent-bright)">
                SWITCHGEAR
              </text>
            </g>

            {/* Top & Bottom Sub-Modules */}
            <g>
              <circle cx="350" cy="130" r="6" fill="var(--accent)" />
              <circle cx="350" cy="250" r="6" fill="var(--accent-secondary)" />
            </g>

            {/* Node 3: 100% EOL QC Verified */}
            <g>
              <rect x="524" y="154" width="102" height="72" rx="14" fill="#FFFFFF" stroke="var(--accent-secondary)" strokeWidth="2.2" />
              <circle cx="575" cy="184" r="10" fill="var(--secondary-pulse)" className="anim-core-pulse" />
              <circle cx="575" cy="184" r="5" fill="var(--accent-secondary)" />
              <text x="575" y="210" textAnchor="middle" fontFamily="Public Sans, system-ui, sans-serif" fontSize="11" fontWeight="700" fill="var(--ink)">
                100% EOL
              </text>
            </g>

            <g fontFamily="Public Sans, system-ui, sans-serif" fontSize="11.5" fontWeight="600" fill="#5C6B7F">
              <text x="64" y="346">IN-HOUSE TOOLING</text>
              <text x="276" y="346">ULTRASONIC + SMD</text>
              <text x="518" y="346">IATF 16949 QC</text>
            </g>
          </svg>
        </div>

        {/* Subtle Progress Hairline Bar */}
        <div className="hero-anim-progress" aria-hidden="true">
          <span
            key={`${activeScene.id}-${autoCycle}`}
            className={`hero-anim-progress__bar${autoCycle ? ' is-running' : ''}`}
          />
        </div>
      </div>

      {/* Bottom Interactive HUD Readout & Scene Switcher */}
      <div className="atelier-stage__hud" aria-live="polite">
        <div className="atelier-stage__hud-main">
          <span className="atelier-stage__hud-title">{activeScene.title[lang]}</span>
          <span className="atelier-stage__hud-sub">{activeScene.detail[lang]}</span>
        </div>

        <div className="atelier-stage__hud-actions">
          <div
            className="atelier-stage__hud-tabs"
            role="group"
            aria-label={lang === 'fa' ? 'انتخاب نمای مهندسی' : 'Select animated engineering scene'}
          >
            {SCENES.map((scene, idx) => (
              <button
                key={scene.id}
                type="button"
                className="hud-chip"
                aria-pressed={activeScene.id === scene.id}
                onClick={() => handleSelectScene(idx)}
              >
                {scene.label[lang]}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="hud-jump-link"
            onClick={() => onJumpToDivision(activeScene.category)}
          >
            <span>{lang === 'fa' ? 'مشاهده کدهای فنی' : 'View OEM specs'}</span>
            <ArrowIcon size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
