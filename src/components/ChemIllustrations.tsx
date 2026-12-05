import React, {useMemo, useState} from 'react';

export const ChemAtomLogo: React.FC<{
  className?: string;
  variant?: 'light' | 'dark';
}> = ({className = 'w-8 h-8', variant = 'dark'}) => {
  const strokeMain = variant === 'light' ? '#E0F2FE' : '#0F172A';
  const strokeSub = variant === 'light' ? '#7DD3FC' : '#3B82F6';
  const accent = variant === 'light' ? '#38BDF8' : '#1D4ED8';

  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <ellipse
        cx="24"
        cy="24"
        rx="18"
        ry="7"
        transform="rotate(30 24 24)"
        stroke={strokeMain}
        strokeWidth="2"
      />
      <ellipse
        cx="24"
        cy="24"
        rx="18"
        ry="7"
        transform="rotate(-30 24 24)"
        stroke={strokeMain}
        strokeWidth="2"
      />
      <ellipse
        cx="24"
        cy="24"
        rx="18"
        ry="7"
        transform="rotate(90 24 24)"
        stroke={strokeSub}
        strokeWidth="1.5"
        strokeOpacity="0.85"
      />
      <circle cx="24" cy="24" r="3.6" fill={accent} />
    </svg>
  );
};

type PfdZoneId = 'condenser' | 'rectifying' | 'feed' | 'stripping' | 'reboiler';

const PFD_ZONES: Record<
  PfdZoneId,
  {
    code: string;
    title: string;
    metric: string;
    summary: string;
  }
> = {
  condenser: {
    code: 'E-101',
    title: 'Tepe Yoğuşturucusu & Reflü Tamburu',
    metric: 'T = 78.4 °C · P = 1.01 bar',
    summary:
      'Kolon tepesinden çıkan buharı yoğuşturur; bir kısmını geri akış (L) olarak kolona, kalanını distilat (D, x_D) olarak ürüne ayırır.',
  },
  rectifying: {
    code: 'C-101 Üst',
    title: 'Zenginleştirme (Rectifying) Bölgesi',
    metric: 'y = [R/(R+1)]x + x_D/(R+1)',
    summary:
      'Besleme rafının üstündeki raflarda yükselen buhar uçucu bileşence zenginleşir.',
  },
  feed: {
    code: 'F-100',
    title: 'Besleme Girişi & Termal Durum (q)',
    metric: 'z_F = 0.45 · q = 1.00',
    summary:
      'Karışımın kolona girdiği raf; beslemenin sıvı/buhar oranı (q) işletme doğrularının kesişim noktasını belirler.',
  },
  stripping: {
    code: 'C-101 Alt',
    title: 'Sıyırma (Stripping) Bölgesi',
    metric: "L' = L + qF · V' = V - (1-q)F",
    summary:
      'Aşağı inen sıvı akımından kalan uçucu bileşen buhar akımı ile sıyrılarak yukarı taşınır.',
  },
  reboiler: {
    code: 'E-102',
    title: 'Dip Kaynatıcısı (Reboiler)',
    metric: 'T = 109.6 °C · x_B = 0.05',
    summary:
      'Kolon tabanındaki sıvının bir bölümünü buharlaştırıp kolona geri gönderir; ağır bileşeni dip ürün (B) olarak verir.',
  },
};

/**
 * Etkileşimli Mavi Teknik Proses Akış Şeması (PFD) Önizleme Konsolu
 */
export const HeroScientificPfdIllustration: React.FC = () => {
  const [activeZone, setActiveZone] = useState<PfdZoneId>('feed');
  const [alphaSample, setAlphaSample] = useState<number>(2.5);

  const zoneInfo = PFD_ZONES[activeZone];

  const miniEqPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 24; i++) {
      const x = i / 24;
      const y = (alphaSample * x) / (1 + (alphaSample - 1) * x);
      const sx = 14 + x * 74;
      const sy = 68 - y * 54;
      pts.push(`${i === 0 ? 'M' : 'L'}${sx.toFixed(1)},${sy.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [alphaSample]);

  return (
    <div className="w-full max-w-[560px] rounded-xl bg-white dark:bg-[#0B1C38] border border-[#BFDBFE] dark:border-[#1E3A6D] overflow-hidden text-[#0F172A] dark:text-[#EFF6FF]">
      {/* Üst Kalibrasyon Çubuğu */}
      <div className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#DBEAFE] dark:border-[#1E3A6D] bg-[#EFF6FF] dark:bg-[#08152B]">
        <div className="flex items-center gap-2 text-[11px] font-mono text-[#334155] dark:text-[#93C5FD]">
          <span className="font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
            PFD C-101
          </span>
          <span aria-hidden="true">·</span>
          <span>Sürekli İkili Damıtma Kolonu</span>
        </div>

        <span className="text-[11px] font-mono tabular-nums font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
          F = D + B
        </span>
      </div>

      <div className="p-4 sm:p-5 bg-white dark:bg-[#08152B]">
        <svg
          viewBox="0 0 430 250"
          className="w-full h-auto text-[#0F172A] dark:text-[#DBEAFE]"
          role="img"
          aria-labelledby="hero-pfd-sci-title hero-pfd-sci-desc"
        >
          <title id="hero-pfd-sci-title">
            Etkileşimli Sürekli İkili Damıtma Kolonu Akış Şeması
          </title>
          <desc id="hero-pfd-sci-desc">
            Besleme hattı, zenginleştirme ve sıyırma rafları, yoğuşturucu, kaynatıcı ve canlı x-y denge eğrisini gösteren teknik mühendislik diyagramı
          </desc>

          {/* Mavi koordinat ızgarası */}
          {[40, 80, 120, 160, 200, 240].map((y) => (
            <line
              key={`h-${y}`}
              x1="8"
              y1={y}
              x2="422"
              y2={y}
              className="stroke-[#1D4ED8] dark:stroke-[#38BDF8]"
              strokeOpacity="0.09"
              strokeWidth="1"
            />
          ))}
          {[60, 120, 180, 240, 300, 360].map((x) => (
            <line
              key={`v-${x}`}
              x1={x}
              y1="8"
              x2={x}
              y2="244"
              className="stroke-[#1D4ED8] dark:stroke-[#38BDF8]"
              strokeOpacity="0.09"
              strokeWidth="1"
            />
          ))}

          {/* Kolon Gövdesi */}
          <rect
            x="148"
            y="34"
            width="66"
            height="180"
            rx="14"
            className="fill-[#EFF6FF] dark:fill-[#0B1C38] stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="1.8"
          />

          {/* Zenginleştirme Bölgesi */}
          <g
            onClick={() => setActiveZone('rectifying')}
            onMouseEnter={() => setActiveZone('rectifying')}
            className="cursor-pointer"
          >
            <rect
              x="151"
              y="46"
              width="60"
              height="58"
              rx="4"
              className={
                activeZone === 'rectifying'
                  ? 'fill-[#1D4ED8]/15 dark:fill-[#38BDF8]/20 stroke-[#1D4ED8] dark:stroke-[#38BDF8]'
                  : 'fill-transparent stroke-transparent'
              }
              strokeWidth="1"
            />
            {[60, 78, 96].map((yPos) => (
              <line
                key={yPos}
                x1="154"
                y1={yPos}
                x2="208"
                y2={yPos}
                className={
                  activeZone === 'rectifying'
                    ? 'stroke-[#1D4ED8] dark:stroke-[#38BDF8]'
                    : 'stroke-current'
                }
                strokeOpacity={activeZone === 'rectifying' ? '1' : '0.4'}
                strokeWidth="1.4"
              />
            ))}
          </g>

          {/* Sıyırma Bölgesi */}
          <g
            onClick={() => setActiveZone('stripping')}
            onMouseEnter={() => setActiveZone('stripping')}
            className="cursor-pointer"
          >
            <rect
              x="151"
              y="128"
              width="60"
              height="70"
              rx="4"
              className={
                activeZone === 'stripping'
                  ? 'fill-[#1D4ED8]/15 dark:fill-[#38BDF8]/20 stroke-[#1D4ED8] dark:stroke-[#38BDF8]'
                  : 'fill-transparent stroke-transparent'
              }
              strokeWidth="1"
            />
            {[142, 162, 182].map((yPos) => (
              <line
                key={yPos}
                x1="154"
                y1={yPos}
                x2="208"
                y2={yPos}
                className={
                  activeZone === 'stripping'
                    ? 'stroke-[#1D4ED8] dark:stroke-[#38BDF8]'
                    : 'stroke-current'
                }
                strokeOpacity={activeZone === 'stripping' ? '1' : '0.4'}
                strokeWidth="1.4"
              />
            ))}
          </g>

          {/* Besleme Hattı F */}
          <g
            onClick={() => setActiveZone('feed')}
            onMouseEnter={() => setActiveZone('feed')}
            className="cursor-pointer"
          >
            <line
              x1="153"
              y1="116"
              x2="209"
              y2="116"
              className="stroke-[#0284C7] dark:stroke-[#38BDF8]"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
            <line
              x1="20"
              y1="116"
              x2="148"
              y2="116"
              className={
                activeZone === 'feed'
                  ? 'stroke-[#1D4ED8] dark:stroke-[#38BDF8]'
                  : 'stroke-current'
              }
              strokeWidth={activeZone === 'feed' ? '2.2' : '1.6'}
            />
            <polygon
              points="148,116 139,112 139,120"
              className={
                activeZone === 'feed'
                  ? 'fill-[#1D4ED8] dark:fill-[#38BDF8]'
                  : 'fill-current'
              }
            />
            <circle
              cx="72"
              cy="116"
              r="11"
              className={`fill-white dark:fill-[#0B1C38] ${
                activeZone === 'feed'
                  ? 'stroke-[#1D4ED8] dark:stroke-[#38BDF8]'
                  : 'stroke-current'
              }`}
              strokeWidth="1.5"
            />
            <text
              x="72"
              y="119.5"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              className={`font-mono ${
                activeZone === 'feed'
                  ? 'fill-[#1D4ED8] dark:fill-[#38BDF8]'
                  : 'fill-current'
              }`}
            >
              FC
            </text>
            <text
              x="18"
              y="96"
              fontSize="10"
              fontWeight="600"
              className="font-mono fill-current"
            >
              Besleme (F, z_F, q)
            </text>
          </g>

          {/* Tepe Buhar Hattı & Yoğuşturucu E-101 */}
          <g
            onClick={() => setActiveZone('condenser')}
            onMouseEnter={() => setActiveZone('condenser')}
            className="cursor-pointer"
          >
            <polyline
              points="181,34 181,16 266,16 266,38"
              fill="none"
              className={
                activeZone === 'condenser'
                  ? 'stroke-[#1D4ED8] dark:stroke-[#38BDF8]'
                  : 'stroke-current'
              }
              strokeWidth="1.8"
            />
            <circle
              cx="266"
              cy="52"
              r="14"
              className={`fill-white dark:fill-[#0B1C38] ${
                activeZone === 'condenser'
                  ? 'stroke-[#1D4ED8] dark:stroke-[#38BDF8]'
                  : 'stroke-current'
              }`}
              strokeWidth="1.8"
            />
            <path
              d="M257,52 L263,45 L269,59 L275,52"
              fill="none"
              className={
                activeZone === 'condenser'
                  ? 'stroke-[#1D4ED8] dark:stroke-[#38BDF8]'
                  : 'stroke-current'
              }
              strokeWidth="1.4"
            />
            <line
              x1="252"
              y1="52"
              x2="214"
              y2="52"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <polygon points="214,52 222,48 222,56" fill="currentColor" />
            <text
              x="220"
              y="74"
              fontSize="9"
              className="font-mono fill-current"
              opacity="0.8"
            >
              L (R = L/D)
            </text>
            <line
              x1="280"
              y1="52"
              x2="404"
              y2="52"
              className={
                activeZone === 'condenser'
                  ? 'stroke-[#1D4ED8] dark:stroke-[#38BDF8]'
                  : 'stroke-current'
              }
              strokeWidth="1.8"
            />
            <polygon
              points="404,52 396,48 396,56"
              className={
                activeZone === 'condenser'
                  ? 'fill-[#1D4ED8] dark:fill-[#38BDF8]'
                  : 'fill-current'
              }
            />
            <text
              x="306"
              y="42"
              fontSize="10"
              fontWeight="600"
              className="font-mono fill-current"
            >
              Distilat (D, x_D)
            </text>
          </g>

          {/* Sıcaklık Göstergesi TI-101 */}
          <line
            x1="148"
            y1="52"
            x2="122"
            y2="52"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.1"
            strokeDasharray="2 2"
          />
          <circle
            cx="112"
            cy="52"
            r="10"
            className="fill-white dark:fill-[#0B1C38]"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />
          <text
            x="112"
            y="55.5"
            textAnchor="middle"
            fontSize="8"
            className="font-mono fill-current"
          >
            TI
          </text>

          {/* Dip Akımı & Kaynatıcı E-102 */}
          <g
            onClick={() => setActiveZone('reboiler')}
            onMouseEnter={() => setActiveZone('reboiler')}
            className="cursor-pointer"
          >
            <polyline
              points="181,214 181,234 266,234 266,214"
              fill="none"
              className={
                activeZone === 'reboiler'
                  ? 'stroke-[#0284C7] dark:stroke-[#38BDF8]'
                  : 'stroke-[#2563EB] dark:stroke-[#60A5FA]'
              }
              strokeWidth="1.8"
            />
            <circle
              cx="266"
              cy="200"
              r="14"
              className="fill-white dark:fill-[#0B1C38] stroke-[#0284C7] dark:stroke-[#38BDF8]"
              strokeWidth="1.8"
            />
            <path
              d="M257,200 L263,207 L269,193 L275,200"
              fill="none"
              className="stroke-[#0284C7] dark:stroke-[#38BDF8]"
              strokeWidth="1.4"
            />
            <line
              x1="252"
              y1="200"
              x2="214"
              y2="200"
              className="stroke-[#0284C7] dark:stroke-[#38BDF8]"
              strokeWidth="1.4"
              strokeDasharray="3 2"
            />
            <line
              x1="280"
              y1="200"
              x2="404"
              y2="200"
              className="stroke-[#0284C7] dark:stroke-[#38BDF8]"
              strokeWidth="1.8"
            />
            <polygon
              points="404,200 396,196 396,204"
              className="fill-[#0284C7] dark:fill-[#38BDF8]"
            />
            <text
              x="306"
              y="190"
              fontSize="10"
              fontWeight="600"
              className="font-mono fill-[#1D4ED8] dark:fill-[#38BDF8]"
            >
              Dip Ürün (B, x_B)
            </text>
          </g>

          {/* Sağ Canlı x-y Denge Eğrisi Kutusu */}
          <g transform="translate(306, 90)">
            <rect
              x="0"
              y="0"
              width="102"
              height="84"
              rx="4"
              className="fill-[#EFF6FF] dark:fill-[#0B1C38] stroke-[#93C5FD] dark:stroke-[#1E3A6D]"
              strokeWidth="1"
            />
            <line
              x1="14"
              y1="68"
              x2="88"
              y2="68"
              stroke="currentColor"
              strokeOpacity="0.5"
              strokeWidth="1"
            />
            <line
              x1="14"
              y1="14"
              x2="14"
              y2="68"
              stroke="currentColor"
              strokeOpacity="0.5"
              strokeWidth="1"
            />
            <line
              x1="14"
              y1="68"
              x2="88"
              y2="14"
              stroke="currentColor"
              strokeOpacity="0.35"
              strokeDasharray="3 2"
              strokeWidth="1"
            />
            <path
              d={miniEqPath}
              fill="none"
              className="stroke-[#1D4ED8] dark:stroke-[#38BDF8]"
              strokeWidth="2.2"
            />
            <text
              x="51"
              y="79"
              textAnchor="middle"
              fontSize="8"
              className="font-mono fill-current"
              opacity="0.8"
            >
              y*–x (α={alphaSample.toFixed(1)})
            </text>
          </g>
        </svg>

        {/* Mini α seçici ve seçili ekipman incelemesi */}
        <div className="mt-3 pt-3 border-t border-[#DBEAFE] dark:border-[#1E3A6D] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
              <span className="font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                {zoneInfo.code}
              </span>
              <span aria-hidden="true" className="text-[#93C5FD]">
                ·
              </span>
              <span className="font-semibold text-[#0F172A] dark:text-[#EFF6FF]">
                {zoneInfo.title}
              </span>
            </div>
            <p className="text-[11px] text-[#475569] dark:text-[#BFDBFE] leading-snug">
              {zoneInfo.summary}
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 shrink-0 bg-[#EFF6FF] dark:bg-[#0B1C38] p-1 rounded border border-[#BFDBFE] dark:border-[#1E3A6D]"
            role="group"
            aria-label="Örnek bağıl uçuculuk değeri"
          >
            {[1.8, 2.5, 3.6].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setAlphaSample(val)}
                className={`px-2 py-1 rounded text-[10px] font-mono tabular-nums font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  Math.abs(alphaSample - val) < 0.05
                    ? 'bg-[#1D4ED8] text-white dark:bg-[#0284C7] dark:text-white'
                    : 'text-[#475569] dark:text-[#93C5FD] hover:text-[#1D4ED8] dark:hover:text-white'
                }`}
              >
                α={val.toFixed(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Alt Ekipman Bilgi Çubuğu */}
      <div className="px-4 py-2.5 border-t border-[#DBEAFE] dark:border-[#1E3A6D] bg-[#EFF6FF] dark:bg-[#08152B] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#475569] dark:text-[#93C5FD]">
        <span>{zoneInfo.metric}</span>
        <span className="text-[#0F172A] dark:text-[#DBEAFE]">
          PFD bölgesine tıklayarak inceleyin
        </span>
      </div>
    </div>
  );
};

export const DistillationPreviewGraphic: React.FC = () => (
  <svg viewBox="0 0 220 124" className="w-full h-full" aria-hidden="true">
    <rect width="220" height="124" className="fill-[#EFF6FF] dark:fill-[#061124]" />
    <line x1="0" y1="62" x2="220" y2="62" className="stroke-[#1D4ED8] dark:stroke-[#38BDF8]" strokeOpacity="0.14" strokeDasharray="4 4" />
    <rect x="44" y="102" width="132" height="4" className="fill-[#BFDBFE] dark:fill-[#1E3A6D]" />
    <rect
      x="88"
      y="16"
      width="34"
      height="86"
      rx="10"
      className="fill-white dark:fill-[#0B1C38] stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
      strokeWidth="1.8"
    />
    {[34, 48, 62, 76, 88].map((y) => (
      <line
        key={y}
        x1="91"
        y1={y}
        x2="119"
        y2={y}
        className="stroke-[#1D4ED8] dark:stroke-[#93C5FD]"
        strokeOpacity="0.45"
        strokeWidth="1.4"
      />
    ))}
    <polyline
      points="105,16 105,8 148,8 148,28"
      fill="none"
      className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="148" cy="36" r="9" className="fill-white dark:fill-[#0B1C38] stroke-[#0284C7] dark:stroke-[#38BDF8]" strokeWidth="1.8" />
    <circle cx="148" cy="88" r="9" className="fill-[#DBEAFE] dark:fill-[#11274D] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.8" />
    <line x1="122" y1="88" x2="139" y2="88" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2" />
    <line x1="52" y1="62" x2="88" y2="62" className="stroke-[#0284C7] dark:stroke-[#38BDF8]" strokeWidth="2" />
    <polygon points="88,62 80,58 80,66" className="fill-[#0284C7] dark:fill-[#38BDF8]" />
  </svg>
);

export const PetroleumSchematicGraphic: React.FC = () => (
  <svg viewBox="0 0 240 120" className="w-full h-full" aria-hidden="true">
    <rect width="240" height="120" className="fill-[#EFF6FF] dark:fill-[#061124]" />
    {[24, 48, 72, 96].map((y) => (
      <line key={y} x1="0" y1={y} x2="240" y2={y} className="stroke-[#1D4ED8] dark:stroke-[#38BDF8]" strokeOpacity="0.1" strokeWidth="1" />
    ))}
    {/* Fırın */}
    <rect x="20" y="64" width="38" height="34" rx="4" className="fill-white dark:fill-[#0B1C38] stroke-[#1D4ED8] dark:stroke-[#38BDF8]" strokeWidth="1.6" />
    <path d="M26,86 L34,74 L42,88 L50,76" fill="none" className="stroke-[#0284C7] dark:stroke-[#38BDF8]" strokeWidth="1.6" />
    {/* Boru */}
    <line x1="58" y1="82" x2="94" y2="82" className="stroke-[#1D4ED8] dark:stroke-[#38BDF8]" strokeWidth="1.8" />
    <polygon points="94,82 87,78 87,86" className="fill-[#1D4ED8] dark:fill-[#38BDF8]" />
    {/* Atmosferik Kule */}
    <rect x="94" y="14" width="38" height="92" rx="12" className="fill-white dark:fill-[#0B1C38] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.8" />
    {[30, 48, 66, 84].map((y) => (
      <g key={y}>
        <line x1="98" y1={y} x2="128" y2={y} className="stroke-[#1D4ED8] dark:stroke-[#93C5FD]" strokeOpacity="0.45" strokeWidth="1.3" />
        <line x1="132" y1={y} x2="178" y2={y} className="stroke-[#0284C7] dark:stroke-[#38BDF8]" strokeWidth="1.6" />
        <circle cx="178" cy={y} r="2.5" className="fill-[#0284C7] dark:fill-[#38BDF8]" />
      </g>
    ))}
    <text x="186" y="33" fontSize="8" className="font-mono fill-[#0F172A] dark:fill-[#BFDBFE]">LPG</text>
    <text x="186" y="51" fontSize="8" className="font-mono fill-[#0F172A] dark:fill-[#BFDBFE]">Nafta</text>
    <text x="186" y="69" fontSize="8" className="font-mono fill-[#0F172A] dark:fill-[#BFDBFE]">Kerosen</text>
    <text x="186" y="87" fontSize="8" className="font-mono fill-[#0F172A] dark:fill-[#BFDBFE]">Dizel</text>
  </svg>
);

export const BlogCardThumbnail: React.FC<{
  category: string;
  imageUrl?: string;
  alt?: string;
}> = ({category, imageUrl, alt}) => {
  const [hasError, setHasError] = React.useState(false);

  React.useEffect(() => {
    setHasError(false);
  }, [imageUrl]);

  if (imageUrl && !hasError) {
    return (
      <img
        src={imageUrl}
        alt={alt || category}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover"
      />
    );
  }

  if (category === 'Ayırma İşlemleri') {
    return (
      <svg viewBox="0 0 320 156" className="w-full h-full object-cover" aria-hidden="true">
        <rect width="320" height="156" className="fill-[#EFF6FF] dark:fill-[#061124]" />
        <line x1="0" y1="78" x2="320" y2="78" className="stroke-[#1D4ED8] dark:stroke-[#38BDF8]" strokeOpacity="0.16" strokeDasharray="4 4" />
        <rect x="136" y="24" width="48" height="108" rx="14" className="fill-white dark:fill-[#0B1C38] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2" />
        {[46, 66, 86, 106].map((y) => (
          <line key={y} x1="142" y1={y} x2="178" y2={y} className="stroke-[#1D4ED8] dark:stroke-[#93C5FD]" strokeOpacity="0.45" strokeWidth="1.5" />
        ))}
        <line x1="74" y1="76" x2="136" y2="76" className="stroke-[#0284C7] dark:stroke-[#38BDF8]" strokeWidth="2" />
        <polygon points="136,76 128,72 128,80" className="fill-[#0284C7] dark:fill-[#38BDF8]" />
        <line x1="184" y1="42" x2="246" y2="42" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2" />
        <line x1="184" y1="112" x2="246" y2="112" className="stroke-[#0284C7] dark:stroke-[#38BDF8]" strokeWidth="2" />
      </svg>
    );
  }

  if (category === 'Termodinamik') {
    return (
      <svg viewBox="0 0 320 156" className="w-full h-full object-cover" aria-hidden="true">
        <rect width="320" height="156" className="fill-[#EFF6FF] dark:fill-[#061124]" />
        <rect x="64" y="24" width="192" height="108" className="fill-white dark:fill-[#0B1C38] stroke-[#BFDBFE] dark:stroke-[#1E3A6D]" strokeWidth="1.4" />
        <line x1="82" y1="116" x2="238" y2="116" className="stroke-[#1D4ED8] dark:stroke-[#93C5FD]" strokeWidth="1.2" />
        <line x1="82" y1="38" x2="82" y2="116" className="stroke-[#1D4ED8] dark:stroke-[#93C5FD]" strokeWidth="1.2" />
        <line x1="82" y1="116" x2="238" y2="38" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeOpacity="0.4" strokeDasharray="4 3" />
        <path d="M82,116 Q128,44 238,38" fill="none" className="stroke-[#1D4ED8] dark:stroke-[#38BDF8]" strokeWidth="2.2" />
        <path d="M82,116 Q155,78 238,38" fill="none" className="stroke-[#0284C7] dark:stroke-[#93C5FD]" strokeWidth="1.5" strokeDasharray="5 3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 156" className="w-full h-full object-cover" aria-hidden="true">
      <rect width="320" height="156" className="fill-[#EFF6FF] dark:fill-[#061124]" />
      <rect
        x="52"
        y="34"
        width="216"
        height="88"
        className="fill-white dark:fill-[#0B1C38] stroke-[#BFDBFE] dark:stroke-[#1E3A6D]"
        strokeWidth="1.5"
      />
      <rect x="78" y="60" width="48" height="36" className="fill-[#1D4ED8] dark:fill-[#38BDF8]" />
      <rect x="194" y="60" width="48" height="36" className="fill-[#0284C7] dark:fill-[#2563EB]" />
      <line x1="126" y1="78" x2="188" y2="78" className="stroke-[#0F172A] dark:stroke-[#DBEAFE]" strokeWidth="2" />
      <polygon points="193,78 185,74 185,82" className="fill-[#0F172A] dark:fill-[#DBEAFE]" />
      <path
        d="M218 60 C218 40 102 40 102 60"
        fill="none"
        className="stroke-[#1D4ED8] dark:stroke-[#93C5FD]"
        strokeWidth="1.6"
        strokeDasharray="5 3"
      />
    </svg>
  );
};

export const SimulatorCardThumbnail: React.FC<{
  variantIndex: number;
  imageUrl?: string;
  alt?: string;
}> = ({variantIndex, imageUrl, alt}) => {
  const [hasError, setHasError] = React.useState(false);

  React.useEffect(() => {
    setHasError(false);
  }, [imageUrl]);

  if (imageUrl && !hasError) {
    return (
      <img
        src={imageUrl}
        alt={alt || 'Simülasyon önizlemesi'}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover"
      />
    );
  }

  const mode = Math.abs(variantIndex) % 3;

  if (mode === 0) {
    return (
      <svg viewBox="0 0 320 144" className="w-full h-full object-cover" aria-hidden="true">
        <rect width="320" height="144" className="fill-[#EFF6FF] dark:fill-[#061124]" />
        <line x1="0" y1="72" x2="320" y2="72" className="stroke-[#1D4ED8] dark:stroke-[#38BDF8]" strokeOpacity="0.16" strokeDasharray="4 4" />
        <rect x="136" y="20" width="48" height="104" rx="14" className="fill-white dark:fill-[#0B1C38] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2" />
        {[42, 62, 82, 102].map((y) => (
          <line key={y} x1="142" y1={y} x2="178" y2={y} className="stroke-[#1D4ED8] dark:stroke-[#93C5FD]" strokeOpacity="0.45" strokeWidth="1.5" />
        ))}
        <line x1="72" y1="72" x2="136" y2="72" className="stroke-[#0284C7] dark:stroke-[#38BDF8]" strokeWidth="2" />
        <polygon points="136,72 128,68 128,76" className="fill-[#0284C7] dark:fill-[#38BDF8]" />
        <line x1="184" y1="38" x2="248" y2="38" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2" />
        <line x1="184" y1="106" x2="248" y2="106" className="stroke-[#0284C7] dark:stroke-[#38BDF8]" strokeWidth="2" />
      </svg>
    );
  }

  if (mode === 1) {
    return (
      <svg viewBox="0 0 320 144" className="w-full h-full object-cover" aria-hidden="true">
        <rect width="320" height="144" className="fill-[#EFF6FF] dark:fill-[#061124]" />
        <rect x="122" y="34" width="76" height="82" rx="10" className="fill-white dark:fill-[#0B1C38] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2" />
        <line x1="160" y1="16" x2="160" y2="86" className="stroke-[#1D4ED8] dark:stroke-[#93C5FD]" strokeWidth="1.8" />
        <line x1="142" y1="86" x2="178" y2="86" className="stroke-[#0284C7] dark:stroke-[#38BDF8]" strokeWidth="2.4" />
        <line x1="68" y1="54" x2="122" y2="54" className="stroke-[#0284C7] dark:stroke-[#38BDF8]" strokeWidth="2" />
        <polygon points="122,54 114,50 114,58" className="fill-[#0284C7] dark:fill-[#38BDF8]" />
        <line x1="198" y1="96" x2="252" y2="96" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2" />
        <polygon points="252,96 244,92 244,100" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 144" className="w-full h-full object-cover" aria-hidden="true">
      <rect width="320" height="144" className="fill-[#EFF6FF] dark:fill-[#061124]" />
      <rect x="70" y="42" width="180" height="60" rx="22" className="fill-white dark:fill-[#0B1C38] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2" />
      <line x1="88" y1="62" x2="232" y2="62" className="stroke-[#0284C7] dark:stroke-[#38BDF8]" strokeWidth="1.8" />
      <line x1="88" y1="72" x2="232" y2="72" className="stroke-[#1D4ED8] dark:stroke-[#93C5FD]" strokeOpacity="0.45" strokeWidth="1.5" />
      <line x1="88" y1="82" x2="232" y2="82" className="stroke-[#0284C7] dark:stroke-[#38BDF8]" strokeWidth="1.8" />
      <line x1="112" y1="22" x2="112" y2="42" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.8" />
      <line x1="208" y1="102" x2="208" y2="122" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.8" />
    </svg>
  );
};
