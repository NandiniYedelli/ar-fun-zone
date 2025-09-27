export interface Challenge {
  scene: SceneType;
  title: string;
  text: string;
  options: Option[];
}

export interface Option {
  text: string;
  type: 'good' | 'bad' | 'neutral';
  score: number;
  health: number;
}

export type SceneType = 'forest' | 'ocean' | 'city' | 'arctic';

export interface GameState {
  level: number;
  planetHealth: number;
  ecoScore: number;
  currentScene: SceneType;
  challengeIndex: number;
  gameStarted: boolean;
  gameOver: boolean;
  showChallenge: boolean;
}

export interface Achievement {
  id: string;
  message: string;
  timestamp: number;
}