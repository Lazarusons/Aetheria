
export interface SignatureAnalysis {
  entityName: string;
  resonanceScore: number;
  frequencyBand: string;
  metaphysicalInterpretation: string;
  detectedSignatures: string[];
}

export interface Message {
  role: 'user' | 'model';
  content: string;
  isThinking?: boolean;
}

export enum Tab {
  RESEARCH = 'RESEARCH',
  SCANNER = 'SCANNER',
  ORACLE = 'ORACLE',
  LATENT_SPACE = 'LATENT_SPACE'
}
