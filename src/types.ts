export type SectionId = 'home' | 'simulator' | 'blog';

export type BlogCategory =
  | 'Tümü'
  | 'Ayırma İşlemleri'
  | 'Kütle ve Enerji Denkliği'
  | 'Termodinamik'
  | 'Reaksiyon Mühendisliği'
  | 'Laboratuvar';

export interface BlogPost {
  id: string;
  title: string;
  category: Exclude<BlogCategory, 'Tümü'>;
  author: string;
  publishedAt: string; // YYYY-MM-DD
  readMinutes: number;
  excerpt: string;
  content: string;
  isCustom?: boolean;
}

export interface MixturePreset {
  id: string;
  name: string;
  alpha: number;
  note: string;
}

export interface DistillationParams {
  presetId: string;
  alpha: number;
  feedFlow: number; // kmol/h
  zF: number;
  q: number;
  xD: number;
  xB: number;
  refluxRatio: number;
}

export interface StageStep {
  stageNumber: number;
  xLiquid: number;
  yVapor: number;
  zone: 'Zenginleştirme' | 'Besleme' | 'Sıyırma';
}

export interface DistillationResult {
  feasible: boolean;
  message: string;
  rMin: number;
  nMin: number;
  exactStages: number;
  theoreticalStages: number;
  feedStage: number;
  distillateFlow: number;
  bottomsFlow: number;
  liquidRectifying: number;
  vaporRectifying: number;
  liquidStripping: number;
  vaporStripping: number;
  xPinch: number;
  yPinch: number;
  xIntersect: number;
  yIntersect: number;
  staircasePoints: Array<{x: number; y: number}>;
  stages: StageStep[];
}
