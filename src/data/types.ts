export type Lang = 'en' | 'ar';
export type AudienceMode = 'public' | 'medical';
export type ThemeMode = 'dark' | 'light';
export type ExposureId = 'cigarette' | 'shisha' | 'vape' | 'passive';

export interface BiText {
  en: string;
  arPublic: string;
  arMedical: string;
}

export interface ExposureItem {
  id: ExposureId;
  accent: 'crimson' | 'amber' | 'cyan' | 'rose';
  label: BiText;
  tagline: BiText;
  keyConstituents: { en: string[]; ar: string[] };
  publicSummary: { en: string; ar: string };
  publicRealityCheck: { en: string; ar: string };
  medicalMechanisms: {
    title: { en: string; ar: string };
    points: { en: string[]; ar: string[] };
  };
  pharmacologyNote: { en: string; ar: string };
  metrics: {
    ciliaIntegrity: number; // 0-100
    coBurden: number; // 0-100
    particulateLoad: number; // 0-100
    nicotineDependenceRisk: number; // 0-100
  };
}

export interface XRayScene {
  id: ExposureId;
  sceneTitle: BiText;
  surfaceCaption: BiText;
  xrayLabel: BiText;
  publicMythBuster: { en: string; ar: string };
  clinicalCard: {
    heading: { en: string; ar: string };
    detail: { en: string; ar: string };
    markers: { en: string[]; ar: string[] };
  };
}

export interface LungMyth {
  id: string;
  segmentIndex: number;
  lobeLabel: { en: string; ar: string };
  mythStatement: { en: string; ar: string };
  options: { en: string[]; ar: string[] };
  correctIndex: number;
  publicExplanation: { en: string; ar: string };
  medicalExplanation: { en: string; ar: string };
}

export interface TimelineMilestone {
  id: string;
  timeLabel: { en: string; ar: string };
  recoveryPublic: { title: string; body: string; arTitle: string; arBody: string };
  recoveryMedical: { title: string; body: string; arTitle: string; arBody: string };
  damagePublic: { title: string; body: string; arTitle: string; arBody: string };
  damageMedical: { title: string; body: string; arTitle: string; arBody: string };
  lungRecoveryPct: number;
}
