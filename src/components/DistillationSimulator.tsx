import React, {useMemo, useState} from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Flame,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import type {DistillationParams} from '../types';
import {
  DEFAULT_PARAMS,
  equilibriumY,
  exportStagesToCsv,
  MIXTURE_PRESETS,
  solveMcCabeThiele,
} from '../utils/mccabeThiele';

type SimMode = 'mccabe' | 'petroleum';

interface CrudePreset {
  id: 'light' | 'medium' | 'heavy';
  name: string;
  api: string;
  sulfur: string;
  note: string;
  baseCuts: {
    gas: number;
    naphtha: number;
    kerosene: number;
    diesel: number;
    residue: number;
  };
}

interface FractionCut {
  id: 'gas' | 'naphtha' | 'kerosene' | 'diesel' | 'residue';
  name: string;
  boilingRange: string;
  carbons: string;
  colorLight: string;
  colorDark: string;
  downstreamUnit: string;
  products: string;
  chemistryNote: string;
}

const CRUDE_PRESETS: CrudePreset[] = [
  {
    id: 'light',
    name: 'Hafif Ham Petrol',
    api: '38° API',
    sulfur: '%0.35 S',
    note: 'Yüksek benzin ve kerosen verimine sahip, düşük viskoziteli parafinik ham petrol.',
    baseCuts: {gas: 4, naphtha: 27, kerosene: 16, diesel: 25, residue: 28},
  },
  {
    id: 'medium',
    name: 'Orta Ham Petrol',
    api: '31° API',
    sulfur: '%1.40 S',
    note: 'Dengeli orta distilat dağılımı sunan tipik rafineri beslemesi.',
    baseCuts: {gas: 3, naphtha: 20, kerosene: 13, diesel: 24, residue: 40},
  },
  {
    id: 'heavy',
    name: 'Ağır Ham Petrol',
    api: '22° API',
    sulfur: '%2.85 S',
    note: 'Yüksek kalıntı oranına sahip; vakum damıtma ve kraking gereksinimi yüksek besleme.',
    baseCuts: {gas: 2, naphtha: 12, kerosene: 9, diesel: 20, residue: 57},
  },
];

const FRACTION_CUTS: FractionCut[] = [
  {
    id: 'gas',
    name: 'Rafineri Gazı & LPG',
    boilingRange: '< 40 °C',
    carbons: 'C₁ – C₄',
    colorLight: '#0284C7',
    colorDark: '#38BDF8',
    downstreamUnit: 'Gaz Geri Kazanım & Amina Yıkama Ünitesi',
    products: 'Metan, Etan, Propan, Bütan (LPG), Petrokimya Kraker Beslemesi',
    chemistryNote:
      'En düşük molekül ağırlıklı hidrokarbonlar kolon tepe sıcaklığında yoğuşmadan buhar fazında ayrılır ve basınç altında sıvılaştırılarak LPG olarak depolanır.',
  },
  {
    id: 'naphtha',
    name: 'Hafif & Ağır Nafta',
    boilingRange: '40 – 180 °C',
    carbons: 'C₅ – C₁₀',
    colorLight: '#0D9488',
    colorDark: '#2DD4BF',
    downstreamUnit: 'Hidroişlem + Katalitik Reforming / İzomerizasyon',
    products: 'Motor Benzini Bileşenleri, Etilen/Propilen Kraker Ham Maddesi',
    chemistryNote:
      'Ham naftanın oktan sayısı düşüktür; katalitik reforming ünitesinde düz zincirli parafinler aromatiklere dönüştürülerek yüksek oktanlı benzin harmanı elde edilir.',
  },
  {
    id: 'kerosene',
    name: 'Kerosen (Jet Yakıtı)',
    boilingRange: '180 – 250 °C',
    carbons: 'C₁₀ – C₁₆',
    colorLight: '#2563EB',
    colorDark: '#60A5FA',
    downstreamUnit: 'Hidrodesülfürizasyon (HDS) & Tatlılaştırma',
    products: 'Jet-A1 Havacılık Yakıtı, Aydınlatma Gazyağı, Çözücüler',
    chemistryNote:
      'Yüksek donma noktası kararlılığı ve temiz yanma gerektirdiği için kükürt ve aromatik içeriği hidrojenasyonla sıkı biçimde kontrol edilir.',
  },
  {
    id: 'diesel',
    name: 'Motorin (Dizel)',
    boilingRange: '250 – 340 °C',
    carbons: 'C₁₄ – C₂₀',
    colorLight: '#D97706',
    colorDark: '#FBBF24',
    downstreamUnit: 'Derin Hidrodesülfürizasyon (< 10 ppm Kükürt)',
    products: 'Karayolu Dizel Yakıtı, Denizcilik Gaz Yağı, Kalorifer Yakıtı',
    chemistryNote:
      'Yüksek setan sayısı için düz zincirli alkanlar tercih edilir; Avrupa normlarına göre kükürt oranı hidrojenle <10 ppm seviyesine düşürülür.',
  },
  {
    id: 'residue',
    name: 'Atmosferik Kalıntı',
    boilingRange: '> 340 °C',
    carbons: 'C₂₀+',
    colorLight: '#B80000',
    colorDark: '#F87171',
    downstreamUnit: 'Vakum Damıtma Kolonu (20–50 mmHg) & FCC / Gecikmeli Koklama',
    products: 'Vakum Gaz Yağı, Baz Yağlar, Ağır Fuel Oil, Bitüm / Asfalt',
    chemistryNote:
      'Atmosfer basıncında 370 °C üstüne ısıtıldığında termal bozunma (koklaşma) başlayacağı için vakum kulesinde düşük basınç altında kaynama noktası düşürülerek ayrıştırılır.',
  },
];

export const DistillationSimulator: React.FC = () => {
  const [simMode, setSimMode] = useState<SimMode>('mccabe');
  const [params, setParams] = useState<DistillationParams>(DEFAULT_PARAMS);
  const [selectedStageIdx, setSelectedStageIdx] = useState<number | null>(null);
  const [showStageTable, setShowStageTable] = useState<boolean>(false);

  // Ham petrol atmosferik damıtma durumu
  const [crudeId, setCrudeId] = useState<CrudePreset['id']>('medium');
  const [furnaceTemp, setFurnaceTemp] = useState<number>(365);
  const [topPressure, setTopPressure] = useState<number>(1.2);
  const [crudeFeedRate, setCrudeFeedRate] = useState<number>(400);
  const [refluxIntensity, setRefluxIntensity] = useState<'low' | 'std' | 'high'>('std');
  const [selectedCut, setSelectedCut] = useState<FractionCut['id']>('naphtha');

  const result = useMemo(() => solveMcCabeThiele(params), [params]);

  const handlePresetChange = (presetId: string) => {
    const preset = MIXTURE_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setParams((prev) => ({
      ...prev,
      presetId: preset.id,
      alpha: preset.alpha,
    }));
    setSelectedStageIdx(null);
  };

  const handleReset = () => {
    setParams(DEFAULT_PARAMS);
    setSelectedStageIdx(null);
  };

  const handleDownloadCsv = () => {
    if (!result.feasible || result.stages.length === 0) return;
    const csv = exportStagesToCsv(params, result);
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chemunity-damitma-${params.presetId}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // McCabe-Thiele SVG koordinat dönüşümü (Plot alanı: x=[64..484], y=[430..30])
  const plotLeft = 64;
  const plotRight = 484;
  const plotBottom = 430;
  const plotTop = 30;
  const plotW = plotRight - plotLeft;
  const plotH = plotBottom - plotTop;

  const toSvgX = (x: number) => plotLeft + Math.max(0, Math.min(1, x)) * plotW;
  const toSvgY = (y: number) => plotBottom - Math.max(0, Math.min(1, y)) * plotH;

  const eqPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const x = i / 80;
      const y = equilibriumY(x, params.alpha);
      pts.push(
        `${i === 0 ? 'M' : 'L'}${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)}`,
      );
    }
    return pts.join(' ');
  }, [params.alpha]);

  const staircasePolyline = useMemo(() => {
    return result.staircasePoints
      .map((p) => `${toSvgX(p.x).toFixed(1)},${toSvgY(p.y).toFixed(1)}`)
      .join(' ');
  }, [result.staircasePoints]);

  // Ham petrol simülatör hesaplamaları
  const activeCrude =
    CRUDE_PRESETS.find((c) => c.id === crudeId) ?? CRUDE_PRESETS[1];

  const crudeYields = useMemo(() => {
    const tempDelta = (furnaceTemp - 365) * 0.22; // Sıcaklık arttıkça daha fazla ağır uçucu buharlaşır
    const pressurePenalty = (topPressure - 1.2) * 3.2; // Basınç arttıkça buharlaşma baskılanır
    const netVaporShift = tempDelta - pressurePenalty;
    const refluxSharpness =
      refluxIntensity === 'high' ? 1.0 : refluxIntensity === 'low' ? -0.8 : 0;

    const rawGas = Math.max(1.2, activeCrude.baseCuts.gas + netVaporShift * 0.14);
    const rawNaphtha = Math.max(
      6,
      activeCrude.baseCuts.naphtha + netVaporShift * 0.34 + refluxSharpness * 0.6,
    );
    const rawKerosene = Math.max(
      5,
      activeCrude.baseCuts.kerosene + netVaporShift * 0.25 + refluxSharpness * 0.3,
    );
    const rawDiesel = Math.max(
      10,
      activeCrude.baseCuts.diesel + netVaporShift * 0.42 - refluxSharpness * 0.2,
    );
    const rawResidue = Math.max(
      12,
      activeCrude.baseCuts.residue - netVaporShift * 1.15 - refluxSharpness * 0.7,
    );

    const sum = rawGas + rawNaphtha + rawKerosene + rawDiesel + rawResidue;
    const normalize = (v: number) => (v / sum) * 100;

    const pct = {
      gas: normalize(rawGas),
      naphtha: normalize(rawNaphtha),
      kerosene: normalize(rawKerosene),
      diesel: normalize(rawDiesel),
      residue: normalize(rawResidue),
    };

    return {
      pct,
      tonsPerHour: {
        gas: (crudeFeedRate * pct.gas) / 100,
        naphtha: (crudeFeedRate * pct.naphtha) / 100,
        kerosene: (crudeFeedRate * pct.kerosene) / 100,
        diesel: (crudeFeedRate * pct.diesel) / 100,
        residue: (crudeFeedRate * pct.residue) / 100,
      },
      cokingRisk: furnaceTemp >= 385,
      underheated: furnaceTemp <= 335,
    };
  }, [activeCrude, furnaceTemp, topPressure, crudeFeedRate, refluxIntensity]);

  const activeFraction =
    FRACTION_CUTS.find((f) => f.id === selectedCut) ?? FRACTION_CUTS[1];

  const activeStageDetail =
    selectedStageIdx !== null ? result.stages[selectedStageIdx] ?? null : null;

  return (
    <section
      aria-label="Etkileşimli Damıtma Simülasyonu"
      className="bg-[#F8F9FA] dark:bg-[#0D1321] border border-[#D8DCE0] dark:border-[#1E293B]"
    >
      {/* Üst Mod Seçici Şerit */}
      <div className="px-5 sm:px-6 py-4 bg-white dark:bg-[#111827] border-b border-[#D8DCE0] dark:border-[#1E293B] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-mono font-semibold text-[#B80000] dark:text-[#38BDF8] mb-0.5">
            Etkileşimli Proses Simülasyonu · Gerçek Zamanlı Çözücü
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#141414] dark:text-[#F1F5F9]">
            Damıtma (Distilasyon) Simülatörü
          </h2>
        </div>

        <div
          className="inline-flex p-1 bg-[#ECEEF0] dark:bg-[#090D16] border border-[#D8DCE0] dark:border-[#1E293B] self-start lg:self-auto"
          role="tablist"
          aria-label="Damıtma simülatörü modu"
        >
          <button
            type="button"
            role="tab"
            aria-selected={simMode === 'mccabe'}
            onClick={() => setSimMode('mccabe')}
            className={`px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              simMode === 'mccabe'
                ? 'bg-[#141414] text-white dark:bg-[#0284C7] dark:text-white'
                : 'text-[#54565A] dark:text-[#94A3B8] hover:text-[#141414] dark:hover:text-white'
            }`}
          >
            İkili Damıtma (McCabe–Thiele)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={simMode === 'petroleum'}
            onClick={() => setSimMode('petroleum')}
            className={`px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              simMode === 'petroleum'
                ? 'bg-[#141414] text-white dark:bg-[#0284C7] dark:text-white'
                : 'text-[#54565A] dark:text-[#94A3B8] hover:text-[#141414] dark:hover:text-white'
            }`}
          >
            Ham Petrol Ayrımsal Damıtma
          </button>
        </div>
      </div>

      {simMode === 'mccabe' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Sol: Parametre Kontrol Paneli */}
          <div className="lg:col-span-4 p-5 sm:p-6 bg-white dark:bg-[#111827] border-b lg:border-b-0 lg:border-r border-[#D8DCE0] dark:border-[#1E293B] space-y-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2E4E6] dark:border-[#1E293B]">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#141414] dark:text-[#F1F5F9]">
                <SlidersHorizontal className="w-4 h-4 text-[#B80000] dark:text-[#38BDF8]" />
                <span>İşletme Parametreleri</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold border border-[#D8DCE0] dark:border-[#334155] text-[#3F4347] dark:text-[#CBD5E1] hover:bg-[#F6F6F6] dark:hover:bg-[#1E293B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Sıfırla</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadCsv}
                  disabled={!result.feasible}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold bg-[#141414] text-white dark:bg-[#0284C7] dark:text-white disabled:opacity-40 hover:bg-[#2E3033] dark:hover:bg-[#0369A1] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
                >
                  <Download className="w-3 h-3" />
                  <span>CSV İndir</span>
                </button>
              </div>
            </div>

            {/* Karışım Ön Ayarı */}
            <div className="space-y-1.5">
              <label
                htmlFor="mixture-preset"
                className="block text-xs font-semibold text-[#141414] dark:text-[#E2E8F0]"
              >
                İkili Karışım Sistemi
              </label>
              <select
                id="mixture-preset"
                value={params.presetId}
                onChange={(e) => handlePresetChange(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium bg-[#F8F9FA] dark:bg-[#090D16] border border-[#D8DCE0] dark:border-[#334155] text-[#141414] dark:text-[#F1F5F9]"
              >
                {MIXTURE_PRESETS.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.name} (α = {preset.alpha.toFixed(2)})
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-[#54565A] dark:text-[#94A3B8]">
                {MIXTURE_PRESETS.find((p) => p.id === params.presetId)?.note}
              </p>
            </div>

            {/* Kaydırıcılar */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label
                    htmlFor="slider-alpha"
                    className="font-semibold text-[#141414] dark:text-[#E2E8F0]"
                  >
                    Bağıl Uçuculuk (α)
                  </label>
                  <span className="font-mono tabular-nums font-semibold text-[#B80000] dark:text-[#38BDF8]">
                    {params.alpha.toFixed(2)}
                  </span>
                </div>
                <input
                  id="slider-alpha"
                  type="range"
                  min={1.1}
                  max={5.0}
                  step={0.05}
                  value={params.alpha}
                  onChange={(e) =>
                    setParams((p) => ({
                      ...p,
                      presetId: 'ozel',
                      alpha: Number(e.target.value),
                    }))
                  }
                  className="w-full accent-[#B80000] dark:accent-[#38BDF8] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label
                    htmlFor="slider-reflux"
                    className="font-semibold text-[#141414] dark:text-[#E2E8F0]"
                  >
                    Geri Akış Oranı (R = L/D)
                  </label>
                  <span className="font-mono tabular-nums font-semibold text-[#B80000] dark:text-[#38BDF8]">
                    {params.refluxRatio.toFixed(2)}
                  </span>
                </div>
                <input
                  id="slider-reflux"
                  type="range"
                  min={0.5}
                  max={8.0}
                  step={0.05}
                  value={params.refluxRatio}
                  onChange={(e) =>
                    setParams((p) => ({
                      ...p,
                      refluxRatio: Number(e.target.value),
                    }))
                  }
                  className="w-full accent-[#B80000] dark:accent-[#38BDF8] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label
                    htmlFor="slider-zf"
                    className="font-semibold text-[#141414] dark:text-[#E2E8F0]"
                  >
                    Besleme Bileşimi (z_F mol kesri)
                  </label>
                  <span className="font-mono tabular-nums font-semibold text-[#141414] dark:text-[#F1F5F9]">
                    {params.zF.toFixed(2)}
                  </span>
                </div>
                <input
                  id="slider-zf"
                  type="range"
                  min={0.1}
                  max={0.85}
                  step={0.01}
                  value={params.zF}
                  onChange={(e) =>
                    setParams((p) => ({...p, zF: Number(e.target.value)}))
                  }
                  className="w-full accent-[#B80000] dark:accent-[#38BDF8] cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <label
                      htmlFor="slider-xd"
                      className="font-semibold text-[#141414] dark:text-[#E2E8F0]"
                    >
                      Distilat (x_D)
                    </label>
                    <span className="font-mono tabular-nums font-semibold text-[#141414] dark:text-[#F1F5F9]">
                      {params.xD.toFixed(2)}
                    </span>
                  </div>
                  <input
                    id="slider-xd"
                    type="range"
                    min={0.6}
                    max={0.99}
                    step={0.01}
                    value={params.xD}
                    onChange={(e) =>
                      setParams((p) => ({...p, xD: Number(e.target.value)}))
                    }
                    className="w-full accent-[#B80000] dark:accent-[#38BDF8] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <label
                      htmlFor="slider-xb"
                      className="font-semibold text-[#141414] dark:text-[#E2E8F0]"
                    >
                      Dip Ürün (x_B)
                    </label>
                    <span className="font-mono tabular-nums font-semibold text-[#141414] dark:text-[#F1F5F9]">
                      {params.xB.toFixed(2)}
                    </span>
                  </div>
                  <input
                    id="slider-xb"
                    type="range"
                    min={0.01}
                    max={0.4}
                    step={0.01}
                    value={params.xB}
                    onChange={(e) =>
                      setParams((p) => ({...p, xB: Number(e.target.value)}))
                    }
                    className="w-full accent-[#B80000] dark:accent-[#38BDF8] cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label
                    htmlFor="slider-q"
                    className="font-semibold text-[#141414] dark:text-[#E2E8F0]"
                  >
                    Besleme Termal Durumu (q)
                  </label>
                  <span className="font-mono tabular-nums font-semibold text-[#141414] dark:text-[#F1F5F9]">
                    {params.q.toFixed(2)}
                  </span>
                </div>
                <input
                  id="slider-q"
                  type="range"
                  min={0.0}
                  max={1.4}
                  step={0.05}
                  value={params.q}
                  onChange={(e) =>
                    setParams((p) => ({...p, q: Number(e.target.value)}))
                  }
                  className="w-full accent-[#B80000] dark:accent-[#38BDF8] cursor-pointer"
                />
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {[
                    {label: 'Doymuş Buhar (q=0)', val: 0},
                    {label: 'Karışım (q=0.5)', val: 0.5},
                    {label: 'Doymuş Sıvı (q=1)', val: 1.0},
                  ].map((preset) => (
                    <button
                      key={preset.val}
                      type="button"
                      onClick={() =>
                        setParams((p) => ({...p, q: preset.val}))
                      }
                      className={`px-2 py-1 text-[11px] font-medium border transition-colors cursor-pointer ${
                        Math.abs(params.q - preset.val) < 0.01
                          ? 'bg-[#141414] text-white border-[#141414] dark:bg-[#38BDF8] dark:text-[#090D16] dark:border-[#38BDF8]'
                          : 'bg-[#F8F9FA] dark:bg-[#090D16] border-[#D8DCE0] dark:border-[#334155] text-[#54565A] dark:text-[#94A3B8]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label
                    htmlFor="slider-feed"
                    className="font-semibold text-[#141414] dark:text-[#E2E8F0]"
                  >
                    Besleme Debisi (F)
                  </label>
                  <span className="font-mono tabular-nums font-semibold text-[#141414] dark:text-[#F1F5F9]">
                    {params.feedFlow} kmol/h
                  </span>
                </div>
                <input
                  id="slider-feed"
                  type="range"
                  min={20}
                  max={500}
                  step={10}
                  value={params.feedFlow}
                  onChange={(e) =>
                    setParams((p) => ({
                      ...p,
                      feedFlow: Number(e.target.value),
                    }))
                  }
                  className="w-full accent-[#B80000] dark:accent-[#38BDF8] cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Sağ: Canlı x-y Grafik ve Metrik Çıkışı */}
          <div className="lg:col-span-8 p-5 sm:p-6 space-y-5">
            {/* Durum Çubuğu */}
            <div
              className={`px-4 py-3 border flex flex-wrap items-center justify-between gap-3 ${
                result.feasible
                  ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/70 text-emerald-900 dark:text-emerald-200'
                  : 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800/70 text-amber-900 dark:text-amber-200'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-semibold">
                {result.feasible ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
                )}
                <span>{result.message}</span>
              </div>
              <span className="font-mono tabular-nums text-[11px] font-semibold">
                R_min = {result.rMin.toFixed(2)} · N_min = {result.nMin.toFixed(1)}
              </span>
            </div>

            {/* Grafik + Yan Bilgi */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              <div className="xl:col-span-8 bg-white dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] p-4">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#54565A] dark:text-[#94A3B8] pb-2 mb-2 border-b border-[#E2E4E6] dark:border-[#1E293B]">
                  <span>McCabe–Thiele x–y Denge &amp; İşletme Diyagramı</span>
                  <span className="tabular-nums">
                    α = {params.alpha.toFixed(2)} · R = {params.refluxRatio.toFixed(2)}
                  </span>
                </div>

                <svg
                  viewBox="0 0 520 480"
                  className="w-full h-auto text-[#141414] dark:text-[#E2E8F0]"
                  role="img"
                  aria-label="McCabe-Thiele İkili Damıtma Diyagramı"
                >
                  {/* Koordinat ızgarası */}
                  {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((tick) => {
                    const gx = toSvgX(tick);
                    const gy = toSvgY(tick);
                    return (
                      <g key={tick}>
                        <line
                          x1={gx}
                          y1={plotTop}
                          x2={gx}
                          y2={plotBottom}
                          stroke="currentColor"
                          strokeOpacity={tick === 0 || tick === 1 ? '0.28' : '0.09'}
                          strokeWidth="1"
                        />
                        <line
                          x1={plotLeft}
                          y1={gy}
                          x2={plotRight}
                          y2={gy}
                          stroke="currentColor"
                          strokeOpacity={tick === 0 || tick === 1 ? '0.28' : '0.09'}
                          strokeWidth="1"
                        />
                        <text
                          x={gx}
                          y={plotBottom + 18}
                          textAnchor="middle"
                          fontSize="10"
                          className="font-mono fill-current"
                          opacity="0.7"
                        >
                          {tick.toFixed(1)}
                        </text>
                        <text
                          x={plotLeft - 10}
                          y={gy + 3.5}
                          textAnchor="end"
                          fontSize="10"
                          className="font-mono fill-current"
                          opacity="0.7"
                        >
                          {tick.toFixed(1)}
                        </text>
                      </g>
                    );
                  })}

                  {/* y = x köşegeni */}
                  <line
                    x1={toSvgX(0)}
                    y1={toSvgY(0)}
                    x2={toSvgX(1)}
                    y2={toSvgY(1)}
                    stroke="currentColor"
                    strokeOpacity="0.35"
                    strokeDasharray="5 4"
                    strokeWidth="1.3"
                  />

                  {/* Denge eğrisi */}
                  <path
                    d={eqPath}
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="2.5"
                    className="stroke-[#B80000] dark:stroke-[#38BDF8]"
                  />

                  {/* q-doğrusu */}
                  <line
                    x1={toSvgX(params.zF)}
                    y1={toSvgY(params.zF)}
                    x2={toSvgX(result.xIntersect)}
                    y2={toSvgY(result.yIntersect)}
                    stroke="#F59E0B"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />

                  {/* Zenginleştirme ve Sıyırma doğruları */}
                  {result.feasible && (
                    <>
                      <line
                        x1={toSvgX(params.xD)}
                        y1={toSvgY(params.xD)}
                        x2={toSvgX(result.xIntersect)}
                        y2={toSvgY(result.yIntersect)}
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <line
                        x1={toSvgX(params.xB)}
                        y1={toSvgY(params.xB)}
                        x2={toSvgX(result.xIntersect)}
                        y2={toSvgY(result.yIntersect)}
                        stroke="#94A3B8"
                        strokeWidth="2"
                      />
                    </>
                  )}

                  {/* Basamak (raf) merdiveni */}
                  {result.feasible && staircasePolyline && (
                    <polyline
                      points={staircasePolyline}
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="1.8"
                    />
                  )}

                  {/* Kilit noktalar: xB, zF, xD */}
                  {[
                    {val: params.xB, label: 'x_B'},
                    {val: params.zF, label: 'z_F'},
                    {val: params.xD, label: 'x_D'},
                  ].map((pt) => (
                    <g key={pt.label}>
                      <circle
                        cx={toSvgX(pt.val)}
                        cy={toSvgY(pt.val)}
                        r="4"
                        className="fill-[#B80000] dark:fill-[#F87171]"
                      />
                      <text
                        x={toSvgX(pt.val) + 6}
                        y={toSvgY(pt.val) + 12}
                        fontSize="10"
                        fontWeight="600"
                        className="font-mono fill-current"
                      >
                        {pt.label}
                      </text>
                    </g>
                  ))}

                  {/* Raf noktaları (etkileşimli) */}
                  {result.feasible &&
                    result.stages.map((stage, idx) => {
                      const isSelected = selectedStageIdx === idx;
                      return (
                        <circle
                          key={stage.stageNumber}
                          cx={toSvgX(stage.xLiquid)}
                          cy={toSvgY(stage.yVapor)}
                          r={isSelected ? 5.5 : 3.5}
                          onMouseEnter={() => setSelectedStageIdx(idx)}
                          onClick={() => setSelectedStageIdx(idx)}
                          className={`cursor-pointer transition-all ${
                            stage.zone === 'Besleme'
                              ? 'fill-[#F59E0B]'
                              : isSelected
                                ? 'fill-[#38BDF8]'
                                : 'fill-emerald-500'
                          }`}
                        />
                      );
                    })}

                  {/* Eksen Başlıkları */}
                  <text
                    x={(plotLeft + plotRight) / 2}
                    y={plotBottom + 38}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    className="font-mono fill-current"
                  >
                    x (Sıvı Fazı Uçucu Bileşen Mol Kesri)
                  </text>
                  <text
                    x="18"
                    y={(plotTop + plotBottom) / 2}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    transform={`rotate(-90 18 ${(plotTop + plotBottom) / 2})`}
                    className="font-mono fill-current"
                  >
                    y (Buhar Fazı Uçucu Bileşen Mol Kesri)
                  </text>
                </svg>

                {/* Grafik Lejantı */}
                <div className="pt-3 mt-2 border-t border-[#E2E4E6] dark:border-[#1E293B] flex flex-wrap items-center gap-4 text-[11px] font-mono text-[#54565A] dark:text-[#94A3B8]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-[#B80000] dark:bg-[#38BDF8]" />
                    Denge Eğrisi (y*)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-[#141414] dark:bg-[#E2E8F0]" />
                    İşletme Doğruları
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-[#F59E0B]" />
                    q-Doğrusu
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-emerald-500" />
                    Teorik Raflar
                  </span>
                </div>
              </div>

              {/* Sağ Mini İnceleme Kutusu */}
              <div className="xl:col-span-4 space-y-4">
                <div className="bg-white dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] p-4 space-y-3">
                  <h3 className="text-xs font-mono font-semibold text-[#B80000] dark:text-[#38BDF8]">
                    Kütle Denkliği (F = D + B)
                  </h3>
                  <dl className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <dt className="text-[#54565A] dark:text-[#94A3B8]">Distilat (D)</dt>
                      <dd className="font-mono tabular-nums font-bold text-[#141414] dark:text-[#F1F5F9]">
                        {result.distillateFlow.toFixed(1)} kmol/h
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#54565A] dark:text-[#94A3B8]">Dip Ürün (B)</dt>
                      <dd className="font-mono tabular-nums font-bold text-[#141414] dark:text-[#F1F5F9]">
                        {result.bottomsFlow.toFixed(1)} kmol/h
                      </dd>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-[#E2E4E6] dark:border-[#1E293B]">
                      <dt className="text-[#54565A] dark:text-[#94A3B8]">Zenginleştirme L / V</dt>
                      <dd className="font-mono tabular-nums text-[#141414] dark:text-[#E2E8F0]">
                        {result.liquidRectifying.toFixed(0)} / {result.vaporRectifying.toFixed(0)}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#54565A] dark:text-[#94A3B8]">Sıyırma L' / V'</dt>
                      <dd className="font-mono tabular-nums text-[#141414] dark:text-[#E2E8F0]">
                        {result.liquidStripping.toFixed(0)} / {result.vaporStripping.toFixed(0)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="bg-white dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] p-4 space-y-2">
                  <h3 className="text-xs font-mono font-semibold text-[#54565A] dark:text-[#94A3B8]">
                    Seçili Raf İncelemesi
                  </h3>
                  {activeStageDetail ? (
                    <div className="space-y-1.5 text-xs">
                      <p className="font-bold text-[#141414] dark:text-[#F1F5F9]">
                        {activeStageDetail.stageNumber}. Teorik Raf ·{' '}
                        <span className="text-[#B80000] dark:text-[#38BDF8]">
                          {activeStageDetail.zone}
                        </span>
                      </p>
                      <p className="font-mono tabular-nums text-[#54565A] dark:text-[#CBD5E1]">
                        x_n = {activeStageDetail.xLiquid.toFixed(4)} · y_n ={' '}
                        {activeStageDetail.yVapor.toFixed(4)}
                      </p>
                    </div>
                  ) : (
                    <p className="text-xs text-[#54565A] dark:text-[#94A3B8]">
                      Grafikteki yeşil/sarı raf noktalarının üzerine gelerek o rafın
                      sıvı (x_n) ve buhar (y_n) mol kesrini inceleyebilirsiniz.
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setShowStageTable((v) => !v)}
                  className="w-full px-4 py-2.5 text-xs font-bold border border-[#D8DCE0] dark:border-[#334155] bg-white dark:bg-[#111827] text-[#141414] dark:text-[#F1F5F9] hover:bg-[#F6F6F6] dark:hover:bg-[#1E293B] transition-colors cursor-pointer"
                >
                  {showStageTable
                    ? 'Raf Tablosunu Gizle'
                    : `Raf Basamak Tablosunu Göster (${result.stages.length} Raf)`}
                </button>
              </div>
            </div>

            {/* 4-Sütun KPI Şeridi */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] p-4">
                <p className="text-[11px] font-mono text-[#54565A] dark:text-[#94A3B8]">
                  Teorik Raf Sayısı
                </p>
                <p className="text-2xl font-mono tabular-nums font-bold text-[#141414] dark:text-[#F1F5F9] mt-1">
                  {result.feasible ? result.theoreticalStages : '—'}
                </p>
                <p className="text-[11px] font-mono text-[#54565A] dark:text-[#94A3B8] mt-0.5">
                  {result.feasible
                    ? `Kesirli: ${result.exactStages.toFixed(2)}`
                    : 'Hesaplanamadı'}
                </p>
              </div>

              <div className="bg-white dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] p-4">
                <p className="text-[11px] font-mono text-[#54565A] dark:text-[#94A3B8]">
                  Besleme Rafı
                </p>
                <p className="text-2xl font-mono tabular-nums font-bold text-[#141414] dark:text-[#F1F5F9] mt-1">
                  {result.feasible ? `${result.feedStage}. raf` : '—'}
                </p>
                <p className="text-[11px] font-mono text-[#54565A] dark:text-[#94A3B8] mt-0.5">
                  Tepe = 1. raf
                </p>
              </div>

              <div className="bg-white dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] p-4">
                <p className="text-[11px] font-mono text-[#54565A] dark:text-[#94A3B8]">
                  Minimum Geri Akış
                </p>
                <p className="text-2xl font-mono tabular-nums font-bold text-[#B80000] dark:text-[#38BDF8] mt-1">
                  {result.rMin.toFixed(2)}
                </p>
                <p className="text-[11px] font-mono text-[#54565A] dark:text-[#94A3B8] mt-0.5">
                  R / R_min ={' '}
                  {result.rMin > 0
                    ? (params.refluxRatio / result.rMin).toFixed(2)
                    : '—'}
                </p>
              </div>

              <div className="bg-white dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] p-4">
                <p className="text-[11px] font-mono text-[#54565A] dark:text-[#94A3B8]">
                  Fenske Min. Raf (N_min)
                </p>
                <p className="text-2xl font-mono tabular-nums font-bold text-[#141414] dark:text-[#F1F5F9] mt-1">
                  {result.nMin.toFixed(1)}
                </p>
                <p className="text-[11px] font-mono text-[#54565A] dark:text-[#94A3B8] mt-0.5">
                  Toplam geri akışta
                </p>
              </div>
            </div>

            {/* Adım Adım Raf Tablosu */}
            {showStageTable && result.feasible && result.stages.length > 0 && (
              <div className="bg-white dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] overflow-x-auto max-h-72 overflow-y-auto">
                <table className="w-full text-left text-xs font-mono tabular-nums">
                  <thead className="sticky top-0 bg-[#F8F9FA] dark:bg-[#090D16] border-b border-[#D8DCE0] dark:border-[#1E293B] text-[#54565A] dark:text-[#94A3B8]">
                    <tr>
                      <th className="px-4 py-2.5">Raf No</th>
                      <th className="px-4 py-2.5">Kolon Bölgesi</th>
                      <th className="px-4 py-2.5">x_n (Sıvı)</th>
                      <th className="px-4 py-2.5">y_n (Buhar)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECEEF0] dark:divide-[#1E293B]">
                    {result.stages.map((s) => (
                      <tr
                        key={s.stageNumber}
                        className="hover:bg-[#F8F9FA] dark:hover:bg-[#1E293B]/50"
                      >
                        <td className="px-4 py-2 font-semibold text-[#141414] dark:text-[#F1F5F9]">
                          {s.stageNumber}
                        </td>
                        <td className="px-4 py-2 text-[#54565A] dark:text-[#CBD5E1]">
                          {s.zone}
                        </td>
                        <td className="px-4 py-2 text-[#141414] dark:text-[#F1F5F9]">
                          {s.xLiquid.toFixed(4)}
                        </td>
                        <td className="px-4 py-2 text-[#141414] dark:text-[#F1F5F9]">
                          {s.yVapor.toFixed(4)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* MOD 2: Ham Petrol Atmosferik Ayrımsal Damıtma Kolonu Simülatörü */
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Sol: Ham Petrol ve Fırın Kontrolü */}
          <div className="lg:col-span-4 p-5 sm:p-6 bg-white dark:bg-[#111827] border-b lg:border-b-0 lg:border-r border-[#D8DCE0] dark:border-[#1E293B] space-y-5">
            <div className="pb-3 border-b border-[#E2E4E6] dark:border-[#1E293B] flex items-center gap-2 text-xs font-bold text-[#141414] dark:text-[#F1F5F9]">
              <Flame className="w-4 h-4 text-[#B80000] dark:text-[#F59E0B]" />
              <span>Atmosferik Kolon İşletme Koşulları</span>
            </div>

            {/* Ham Petrol Seçimi */}
            <div className="space-y-2">
              <span className="block text-xs font-semibold text-[#141414] dark:text-[#E2E8F0]">
                Ham Petrol Tipi
              </span>
              <div className="grid grid-cols-1 gap-2">
                {CRUDE_PRESETS.map((preset) => {
                  const active = crudeId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setCrudeId(preset.id)}
                      className={`p-3 text-left border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#141414] text-white border-[#141414] dark:bg-[#0284C7]/20 dark:text-[#F1F5F9] dark:border-[#38BDF8]'
                          : 'bg-[#F8F9FA] dark:bg-[#090D16] border-[#D8DCE0] dark:border-[#1E293B] text-[#141414] dark:text-[#CBD5E1] hover:border-[#94A3B8]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span>{preset.name}</span>
                        <span className="font-mono tabular-nums opacity-85">
                          {preset.api} · {preset.sulfur}
                        </span>
                      </div>
                      <p className="text-[11px] opacity-80 mt-1 leading-snug">
                        {preset.note}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Fırın Çıkış Sıcaklığı */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <label
                  htmlFor="crude-temp"
                  className="font-semibold text-[#141414] dark:text-[#E2E8F0]"
                >
                  Borulu Fırın Çıkış Sıcaklığı
                </label>
                <span className="font-mono tabular-nums font-semibold text-[#B80000] dark:text-[#FBBF24]">
                  {furnaceTemp} °C
                </span>
              </div>
              <input
                id="crude-temp"
                type="range"
                min={320}
                max={400}
                step={5}
                value={furnaceTemp}
                onChange={(e) => setFurnaceTemp(Number(e.target.value))}
                className="w-full accent-[#B80000] dark:accent-[#38BDF8] cursor-pointer"
              />
            </div>

            {/* Tepe Basıncı */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <label
                  htmlFor="crude-pressure"
                  className="font-semibold text-[#141414] dark:text-[#E2E8F0]"
                >
                  Kolon Tepe Basıncı
                </label>
                <span className="font-mono tabular-nums font-semibold text-[#141414] dark:text-[#38BDF8]">
                  {topPressure.toFixed(1)} atm
                </span>
              </div>
              <input
                id="crude-pressure"
                type="range"
                min={1.0}
                max={2.5}
                step={0.1}
                value={topPressure}
                onChange={(e) => setTopPressure(Number(e.target.value))}
                className="w-full accent-[#B80000] dark:accent-[#38BDF8] cursor-pointer"
              />
            </div>

            {/* Besleme Debisi */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <label
                  htmlFor="crude-feed"
                  className="font-semibold text-[#141414] dark:text-[#E2E8F0]"
                >
                  Ham Petrol Besleme Debisi
                </label>
                <span className="font-mono tabular-nums font-semibold text-[#141414] dark:text-[#F1F5F9]">
                  {crudeFeedRate} ton/saat
                </span>
              </div>
              <input
                id="crude-feed"
                type="range"
                min={100}
                max={1000}
                step={50}
                value={crudeFeedRate}
                onChange={(e) => setCrudeFeedRate(Number(e.target.value))}
                className="w-full accent-[#B80000] dark:accent-[#38BDF8] cursor-pointer"
              />
            </div>

            {/* Geri Akış Şiddeti */}
            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-[#141414] dark:text-[#E2E8F0]">
                Geri Akış &amp; Püskürtme (Pump-Around) Şiddeti
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  {id: 'low' as const, label: 'Düşük'},
                  {id: 'std' as const, label: 'Standart'},
                  {id: 'high' as const, label: 'Yüksek'},
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setRefluxIntensity(opt.id)}
                    className={`py-1.5 text-xs font-semibold border cursor-pointer transition-colors ${
                      refluxIntensity === opt.id
                        ? 'bg-[#141414] text-white border-[#141414] dark:bg-[#0284C7] dark:border-[#38BDF8]'
                        : 'bg-[#F8F9FA] dark:bg-[#090D16] border-[#D8DCE0] dark:border-[#334155] text-[#54565A] dark:text-[#94A3B8]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sağ: Etkileşimli Damıtma Kulesi ve Kesim Detayı */}
          <div className="lg:col-span-8 p-5 sm:p-6 space-y-5">
            {/* İşletme Uyarısı */}
            {crudeYields.cokingRisk ? (
              <div className="px-4 py-3 border bg-amber-50 dark:bg-amber-950/35 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 flex items-center gap-2.5 text-xs font-semibold">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>
                  Uyarı: Fırın sıcaklığı ({furnaceTemp} °C) termal bozunma sınırını
                  aşıyor; borularda koklaşma riski oluşur. Bu sıcaklığın üstündeki
                  ayrım için Vakum Damıtma Kolonu kullanılmalıdır.
                </span>
              </div>
            ) : crudeYields.underheated ? (
              <div className="px-4 py-3 border bg-sky-50 dark:bg-sky-950/35 border-sky-200 dark:border-sky-800 text-sky-900 dark:text-sky-200 flex items-center gap-2.5 text-xs font-semibold">
                <AlertTriangle className="w-4 h-4 shrink-0 text-sky-600 dark:text-sky-400" />
                <span>
                  Bilgi: Düşük fırın sıcaklığı ({furnaceTemp} °C) nedeniyle dizel ve
                  orta distilat fraksiyonunun önemli bölümü dip kalıntıda kalıyor.
                </span>
              </div>
            ) : (
              <div className="px-4 py-3 border bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/70 text-emerald-900 dark:text-emerald-200 flex items-center gap-2.5 text-xs font-semibold">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>
                  Nominal İşletme: {furnaceTemp} °C fırın çıkışı ve{' '}
                  {topPressure.toFixed(1)} atm tepe basıncında kararlı ayrımsal
                  yoğuşma sağlanıyor.
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              {/* İnteraktif Kolon Kesimi */}
              <div className="xl:col-span-7 bg-white dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#54565A] dark:text-[#94A3B8] pb-2 border-b border-[#E2E4E6] dark:border-[#1E293B]">
                  <span>Atmosferik Fraksiyonlama Kulesi (Kesime Tıklayın)</span>
                  <span className="tabular-nums">{crudeFeedRate} t/h</span>
                </div>

                <div className="space-y-2">
                  {FRACTION_CUTS.map((cut) => {
                    const isSelected = selectedCut === cut.id;
                    const pct = crudeYields.pct[cut.id];
                    const tph = crudeYields.tonsPerHour[cut.id];
                    return (
                      <button
                        key={cut.id}
                        type="button"
                        onClick={() => setSelectedCut(cut.id)}
                        className={`w-full text-left p-3.5 border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#F8F9FA] dark:bg-[#090D16] border-[#141414] dark:border-[#38BDF8]'
                            : 'bg-white dark:bg-[#111827] border-[#E2E4E6] dark:border-[#1E293B] hover:border-[#94A3B8]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2 font-bold text-[#141414] dark:text-[#F1F5F9]">
                            <span
                              className="w-2.5 h-2.5 shrink-0"
                              style={{backgroundColor: cut.colorDark}}
                            />
                            <span>{cut.name}</span>
                          </div>
                          <span className="font-mono tabular-nums font-bold text-[#141414] dark:text-[#F1F5F9]">
                            %{pct.toFixed(1)} · {tph.toFixed(1)} t/h
                          </span>
                        </div>

                        <div className="mt-2 w-full h-2 bg-[#ECEEF0] dark:bg-[#1E293B] overflow-hidden">
                          <div
                            className="h-full transition-all duration-200"
                            style={{
                              width: `${Math.min(100, pct)}%`,
                              backgroundColor: cut.colorDark,
                            }}
                          />
                        </div>

                        <div className="mt-1.5 flex items-center justify-between text-[11px] font-mono text-[#54565A] dark:text-[#94A3B8]">
                          <span>Kaynama: {cut.boilingRange}</span>
                          <span>Zincir: {cut.carbons}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Seçili Fraksiyon Teknik Detay Kartı */}
              <div className="xl:col-span-5 bg-white dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] p-5 space-y-4">
                <div className="pb-3 border-b border-[#E2E4E6] dark:border-[#1E293B]">
                  <p className="text-[11px] font-mono font-semibold text-[#B80000] dark:text-[#38BDF8]">
                    Seçili Fraksiyon · {activeFraction.carbons}
                  </p>
                  <h3 className="text-lg font-extrabold text-[#141414] dark:text-[#F1F5F9] mt-0.5">
                    {activeFraction.name}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-[#F8F9FA] dark:bg-[#090D16] border border-[#E2E4E6] dark:border-[#1E293B]">
                    <span className="block text-[11px] font-mono text-[#54565A] dark:text-[#94A3B8]">
                      Verim Payı
                    </span>
                    <span className="text-lg font-mono tabular-nums font-bold text-[#141414] dark:text-[#F1F5F9]">
                      %{crudeYields.pct[activeFraction.id].toFixed(1)}
                    </span>
                  </div>
                  <div className="p-3 bg-[#F8F9FA] dark:bg-[#090D16] border border-[#E2E4E6] dark:border-[#1E293B]">
                    <span className="block text-[11px] font-mono text-[#54565A] dark:text-[#94A3B8]">
                      Kütle Debisi
                    </span>
                    <span className="text-lg font-mono tabular-nums font-bold text-[#141414] dark:text-[#38BDF8]">
                      {crudeYields.tonsPerHour[activeFraction.id].toFixed(1)} t/h
                    </span>
                  </div>
                </div>

                <div className="space-y-3 text-xs leading-relaxed">
                  <div>
                    <p className="font-bold text-[#141414] dark:text-[#F1F5F9]">
                      Kaynama Sıcaklığı Penceresi
                    </p>
                    <p className="font-mono text-[#54565A] dark:text-[#CBD5E1] mt-0.5">
                      {activeFraction.boilingRange}
                    </p>
                  </div>

                  <div>
                    <p className="font-bold text-[#141414] dark:text-[#F1F5F9]">
                      Nihai Ürünler
                    </p>
                    <p className="text-[#54565A] dark:text-[#CBD5E1] mt-0.5">
                      {activeFraction.products}
                    </p>
                  </div>

                  <div>
                    <p className="font-bold text-[#141414] dark:text-[#F1F5F9]">
                      Sonraki Rafineri İşlemi
                    </p>
                    <p className="text-[#54565A] dark:text-[#38BDF8] mt-0.5">
                      {activeFraction.downstreamUnit}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#E2E4E6] dark:border-[#1E293B]">
                    <p className="text-[#3F4347] dark:text-[#CBD5E1]">
                      {activeFraction.chemistryNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
