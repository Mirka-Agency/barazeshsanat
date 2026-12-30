import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { type Lang } from '../data/siteData';
import { UI_COPY } from '../data/uiCopy';

interface InteractiveOpticsLabProps {
  lang: Lang;
  onRequestLabTesting?: () => void;
}

type OpticsMode = 'reflector' | 'mirror';

export function InteractiveOpticsLab({ lang, onRequestLabTesting }: InteractiveOpticsLabProps) {
  const [mode, setMode] = useState<OpticsMode>('reflector');
  // Live user-controlled optical parameter:
  // In reflector mode: beam leveling offset (-6 to +6 deg)
  // In mirror mode: convex radius factor (1200mm to 1800mm simulated curvature)
  const [dial, setDial] = useState<number>(0);

  const angleOffset = dial * 2.4; // pixels of vertical beam tilt at cut-off plane
  const curvatureDepth = 224 + dial * 2.2; // convex arc control point X

  const readoutLabel =
    mode === 'reflector'
      ? lang === 'fa'
        ? `تنظیم زاویه پرتو (HLLD): ${dial > 0 ? `+${dial}` : dial}°`
        : `Beam Leveling Tilt (HLLD): ${dial > 0 ? `+${dial}` : dial}°`
      : lang === 'fa'
        ? `شعاع انحنای لنز محدب: ${1400 - dial * 35} mm`
        : `Convex Lens Radius (R): ${1400 - dial * 35} mm`;

  const fovPercent = Math.round(42 + dial * 1.8);

  return (
    <div className="optics-sim">
      <div className="optics-sim__side">
        <div className="optics-sim__top">
          <h3 className="optics-sim__title">{UI_COPY.lab.opticsTitle[lang]}</h3>
          <div className="optics-sim__modes" role="group" aria-label={UI_COPY.lab.opticsTitle[lang]}>
            {UI_COPY.lab.opticsModes.map((m) => (
              <button
                key={m.id}
                type="button"
                className="optics-sim__tab"
                aria-pressed={mode === m.id}
                onClick={() => {
                  setMode(m.id as OpticsMode);
                  setDial(0);
                }}
              >
                {m.label[lang]}
              </button>
            ))}
          </div>
        </div>

        <p className="optics-sim__desc">{UI_COPY.lab.opticsNotes[mode][lang]}</p>

        <div className="optics-sim__slider-box">
          <div className="optics-sim__slider-head">
            <label htmlFor="optics-dial-range" className="optics-sim__slider-label">
              <SlidersHorizontal size={15} aria-hidden="true" />
              <span>{readoutLabel}</span>
            </label>
            <span className="optics-sim__telemetry tech-code">
              {mode === 'reflector'
                ? `ECE Cut-Off ${dial === 0 ? '0.0%' : `${(dial * -0.25).toFixed(2)}%`}`
                : `FOV ${fovPercent}°`}
            </span>
          </div>
          <input
            id="optics-dial-range"
            type="range"
            min={-5}
            max={5}
            step={1}
            value={dial}
            onChange={(e) => setDial(Number(e.target.value))}
            className="optics-sim__range"
          />
        </div>

        {onRequestLabTesting && (
          <div>
            <button type="button" className="btn btn--primary" onClick={onRequestLabTesting}>
              {UI_COPY.lab.labCta[lang]}
            </button>
          </div>
        )}
      </div>

      <div className="optics-sim__canvas">
        {mode === 'reflector' ? (
          <svg
            className="optics-sim__svg"
            viewBox="0 0 600 240"
            role="img"
            aria-label={
              lang === 'fa'
                ? 'شبیه‌ساز تعاملی پرتو نور رفلکتور آلومینیوم تحت خلاء'
                : 'Interactive optical ray-trace diagram of vacuum-aluminized BMC headlamp reflector'
            }
          >
            <defs>
              <linearGradient id="beamFill" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.18" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Optical axis */}
            <line
              x1="56"
              y1="120"
              x2="565"
              y2="120"
              stroke="var(--ink-muted)"
              strokeOpacity="0.35"
              strokeWidth="1"
              strokeDasharray="5 5"
            />

            {/* Soft collimated beam envelope */}
            <polygon
              points={`156,64 544,${64 + angleOffset} 544,${176 + angleOffset} 156,176`}
              fill="url(#beamFill)"
            />

            {/* BMC Reflector Housing + Vacuum Aluminum Layer */}
            <path
              d="M 192 42 Q 78 120 192 198"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <path
              d="M 196 46 Q 86 120 196 194"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Light source filament */}
            <circle cx="176" cy="120" r="6" fill="var(--accent)" />
            <circle cx="176" cy="120" r="12" fill="none" stroke="var(--accent)" strokeOpacity="0.32" strokeWidth="1.5" />

            {/* Live Collimated Rays */}
            <g fill="none" stroke="var(--accent)" strokeWidth="1.8">
              <polyline points={`176,120 156,64 544,${64 + angleOffset}`} />
              <polyline points={`176,120 142,92 544,${92 + angleOffset}`} />
              <polyline points={`176,120 142,148 544,${148 + angleOffset}`} />
              <polyline points={`176,120 156,176 544,${176 + angleOffset}`} />
            </g>

            {/* UV Hardcoated Polycarbonate Lens */}
            <path
              d="M 282 36 Q 298 120 282 204"
              fill="none"
              stroke="var(--ink-secondary)"
              strokeWidth="2.4"
            />

            {/* Photometric Cut-Off Plane */}
            <line
              x1="544"
              y1="40"
              x2="544"
              y2="200"
              stroke="var(--ink)"
              strokeOpacity="0.55"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />

            <g fontFamily="Public Sans, system-ui, sans-serif" fontSize="11" fontWeight="600" fill="var(--ink-secondary)">
              <text x="24" y="30">BMC + Vacuum Aluminum</text>
              <text x="246" y="26">UV PC Lens</text>
              <text x="466" y="28">ECE Cut-Off</text>
              <text x="424" y="224">Collimated Optical Beam</text>
            </g>
          </svg>
        ) : (
          <svg
            className="optics-sim__svg"
            viewBox="0 0 600 240"
            role="img"
            aria-label={
              lang === 'fa'
                ? 'شبیه‌ساز میدان دید لنز محدب کروم تحت خلاء آینه جانبی'
                : 'Interactive field-of-view ray-trace for vacuum-chromed convex exterior mirror'
            }
          >
            <defs>
              <linearGradient id="fovFill" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.16" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Expanded Field-of-View cone */}
            <polygon
              points={`208,76 544,${32 - dial * 3} 544,${208 + dial * 3} 208,164`}
              fill="url(#fovFill)"
            />

            {/* Convex mirror glass + Vacuum Chrome Layer */}
            <path
              d={`M 192 44 Q ${curvatureDepth} 120 192 196`}
              fill="none"
              stroke="var(--ink)"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <path
              d={`M 196 46 Q ${curvatureDepth + 4} 120 196 194`}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Virtual center of curvature */}
            <circle cx={112 - dial * 4} cy="120" r="4.5" fill="none" stroke="var(--ink-muted)" strokeWidth="1.5" />
            <g stroke="var(--ink-muted)" strokeOpacity="0.4" strokeWidth="1.2" strokeDasharray="4 4">
              <line x1={112 - dial * 4} y1="120" x2="208" y2="76" />
              <line x1={112 - dial * 4} y1="120" x2="212" y2="120" />
              <line x1={112 - dial * 4} y1="120" x2="208" y2="164" />
            </g>

            {/* Incident wide-angle rays reflected to driver's eye */}
            <g fill="none" stroke="var(--accent)" strokeWidth="1.8">
              <polyline points={`544,${32 - dial * 3} 208,76 492,122`} />
              <polyline points="548,120 212,120 492,122" />
              <polyline points={`544,${208 + dial * 3} 208,164 492,122`} />
            </g>

            {/* Driver Observation Point */}
            <circle cx="492" cy="122" r="6" fill="var(--ink)" />
            <circle cx="492" cy="122" r="11.5" fill="none" stroke="var(--ink)" strokeOpacity="0.28" strokeWidth="1.5" />

            <g fontFamily="Public Sans, system-ui, sans-serif" fontSize="11" fontWeight="600" fill="var(--ink-secondary)">
              <text x="52" y="28">Controlled Curvature (R)</text>
              <text x="150" y="224">Vacuum Chrome Lens</text>
              <text x="424" y="28">Wide Peripheral FOV</text>
              <text x="434" y="224">ISO/IEC 17025</text>
            </g>
          </svg>
        )}
      </div>
    </div>
  );
}
