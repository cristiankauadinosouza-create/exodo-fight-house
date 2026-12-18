export const MODALITIES = ["Muay Thai", "Boxe"] as const;
export type Modality = (typeof MODALITIES)[number];

export const PERIODS = ["Manhã", "Tarde", "Noite"] as const;
export type Period = (typeof PERIODS)[number];
