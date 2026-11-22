import type {
  DistillationParams,
  DistillationResult,
  MixturePreset,
  StageStep,
} from '../types';

export const MIXTURE_PRESETS: MixturePreset[] = [
  {
    id: 'benzen-toluen',
    name: 'Benzen – Toluen (1 atm)',
    alpha: 2.45,
    note: 'İdeal davranışa yakın klasik ikili sistem.',
  },
  {
    id: 'metanol-su',
    name: 'Metanol – Su (İdealize)',
    alpha: 3.2,
    note: 'Sabit bağıl uçuculuk yaklaşımıyla eğitim modeli.',
  },
  {
    id: 'heptan-oktan',
    name: 'n-Heptan – n-Oktan',
    alpha: 2.15,
    note: 'Hidrokarbon fraksiyonlama referans karışımı.',
  },
  {
    id: 'ozel',
    name: 'Özel Karışım',
    alpha: 2.0,
    note: 'Bağıl uçuculuğu (α) elle belirleyin.',
  },
];

export const DEFAULT_PARAMS: DistillationParams = {
  presetId: 'benzen-toluen',
  alpha: 2.45,
  feedFlow: 100,
  zF: 0.45,
  q: 1.0,
  xD: 0.94,
  xB: 0.06,
  refluxRatio: 2.2,
};

export function equilibriumY(x: number, alpha: number): number {
  const clamped = Math.max(0, Math.min(1, x));
  return (alpha * clamped) / (1 + (alpha - 1) * clamped);
}

export function equilibriumX(y: number, alpha: number): number {
  const clamped = Math.max(0, Math.min(1, y));
  const denom = alpha - (alpha - 1) * clamped;
  if (denom <= 1e-12) return 1;
  return Math.max(0, Math.min(1, clamped / denom));
}

function solveQEquilibriumIntersection(
  zF: number,
  q: number,
  alpha: number,
): {x: number; y: number} {
  // q = 1: dikey doğru (x = zF)
  if (Math.abs(q - 1) < 1e-4) {
    return {x: zF, y: equilibriumY(zF, alpha)};
  }
  // q = 0: yatay doğru (y = zF)
  if (Math.abs(q) < 1e-4) {
    return {x: equilibriumX(zF, alpha), y: zF};
  }

  const slope = q / (q - 1);
  const intercept = -zF / (q - 1);
  const qLineY = (x: number) => slope * x + intercept;

  // q > 1 için kesişim [zF, 1] aralığındadır; q < 1 için [0, zF] aralığındadır
  let low = q > 1 ? zF : 0;
  let high = q > 1 ? 1 : zF;

  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    const diff = equilibriumY(mid, alpha) - qLineY(mid);
    if (q > 1) {
      if (diff > 0) low = mid;
      else high = mid;
    } else {
      if (diff > 0) high = mid;
      else low = mid;
    }
  }

  const x = (low + high) / 2;
  return {x, y: equilibriumY(x, alpha)};
}

export function solveMcCabeThiele(params: DistillationParams): DistillationResult {
  const {alpha, feedFlow, zF, q, xD, xB, refluxRatio} = params;

  // Kütle denkliği
  const denom = Math.max(1e-6, xD - xB);
  const distillateFlow =
    xD > zF && zF > xB ? (feedFlow * (zF - xB)) / denom : 0;
  const bottomsFlow = Math.max(0, feedFlow - distillateFlow);
  const liquidRectifying = refluxRatio * distillateFlow;
  const vaporRectifying = (refluxRatio + 1) * distillateFlow;
  const liquidStripping = liquidRectifying + q * feedFlow;
  const vaporStripping = vaporRectifying - (1 - q) * feedFlow;

  // Fenske minimum raf sayısı (toplam geri akış)
  const fenskeNum = Math.log((xD * (1 - xB)) / (xB * (1 - xD)));
  const nMin = alpha > 1 ? fenskeNum / Math.log(alpha) : 0;

  // Besleme & denge eğrisi kesişimi -> R_min
  const pinch = solveQEquilibriumIntersection(zF, q, alpha);
  const pinchDenom = pinch.y - pinch.x;
  const rMin =
    pinchDenom > 1e-6 && pinch.y < xD
      ? Math.max(0, (xD - pinch.y) / pinchDenom)
      : 0;

  // Temel geçerlilik kontrolleri
  if (!(xB < zF && zF < xD)) {
    return {
      feasible: false,
      message:
        'Geçersiz bileşim sıralaması: x_B < z_F < x_D koşulu sağlanmalıdır.',
      rMin,
      nMin,
      exactStages: 0,
      theoreticalStages: 0,
      feedStage: 0,
      distillateFlow,
      bottomsFlow,
      liquidRectifying,
      vaporRectifying,
      liquidStripping,
      vaporStripping,
      xPinch: pinch.x,
      yPinch: pinch.y,
      xIntersect: zF,
      yIntersect: zF,
      staircasePoints: [],
      stages: [],
    };
  }

  if (alpha <= 1.05) {
    return {
      feasible: false,
      message: 'Bağıl uçuculuk (α) 1’e çok yakın olduğu için ayrım pratik değildir.',
      rMin,
      nMin,
      exactStages: 0,
      theoreticalStages: 0,
      feedStage: 0,
      distillateFlow,
      bottomsFlow,
      liquidRectifying,
      vaporRectifying,
      liquidStripping,
      vaporStripping,
      xPinch: pinch.x,
      yPinch: pinch.y,
      xIntersect: zF,
      yIntersect: zF,
      staircasePoints: [],
      stages: [],
    };
  }

  // Zenginleştirme doğrusu ile q-doğrusunun kesişimi
  const mRect = refluxRatio / (refluxRatio + 1);
  const bRect = xD / (refluxRatio + 1);

  let xIntersect: number;
  let yIntersect: number;

  if (Math.abs(q - 1) < 1e-4) {
    xIntersect = zF;
    yIntersect = mRect * zF + bRect;
  } else {
    const mQ = q / (q - 1);
    const bQ = -zF / (q - 1);
    const slopeDiff = mQ - mRect;
    if (Math.abs(slopeDiff) < 1e-7) {
      xIntersect = pinch.x;
      yIntersect = pinch.y;
    } else {
      xIntersect = (bRect - bQ) / slopeDiff;
      yIntersect = mRect * xIntersect + bRect;
    }
  }

  // Pinch (kısılma) kontrolü: R <= R_min ise işletme doğrusu denge eğrisinin üstüne çıkar
  if (refluxRatio <= rMin + 1e-3 || yIntersect >= equilibriumY(xIntersect, alpha)) {
    return {
      feasible: false,
      message: `Seçilen geri akış oranı (R = ${refluxRatio.toFixed(2)}) minimum geri akışın (R_min = ${rMin.toFixed(2)}) altında veya sınırında; raflar sonsuza gider.`,
      rMin,
      nMin,
      exactStages: Infinity,
      theoreticalStages: 0,
      feedStage: 0,
      distillateFlow,
      bottomsFlow,
      liquidRectifying,
      vaporRectifying,
      liquidStripping,
      vaporStripping,
      xPinch: pinch.x,
      yPinch: pinch.y,
      xIntersect,
      yIntersect,
      staircasePoints: [],
      stages: [],
    };
  }

  // Sıyırma işletme doğrusu (x_B, x_B) -> (xIntersect, yIntersect)
  const stripDenom = xIntersect - xB;
  const mStrip = stripDenom > 1e-6 ? (yIntersect - xB) / stripDenom : 1;
  const bStrip = xB - mStrip * xB;

  const operatingY = (x: number): number =>
    x >= xIntersect ? mRect * x + bRect : mStrip * x + bStrip;

  // Basamak çizimi (x_D, x_D noktasından aşağı)
  const staircasePoints: Array<{x: number; y: number}> = [{x: xD, y: xD}];
  const stages: StageStep[] = [];

  let currentX = xD;
  let currentY = xD;
  let feedStage = 0;
  let switchedToStripping = false;
  let exactStages = 0;
  const maxStages = 60;

  for (let i = 1; i <= maxStages; i++) {
    const prevX = currentX;
    const nextX = equilibriumX(currentY, alpha);
    staircasePoints.push({x: nextX, y: currentY});

    let zone: StageStep['zone'] = switchedToStripping
      ? 'Sıyırma'
      : 'Zenginleştirme';

    if (!switchedToStripping && nextX <= xIntersect) {
      switchedToStripping = true;
      feedStage = i;
      zone = 'Besleme';
    }

    stages.push({
      stageNumber: i,
      xLiquid: nextX,
      yVapor: currentY,
      zone,
    });

    if (nextX <= xB) {
      const stepSpan = prevX - nextX;
      const fraction = stepSpan > 1e-9 ? (prevX - xB) / stepSpan : 1;
      exactStages = i - 1 + Math.max(0, Math.min(1, fraction));
      staircasePoints.push({x: nextX, y: nextX});
      break;
    }

    const nextY = operatingY(nextX);
    staircasePoints.push({x: nextX, y: nextY});
    currentX = nextX;
    currentY = nextY;

    if (i === maxStages) {
      return {
        feasible: false,
        message:
          'Raf sayısı 60 basamağı aştı; geri akış oranını (R) artırarak yeniden deneyin.',
        rMin,
        nMin,
        exactStages: 60,
        theoreticalStages: 60,
        feedStage,
        distillateFlow,
        bottomsFlow,
        liquidRectifying,
        vaporRectifying,
        liquidStripping,
        vaporStripping,
        xPinch: pinch.x,
        yPinch: pinch.y,
        xIntersect,
        yIntersect,
        staircasePoints,
        stages,
      };
    }
  }

  return {
    feasible: true,
    message: 'Kararlı işletme koşulları sağlandı.',
    rMin,
    nMin,
    exactStages,
    theoreticalStages: stages.length,
    feedStage: feedStage || stages.length,
    distillateFlow,
    bottomsFlow,
    liquidRectifying,
    vaporRectifying,
    liquidStripping,
    vaporStripping,
    xPinch: pinch.x,
    yPinch: pinch.y,
    xIntersect,
    yIntersect,
    staircasePoints,
    stages,
  };
}

export function exportStagesToCsv(
  params: DistillationParams,
  result: DistillationResult,
): string {
  const header = [
    `# ChemUnity McCabe-Thiele Sonuclari (alpha=${params.alpha.toFixed(2)}, R=${params.refluxRatio.toFixed(2)}, q=${params.q.toFixed(2)})`,
    'Raf No,Bolge,Sivi Mol Kesri (x_n),Buhar Mol Kesri (y_n)',
  ];
  const rows = result.stages.map(
    (s) =>
      `${s.stageNumber},${s.zone},${s.xLiquid.toFixed(4)},${s.yVapor.toFixed(4)}`,
  );
  return [...header, ...rows].join('\n');
}
