export interface Template {
  id: string;
  title: string;
  description: string;
  canvaLink: string;
  tags: string[];
  category: 'praia' | 'cidade' | 'aventura' | 'luxo' | 'promocional';
  duration: '15s' | '30s' | '60s';
  isPremium: boolean;
  thumbnail: string;
}

export interface Script {
  id: string;
  destination: string;
  hook: string;
  description: string;
  cta: string;
  caption: string;
  videoTitle: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  plan: 'free' | 'premium';
  templatesUsed: number;
  audiosGenerated: number;
  subscriptionDate?: Date;
  trialEndsAt?: Date;
}

export interface QuizResult {
  plan: 'starter' | 'pro' | 'premium';
  score: number;
  recommendations: string[];
}

export interface TTSRequest {
  text: string;
  voice: 'feminina' | 'masculina';
  speed: number;
  destination: string;
}