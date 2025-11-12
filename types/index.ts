export interface Choice {
  id: string;
  title: string;
  description: string;
}

export interface TimelineEvent {
  year: number;
  month: string;
  title: string;
  description: string;
  impact: 'positive' | 'neutral' | 'negative';
  category: 'career' | 'relationships' | 'health' | 'finance' | 'personal' | 'lifestyle';
}

export interface ScenarioMetrics {
  happiness: number; // 0-100
  career: number; // 0-100
  relationships: number; // 0-100
  health: number; // 0-100
  wealth: number; // 0-100
  fulfillment: number; // 0-100
}

export interface Scenario {
  choice: Choice;
  summary: string;
  timeline: TimelineEvent[];
  metrics: ScenarioMetrics;
  keyMoments: string[];
  finalOutlook: string;
}

export interface SimulationResult {
  scenarioA: Scenario;
  scenarioB: Scenario;
  generatedAt: Date;
}
