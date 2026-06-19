export interface Flavor {
  id: string;
  name: string;
  description: string;
  color: string; // Tailwind background or hex values for circles/highlights
  textColor: string;
  tagline: string;
  emoji: string;
  rating: number;
  tags: string[];
}

export interface StoryStep {
  title: string;
  description: string;
  visualState: 'fruit_drop' | 'milk_swirl' | 'cream_forming' | 'scoop_ready';
  illustratedElements: {
    emoji: string;
    label: string;
    style: string;
  }[];
}

export interface Ingredient {
  id: string;
  name: string;
  emoji: string;
  rating: number;
  description: string;
  color: string;
}

export interface SeasonalSpecial {
  id: string;
  name: string;
  season: string;
  description: string;
  badge: string;
  color: string;
  image: string;
}
