import { Choice, Scenario, TimelineEvent, ScenarioMetrics, SimulationResult } from '@/types';

// Simulated AI scenario generator
// In a production app, this would call an actual AI API (OpenAI, Anthropic, etc.)
export async function generateScenarios(
  choiceA: Choice,
  choiceB: Choice
): Promise<SimulationResult> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 3000));

  const scenarioA = generateScenario(choiceA);
  const scenarioB = generateScenario(choiceB);

  return {
    scenarioA,
    scenarioB,
    generatedAt: new Date(),
  };
}

function generateScenario(choice: Choice): Scenario {
  // This is a simplified generator. In production, this would use:
  // - OpenAI GPT-4 or Claude API to generate realistic narratives
  // - Stable Diffusion or DALL-E for visual generation
  // - Complex decision tree models

  const timeline = generateTimeline(choice);
  const metrics = calculateMetrics(choice, timeline);

  return {
    choice,
    summary: generateSummary(choice),
    timeline,
    metrics,
    keyMoments: extractKeyMoments(timeline),
    finalOutlook: generateFinalOutlook(choice, metrics),
  };
}

function generateTimeline(choice: Choice): TimelineEvent[] {
  const categories: Array<TimelineEvent['category']> = [
    'career', 'relationships', 'health', 'finance', 'personal', 'lifestyle'
  ];

  const timeline: TimelineEvent[] = [];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // Generate 12-15 events over 5 years
  const eventCount = 12 + Math.floor(Math.random() * 4);

  for (let i = 0; i < eventCount; i++) {
    const year = Math.floor(i / 3); // Roughly 3 events per year
    const month = months[Math.floor(Math.random() * 12)];
    const category = categories[Math.floor(Math.random() * categories.length)];
    const impact = ['positive', 'neutral', 'negative'][Math.floor(Math.random() * 3)] as TimelineEvent['impact'];

    timeline.push({
      year,
      month,
      title: generateEventTitle(choice, category, year),
      description: generateEventDescription(choice, category, impact),
      impact,
      category,
    });
  }

  return timeline.sort((a, b) => a.year - b.year);
}

function generateEventTitle(choice: Choice, category: string, year: number): string {
  const titles: Record<string, string[]> = {
    career: [
      'Career Milestone Achieved',
      'New Opportunity Emerges',
      'Professional Recognition',
      'Skills Development',
      'Network Expansion'
    ],
    relationships: [
      'Meaningful Connection',
      'Relationship Evolution',
      'Social Circle Growth',
      'Family Milestone',
      'Deep Friendship Forms'
    ],
    health: [
      'Fitness Goal Reached',
      'Wellness Journey Begins',
      'Health Check-Up',
      'Mental Clarity Achieved',
      'Energy Levels Improve'
    ],
    finance: [
      'Financial Growth',
      'Investment Pays Off',
      'Budget Milestone',
      'Savings Goal Met',
      'Financial Security Increases'
    ],
    personal: [
      'Personal Growth',
      'Self-Discovery Moment',
      'Confidence Boost',
      'Creative Achievement',
      'Life Purpose Clarity'
    ],
    lifestyle: [
      'Lifestyle Upgrade',
      'New Hobby Discovered',
      'Living Situation Improves',
      'Work-Life Balance Found',
      'Adventure Undertaken'
    ],
  };

  const categoryTitles = titles[category] || titles.personal;
  return categoryTitles[Math.floor(Math.random() * categoryTitles.length)];
}

function generateEventDescription(choice: Choice, category: string, impact: string): string {
  const positive = [
    `Following this path leads to significant progress in your ${category}.`,
    `This choice creates opportunities you hadn't anticipated.`,
    `Your decision pays off in unexpected ways.`,
    `Life feels aligned with your values and goals.`,
  ];

  const neutral = [
    `Life continues steadily, with normal ups and downs.`,
    `You navigate challenges with growing wisdom.`,
    `This period brings learning and adaptation.`,
    `You find yourself evolving in subtle ways.`,
  ];

  const negative = [
    `This period presents challenges that test your resolve.`,
    `You face obstacles that require careful navigation.`,
    `Unexpected complications arise, demanding attention.`,
    `This phase requires patience and perseverance.`,
  ];

  const descriptions = impact === 'positive' ? positive : impact === 'negative' ? negative : neutral;
  return descriptions[Math.floor(Math.random() * descriptions.length)];
}

function calculateMetrics(choice: Choice, timeline: TimelineEvent[]): ScenarioMetrics {
  // Calculate based on timeline events
  const positiveEvents = timeline.filter(e => e.impact === 'positive').length;
  const negativeEvents = timeline.filter(e => e.impact === 'negative').length;
  const totalEvents = timeline.length;

  const baseScore = 50;
  const variance = ((positiveEvents - negativeEvents) / totalEvents) * 30;

  const randomize = (base: number) => Math.max(0, Math.min(100, base + (Math.random() * 20 - 10)));

  return {
    happiness: randomize(baseScore + variance),
    career: randomize(baseScore + variance * 0.8),
    relationships: randomize(baseScore + variance * 1.2),
    health: randomize(baseScore + variance * 0.6),
    wealth: randomize(baseScore + variance * 0.9),
    fulfillment: randomize(baseScore + variance * 1.1),
  };
}

function generateSummary(choice: Choice): string {
  return `Five years from now, choosing "${choice.title}" has transformed your life in profound ways. This path has led you through a journey of growth, challenges, and discoveries that have shaped who you've become.`;
}

function extractKeyMoments(timeline: TimelineEvent[]): string[] {
  return timeline
    .filter(e => e.impact === 'positive')
    .slice(0, 5)
    .map(e => `Year ${e.year + 1}: ${e.title}`);
}

function generateFinalOutlook(choice: Choice, metrics: ScenarioMetrics): string {
  const avgScore = Object.values(metrics).reduce((a, b) => a + b, 0) / Object.values(metrics).length;

  if (avgScore >= 75) {
    return `This choice has led to a deeply fulfilling life. You wake up each day with purpose and gratitude, surrounded by meaningful relationships and exciting opportunities. The challenges you faced made you stronger, and you've built a life that truly reflects your values.`;
  } else if (avgScore >= 60) {
    return `Life is good. While not perfect, you've found balance and contentment. You've learned that happiness isn't constant, but you've built resilience and perspective. You have much to be grateful for and continue to grow.`;
  } else if (avgScore >= 40) {
    return `This path has had its struggles, but you're learning and adapting. Some days are harder than others, but you're developing strength and wisdom through the challenges. There's room for improvement, but you're on your way.`;
  } else {
    return `This choice has presented significant challenges. While the journey has been difficult, you're gaining valuable lessons about yourself and what you truly want. Sometimes the hardest paths teach us the most important lessons.`;
  }
}
