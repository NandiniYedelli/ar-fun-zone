import { Challenge } from '../types/game';

export const challenges: Challenge[] = [
  // Forest Challenges
  {
    scene: 'forest',
    title: '🌳 Forest Protection',
    text: 'You discover illegal logging in the ancient forest. The trees are 500 years old and home to rare species. What\'s your action?',
    options: [
      { text: 'Report to authorities immediately', type: 'good', score: 50, health: 5 },
      { text: 'Start a social media campaign', type: 'neutral', score: 25, health: 2 },
      { text: 'Ignore it, not your problem', type: 'bad', score: -25, health: -10 },
      { text: 'Organize community protection', type: 'good', score: 75, health: 8 }
    ]
  },
  {
    scene: 'forest',
    title: '🦋 Biodiversity Crisis',
    text: 'Butterfly populations have dropped 80% due to pesticides. Local farmers are struggling with crop pests. What\'s the best solution?',
    options: [
      { text: 'Introduce natural predators', type: 'good', score: 60, health: 6 },
      { text: 'Use organic farming methods', type: 'good', score: 70, health: 7 },
      { text: 'Continue with pesticides', type: 'bad', score: -30, health: -8 },
      { text: 'Create butterfly sanctuaries', type: 'neutral', score: 40, health: 4 }
    ]
  },
  // Ocean Challenges
  {
    scene: 'ocean',
    title: '🌊 Ocean Plastic Crisis',
    text: 'A massive plastic island threatens marine life. Fish are dying, and the ecosystem is collapsing. Choose your response:',
    options: [
      { text: 'Launch ocean cleanup project', type: 'good', score: 80, health: 10 },
      { text: 'Ban single-use plastics', type: 'good', score: 90, health: 12 },
      { text: 'Let nature handle it', type: 'bad', score: -40, health: -15 },
      { text: 'Recycle plastic into fuel', type: 'neutral', score: 45, health: 5 }
    ]
  },
  {
    scene: 'ocean',
    title: '🐠 Coral Reef Bleaching',
    text: 'Rising ocean temperatures are killing coral reefs. 50% have already died. Marine species are losing their homes. Your move?',
    options: [
      { text: 'Create marine protected areas', type: 'good', score: 65, health: 8 },
      { text: 'Develop heat-resistant corals', type: 'good', score: 85, health: 10 },
      { text: 'Focus on other issues', type: 'bad', score: -35, health: -12 },
      { text: 'Relocate marine species', type: 'neutral', score: 35, health: 3 }
    ]
  },
  // City Challenges
  {
    scene: 'city',
    title: '🏭 Air Pollution Emergency',
    text: 'Smog levels are dangerous. Children can\'t play outside, and respiratory diseases are rising. The city needs immediate action:',
    options: [
      { text: 'Implement car-free days', type: 'good', score: 55, health: 7 },
      { text: 'Switch to renewable energy', type: 'good', score: 95, health: 15 },
      { text: 'Ignore the warnings', type: 'bad', score: -50, health: -18 },
      { text: 'Install air purifiers', type: 'neutral', score: 30, health: 4 }
    ]
  },
  {
    scene: 'city',
    title: '🚗 Traffic and Emissions',
    text: 'Traffic congestion creates massive CO2 emissions. People spend hours stuck in traffic daily. What\'s your urban solution?',
    options: [
      { text: 'Build electric bus network', type: 'good', score: 70, health: 9 },
      { text: 'Create bike-sharing program', type: 'good', score: 60, health: 6 },
      { text: 'Build more roads', type: 'bad', score: -25, health: -8 },
      { text: 'Encourage remote work', type: 'neutral', score: 45, health: 5 }
    ]
  },
  // Arctic Challenges
  {
    scene: 'arctic',
    title: '🐧 Melting Ice Caps',
    text: 'Arctic ice is melting faster than ever. Polar bears and penguins are losing their habitat. Sea levels are rising globally.',
    options: [
      { text: 'Reduce global carbon emissions', type: 'good', score: 100, health: 20 },
      { text: 'Create artificial icebergs', type: 'neutral', score: 40, health: 4 },
      { text: 'Relocate arctic animals', type: 'neutral', score: 35, health: 3 },
      { text: 'Nothing can be done', type: 'bad', score: -60, health: -25 }
    ]
  },
  {
    scene: 'arctic',
    title: '❄ Permafrost Thaw',
    text: 'Thawing permafrost releases methane, accelerating climate change. Ancient viruses might also be released. Critical decision time:',
    options: [
      { text: 'Global climate emergency plan', type: 'good', score: 120, health: 25 },
      { text: 'Research methane capture', type: 'good', score: 80, health: 12 },
      { text: 'Hope for the best', type: 'bad', score: -80, health: -30 },
      { text: 'Focus on adaptation only', type: 'neutral', score: 20, health: 2 }
    ]
  }
];