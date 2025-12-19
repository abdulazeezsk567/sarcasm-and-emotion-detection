export interface SarcasmResult {
  detected: boolean;
  confidence: number;
  indicators: string[];
}

export interface EmotionDistribution {
  joy: number;
  sadness: number;
  anger: number;
  fear: number;
  surprise: number;
  neutral: number;
}

export interface EmotionResult {
  primary: keyof EmotionDistribution;
  confidence: number;
  distribution: EmotionDistribution;
}

export interface AnalysisDetails {
  sentiment_score: number;
  intensity: 'low' | 'medium' | 'high';
  key_phrases: string[];
}

export interface AnalysisResult {
  sarcasm: SarcasmResult;
  emotion: EmotionResult;
  analysis: AnalysisDetails;
}

export interface AnalysisResponse {
  success: boolean;
  analysis: AnalysisResult;
  originalText: string;
}

export interface AnalysisHistory {
  id: string;
  text: string;
  result: AnalysisResult;
  timestamp: Date;
}

export const EMOTION_COLORS: Record<keyof EmotionDistribution, string> = {
  joy: '#F59E0B',
  sadness: '#3B82F6',
  anger: '#EF4444',
  fear: '#A855F7',
  surprise: '#14B8A6',
  neutral: '#6B7280',
};

export const EMOTION_LABELS: Record<keyof EmotionDistribution, string> = {
  joy: 'Joy',
  sadness: 'Sadness',
  anger: 'Anger',
  fear: 'Fear',
  surprise: 'Surprise',
  neutral: 'Neutral',
};
