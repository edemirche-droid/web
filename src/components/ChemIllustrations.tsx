import React from 'react';

export const ChemAtomLogo: React.FC<{
  className?: string;
  variant?: 'light' | 'dark';
}> = ({className = 'w-8 h-8', variant = 'dark'}) => {
  const strokeMain = variant === 'light' ? '#F3F4F6' : '#141414';
  const strokeSub = variant === 'light' ? '#9CA3AF' : '#6B7280';
  const accent = '#B80000';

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
        strokeOpacity="0.8"
      />
      <circle cx="24" cy="24" r="3.6" fill={accent} />
    </svg>
  );
};

/**
 * Beyaz/açık kağıt zemin üzerinde yüksek kontrastlı teknik Proses Akış Şeması (PFD)
 */
export const HeroScientificPfdIllustration: React.FC = () => (
  <div className="w-full max-w-[468px] bg-[#F8F9FA] dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] p-4 sm:p-5 text-[#141414] dark:text-[#F1F5F9]">
    <div className="flex items-center justify-between text-[11px] font-mono text-[#54565A] dark:text-[#94A3B8] pb-3 border-b border-[#E2E4E6] dark:border-[#1E293B]">
      <span>Proses Akış Şeması · Sürekli Damıtma</span>
      <span className="tabular-nums font-semibold text-[#B80000] dark:text-[#38BDF8]">
        F = D + B
      </span>
    </div>

    <svg
      viewBox="0 0 420 265"
      className="w-full h-auto mt-3 text-[#141414] dark:text-[#F3F4F6]"
      role="img"
      aria-labelledby="hero-pfd-sci-title hero-pfd-sci-desc"
    >
      <title id="hero-pfd-sci-title">
        Sürekli İkili Damıtma Kolonu Mühendislik Akış Şeması
      </title>
      <desc id="hero-pfd-sci-desc">
        Besleme akımı F, raflı damıtma kolonu, tepe yoğuşturucusu, geri akış R, dip kaynatıcısı ve ölçüm noktalarını gösteren sade teknik çizim
      </desc>

      {/* İnce milimetrik koordinat ızgarası */}
      {[40, 80, 120, 160, 200, 240].map((y) => (
        <line
          key={`h-${y}`}
          x1="12"
          y1={y}
          x2="408"
          y2={y}
          stroke="currentColor"
          strokeOpacity="0.06"
          strokeWidth="1"
        />
      ))}
      {[60, 120, 180, 240, 300, 360].map((x) => (
        <line
          key={`v-${x}`}
          x1={x}
          y1="10"
          x2={x}
          y2="255"
          stroke="currentColor"
          strokeOpacity="0.06"
          strokeWidth="1"
        />
      ))}

      {/* Kolon Gövdesi */}
      <rect
        x="148"
        y="36"
        width="64"
        height="182"
        rx="16"
        fill="white"
        className="dark:fill-[#121314]"
        stroke="currentColor"
        strokeWidth="2"
      />

      {/* Raflar */}
      {[64, 88, 112, 136, 160, 184].map((yPos, idx) => (
        <line
          key={yPos}
          x1="153"
          y1={yPos}
          x2="207"
          y2={yPos}
          stroke={idx === 2 ? '#B80000' : 'currentColor'}
          strokeOpacity={idx === 2 ? '0.95' : '0.32'}
          strokeWidth={idx === 2 ? '1.8' : '1.2'}
          strokeDasharray={idx === 2 ? '4 2' : undefined}
        />
      ))}

      {/* Besleme Hattı F */}
      <line
        x1="28"
        y1="112"
        x2="148"
        y2="112"
        stroke="#B80000"
        strokeWidth="1.8"
      />
      <polygon points="148,112 139,108 139,116" fill="#B80000" />
      <text
        x="22"
        y="98"
        fontSize="10.5"
        fill="#B80000"
        fontWeight="600"
        className="font-mono dark:fill-[#F87171]"
      >
        Besleme (F, z_F, q)
      </text>
      <circle
        cx="78"
        cy="112"
        r="10"
        fill="white"
        className="dark:fill-[#121314]"
        stroke="#B80000"
        strokeWidth="1.3"
      />
      <text
        x="78"
        y="115.5"
        textAnchor="middle"
        fontSize="8.5"
        fill="#B80000"
        fontWeight="600"
        className="font-mono dark:fill-[#F87171]"
      >
        FC
      </text>

      {/* Tepe Buhar Hattı & Yoğuşturucu */}
      <polyline
        points="180,36 180,16 266,16 266,40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle
        cx="266"
        cy="54"
        r="14"
        fill="white"
        className="dark:fill-[#121314]"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M257,54 L263,47 L269,61 L275,54"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />

      {/* Geri Akış L */}
      <line
        x1="252"
        y1="54"
        x2="212"
        y2="54"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <polygon points="212,54 220,50 220,58" fill="currentColor" />
      <text
        x="218"
        y="80"
        fontSize="9.5"
        className="font-mono fill-current"
        opacity="0.75"
      >
        L (R = L/D)
      </text>

      {/* Distilat D */}
      <line
        x1="280"
        y1="54"
        x2="386"
        y2="54"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <polygon points="386,54 378,50 378,58" fill="currentColor" />
      <text x="304" y="44" fontSize="10.5" className="font-mono fill-current" fontWeight="600">
        Distilat (D, x_D)
      </text>

      {/* Sıcaklık Göstergesi TI */}
      <line
        x1="148"
        y1="54"
        x2="122"
        y2="54"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1.1"
        strokeDasharray="2 2"
      />
      <circle
        cx="112"
        cy="54"
        r="10"
        fill="white"
        className="dark:fill-[#121314]"
        stroke="currentColor"
        strokeOpacity="0.6"
        strokeWidth="1.2"
      />
      <text
        x="112"
        y="57.5"
        textAnchor="middle"
        fontSize="8.5"
        className="font-mono fill-current"
      >
        TI
      </text>

      {/* Dip Akımı & Kaynatıcı */}
      <polyline
        points="180,218 180,240 266,240 266,216"
        fill="none"
        stroke="#B80000"
        strokeWidth="1.8"
      />
      <circle
        cx="266"
        cy="202"
        r="14"
        fill="white"
        className="dark:fill-[#121314]"
        stroke="#B80000"
        strokeWidth="1.8"
      />
      <path
        d="M257,202 L263,209 L269,195 L275,202"
        fill="none"
        stroke="#B80000"
        strokeWidth="1.4"
      />
      <line
        x1="252"
        y1="202"
        x2="212"
        y2="202"
        stroke="#B80000"
        strokeWidth="1.5"
        strokeDasharray="3 2"
      />
      <line
        x1="280"
        y1="202"
        x2="386"
        y2="202"
        stroke="#B80000"
        strokeWidth="1.8"
      />
      <polygon points="386,202 378,198 378,206" fill="#B80000" />
      <text
        x="296"
        y="191"
        fontSize="10.5"
        fill="#B80000"
        fontWeight="600"
        className="font-mono dark:fill-[#F87171]"
      >
        Dip Ürün (B, x_B)
      </text>

      {/* Sağ Küçük Denge Eğrisi Önizleme Kutusu */}
      <g transform="translate(298, 92)">
        <rect
          x="0"
          y="0"
          width="98"
          height="80"
          fill="white"
          className="dark:fill-[#121314]"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <line
          x1="14"
          y1="66"
          x2="86"
          y2="66"
          stroke="currentColor"
          strokeOpacity="0.5"
          strokeWidth="1"
        />
        <line
          x1="14"
          y1="14"
          x2="14"
          y2="66"
          stroke="currentColor"
          strokeOpacity="0.5"
          strokeWidth="1"
        />
        <line
          x1="14"
          y1="66"
          x2="86"
          y2="14"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeDasharray="3 2"
          strokeWidth="1"
        />
        <path
          d="M14,66 Q32,20 86,14"
          fill="none"
          stroke="#B80000"
          strokeWidth="1.8"
        />
        <polyline
          points="80,18 52,18 52,32 34,32 34,47"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <text
          x="50"
          y="76"
          textAnchor="middle"
          fontSize="8"
          className="font-mono fill-current"
          opacity="0.7"
        >
          y*–x Denge
        </text>
      </g>
    </svg>

    <div className="pt-3 mt-1 border-t border-[#E2E4E6] dark:border-[#2A2C30] flex items-center justify-between text-[11px] font-mono text-[#54565A] dark:text-[#A1A5AB]">
      <span>Sabit Molar Taşma Yaklaşımı</span>
      <span className="text-[#141414] dark:text-white font-semibold">
        Tasarım &amp; Doğrulama
      </span>
    </div>
  </div>
);

/**
 * Simülatör sayfası için beyaz zeminli x-y grafiksel yöntem diyagramı
 */
export const SimulatorHeroDiagram: React.FC = () => (
  <div className="w-full max-w-[420px] bg-white dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] p-4">
    <div className="flex items-center justify-between text-[11px] font-mono text-[#54565A] dark:text-[#A1A5AB] pb-2.5 border-b border-[#E2E4E6] dark:border-[#2A2C30]">
      <span>Faz Dengesi &amp; Basamak Analizi</span>
      <span>α · R · q</span>
    </div>
    <svg
      viewBox="0 0 360 190"
      className="w-full h-auto mt-3 text-[#141414] dark:text-[#F3F4F6]"
      role="img"
      aria-labelledby="sim-diag-title sim-diag-desc"
    >
      <title id="sim-diag-title">McCabe–Thiele Grafiksel Yöntem Özeti</title>
      <desc id="sim-diag-desc">
        Buhar-sıvı denge eğrisi, zenginleştirme ve sıyırma işletme doğruları ile q-doğrusunun kesişimini gösteren teknik diyagram
      </desc>
      <rect
        x="36"
        y="16"
        width="148"
        height="148"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.2"
      />
      <line
        x1="36"
        y1="164"
        x2="184"
        y2="16"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeDasharray="4 3"
        strokeWidth="1"
      />
      <path
        d="M36,164 Q70,40 184,16"
        fill="none"
        stroke="#B80000"
        strokeWidth="2.2"
      />
      <line
        x1="170"
        y1="30"
        x2="104"
        y2="78"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <line
        x1="46"
        y1="154"
        x2="104"
        y2="78"
        stroke="#54565A"
        strokeWidth="1.8"
        className="dark:stroke-[#9CA3AF]"
      />
      <line
        x1="108"
        y1="92"
        x2="104"
        y2="78"
        stroke="#B80000"
        strokeDasharray="3 2"
        strokeWidth="1.4"
      />
      <polyline
        points="170,30 120,30 120,66 96,66 96,90 74,90 74,118"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <text
        x="110"
        y="180"
        textAnchor="middle"
        fontSize="10"
        className="font-mono fill-current"
        opacity="0.7"
      >
        x (Sıvı Mol Kesri)
      </text>

      <g transform="translate(204, 24)" className="font-mono">
        <text
          x="0"
          y="14"
          fontSize="10"
          fill="#B80000"
          fontWeight="600"
          className="dark:fill-[#F87171]"
        >
          Denge Eğrisi:
        </text>
        <text x="0" y="32" fontSize="10" className="fill-current">
          y* = αx / [1+(α-1)x]
        </text>
        <text x="0" y="64" fontSize="10" fontWeight="600" className="fill-current">
          Zenginleştirme:
        </text>
        <text x="0" y="82" fontSize="10" className="fill-current">
          y = [R/(R+1)]x + x_D/(R+1)
        </text>
        <text
          x="0"
          y="114"
          fontSize="10"
          fill="#54565A"
          fontWeight="600"
          className="dark:fill-[#9CA3AF]"
        >
          q-Doğrusu:
        </text>
        <text x="0" y="132" fontSize="10" className="fill-current">
          y = [q/(q-1)]x - z_F/(q-1)
        </text>
      </g>
    </svg>
  </div>
);

export const DistillationPreviewGraphic: React.FC = () => (
  <svg viewBox="0 0 180 124" className="w-full h-full" aria-hidden="true">
    <rect width="180" height="124" className="fill-[#F6F6F6] dark:fill-[#090D16]" />
    <rect x="44" y="102" width="92" height="6" className="fill-[#D1D5DB] dark:fill-[#1E293B]" />
    <rect
      x="72"
      y="16"
      width="32"
      height="86"
      rx="10"
      className="fill-white dark:fill-[#111827] stroke-[#141414] dark:stroke-[#E2E8F0]"
      strokeWidth="1.8"
    />
    {[34, 48, 62, 76, 88].map((y) => (
      <line
        key={y}
        x1="74"
        y1={y}
        x2="102"
        y2={y}
        className="stroke-[#141414] dark:stroke-[#94A3B8]"
        strokeOpacity="0.4"
        strokeWidth="1.4"
      />
    ))}
    <polyline
      points="88,16 88,8 128,8 128,28"
      fill="none"
      className="stroke-[#141414] dark:stroke-[#E2E8F0]"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="128" cy="36" r="9" className="fill-white dark:fill-[#111827] stroke-[#141414] dark:stroke-[#38BDF8]" strokeWidth="1.8" />
    <circle cx="128" cy="88" r="9" className="fill-[#FEF2F2] dark:fill-[#1E1B2E] stroke-[#B80000] dark:stroke-[#F87171]" strokeWidth="1.8" />
    <line x1="104" y1="88" x2="119" y2="88" className="stroke-[#B80000] dark:stroke-[#F87171]" strokeWidth="2" />
    <line x1="40" y1="62" x2="72" y2="62" className="stroke-[#B80000] dark:stroke-[#38BDF8]" strokeWidth="2" />
    <polygon points="72,62 65,58 65,66" className="fill-[#B80000] dark:fill-[#38BDF8]" />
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
        <rect width="320" height="156" className="fill-[#F6F6F6] dark:fill-[#090D16]" />
        <line x1="0" y1="78" x2="320" y2="78" className="stroke-[#141414] dark:stroke-[#38BDF8]" strokeOpacity="0.12" strokeDasharray="4 4" />
        <rect x="136" y="24" width="48" height="108" rx="14" className="fill-white dark:fill-[#111827] stroke-[#141414] dark:stroke-[#E2E8F0]" strokeWidth="2" />
        {[46, 66, 86, 106].map((y) => (
          <line key={y} x1="142" y1={y} x2="178" y2={y} className="stroke-[#141414] dark:stroke-[#94A3B8]" strokeOpacity="0.4" strokeWidth="1.5" />
        ))}
        <line x1="74" y1="76" x2="136" y2="76" className="stroke-[#B80000] dark:stroke-[#38BDF8]" strokeWidth="2" />
        <polygon points="136,76 128,72 128,80" className="fill-[#B80000] dark:fill-[#38BDF8]" />
        <line x1="184" y1="42" x2="246" y2="42" className="stroke-[#141414] dark:stroke-[#E2E8F0]" strokeWidth="2" />
        <line x1="184" y1="112" x2="246" y2="112" className="stroke-[#B80000] dark:stroke-[#F87171]" strokeWidth="2" />
      </svg>
    );
  }

  if (category === 'Termodinamik') {
    return (
      <svg viewBox="0 0 320 156" className="w-full h-full object-cover" aria-hidden="true">
        <rect width="320" height="156" className="fill-[#F6F6F6] dark:fill-[#090D16]" />
        <rect x="64" y="24" width="192" height="108" className="fill-white dark:fill-[#111827] stroke-[#D8DCE0] dark:stroke-[#1E293B]" strokeWidth="1.4" />
        <line x1="82" y1="116" x2="238" y2="116" className="stroke-[#141414] dark:stroke-[#94A3B8]" strokeWidth="1.2" />
        <line x1="82" y1="38" x2="82" y2="116" className="stroke-[#141414] dark:stroke-[#94A3B8]" strokeWidth="1.2" />
        <line x1="82" y1="116" x2="238" y2="38" className="stroke-[#141414] dark:stroke-[#64748B]" strokeOpacity="0.4" strokeDasharray="4 3" />
        <path d="M82,116 Q128,44 238,38" fill="none" className="stroke-[#B80000] dark:stroke-[#38BDF8]" strokeWidth="2.2" />
        <path d="M82,116 Q155,78 238,38" fill="none" className="stroke-[#141414] dark:stroke-[#E2E8F0]" strokeWidth="1.5" strokeDasharray="5 3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 156" className="w-full h-full object-cover" aria-hidden="true">
      <rect width="320" height="156" className="fill-[#F6F6F6] dark:fill-[#090D16]" />
      <rect
        x="52"
        y="34"
        width="216"
        height="88"
        className="fill-white dark:fill-[#111827] stroke-[#D8DCE0] dark:stroke-[#1E293B]"
        strokeWidth="1.5"
      />
      <rect x="78" y="60" width="48" height="36" className="fill-[#141414] dark:fill-[#38BDF8]" />
      <rect x="194" y="60" width="48" height="36" className="fill-[#B80000] dark:fill-[#0284C7]" />
      <line x1="126" y1="78" x2="188" y2="78" className="stroke-[#141414] dark:stroke-[#E2E8F0]" strokeWidth="2" />
      <polygon points="193,78 185,74 185,82" className="fill-[#141414] dark:fill-[#E2E8F0]" />
      <path
        d="M218 60 C218 40 102 40 102 60"
        fill="none"
        className="stroke-[#54565A] dark:stroke-[#94A3B8]"
        strokeWidth="1.6"
        strokeDasharray="5 3"
      />
    </svg>
  );
};

export const SimulatorCardThumbnail: React.FC<{
  variantIndex: number;
}> = ({variantIndex}) => {
  const mode = Math.abs(variantIndex) % 3;

  if (mode === 0) {
    return (
      <svg viewBox="0 0 320 144" className="w-full h-full object-cover" aria-hidden="true">
        <rect width="320" height="144" className="fill-[#F6F6F6] dark:fill-[#090D16]" />
        <line x1="0" y1="72" x2="320" y2="72" className="stroke-[#141414] dark:stroke-[#38BDF8]" strokeOpacity="0.12" strokeDasharray="4 4" />
        <rect x="136" y="20" width="48" height="104" rx="14" className="fill-white dark:fill-[#111827] stroke-[#141414] dark:stroke-[#E2E8F0]" strokeWidth="2" />
        {[42, 62, 82, 102].map((y) => (
          <line key={y} x1="142" y1={y} x2="178" y2={y} className="stroke-[#141414] dark:stroke-[#94A3B8]" strokeOpacity="0.4" strokeWidth="1.5" />
        ))}
        <line x1="72" y1="72" x2="136" y2="72" className="stroke-[#B80000] dark:stroke-[#38BDF8]" strokeWidth="2" />
        <polygon points="136,72 128,68 128,76" className="fill-[#B80000] dark:fill-[#38BDF8]" />
        <line x1="184" y1="38" x2="248" y2="38" className="stroke-[#141414] dark:stroke-[#E2E8F0]" strokeWidth="2" />
        <line x1="184" y1="106" x2="248" y2="106" className="stroke-[#B80000] dark:stroke-[#F87171]" strokeWidth="2" />
      </svg>
    );
  }

  if (mode === 1) {
    return (
      <svg viewBox="0 0 320 144" className="w-full h-full object-cover" aria-hidden="true">
        <rect width="320" height="144" className="fill-[#F6F6F6] dark:fill-[#090D16]" />
        <rect x="122" y="34" width="76" height="82" rx="10" className="fill-white dark:fill-[#111827] stroke-[#141414] dark:stroke-[#E2E8F0]" strokeWidth="2" />
        <line x1="160" y1="16" x2="160" y2="86" className="stroke-[#141414] dark:stroke-[#E2E8F0]" strokeWidth="1.8" />
        <line x1="142" y1="86" x2="178" y2="86" className="stroke-[#B80000] dark:stroke-[#38BDF8]" strokeWidth="2.4" />
        <line x1="68" y1="54" x2="122" y2="54" className="stroke-[#B80000] dark:stroke-[#38BDF8]" strokeWidth="2" />
        <polygon points="122,54 114,50 114,58" className="fill-[#B80000] dark:fill-[#38BDF8]" />
        <line x1="198" y1="96" x2="252" y2="96" className="stroke-[#141414] dark:stroke-[#E2E8F0]" strokeWidth="2" />
        <polygon points="252,96 244,92 244,100" className="fill-[#141414] dark:fill-[#E2E8F0]" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 144" className="w-full h-full object-cover" aria-hidden="true">
      <rect width="320" height="144" className="fill-[#F6F6F6] dark:fill-[#090D16]" />
      <rect x="70" y="42" width="180" height="60" rx="22" className="fill-white dark:fill-[#111827] stroke-[#141414] dark:stroke-[#E2E8F0]" strokeWidth="2" />
      <line x1="88" y1="62" x2="232" y2="62" className="stroke-[#B80000] dark:stroke-[#38BDF8]" strokeWidth="1.8" />
      <line x1="88" y1="72" x2="232" y2="72" className="stroke-[#141414] dark:stroke-[#94A3B8]" strokeOpacity="0.45" strokeWidth="1.5" />
      <line x1="88" y1="82" x2="232" y2="82" className="stroke-[#B80000] dark:stroke-[#38BDF8]" strokeWidth="1.8" />
      <line x1="112" y1="22" x2="112" y2="42" className="stroke-[#141414] dark:stroke-[#E2E8F0]" strokeWidth="1.8" />
      <line x1="208" y1="102" x2="208" y2="122" className="stroke-[#141414] dark:stroke-[#E2E8F0]" strokeWidth="1.8" />
    </svg>
  );
};

