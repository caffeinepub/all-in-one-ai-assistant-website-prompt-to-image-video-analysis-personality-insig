export type Category = 'movies' | 'songs' | 'reels';
export type Mood = 'any' | 'happy' | 'sad' | 'energetic' | 'calm';
export type Genre = 'any' | 'action' | 'comedy' | 'drama' | 'romance' | 'scifi' | 'pop' | 'rock' | 'hiphop' | 'electronic';

interface Recommendation {
  title: string;
  description: string;
  tags: string[];
  mood: Mood[];
  genre: Genre[];
}

const movieDatabase: Recommendation[] = [
  { title: 'Inception', description: 'A mind-bending thriller about dreams within dreams', tags: ['thriller', 'mind-bending'], mood: ['energetic'], genre: ['action', 'scifi'] },
  { title: 'The Shawshank Redemption', description: 'A powerful story of hope and friendship', tags: ['inspiring', 'classic'], mood: ['calm'], genre: ['drama'] },
  { title: 'Superbad', description: 'A hilarious coming-of-age comedy', tags: ['funny', 'teen'], mood: ['happy'], genre: ['comedy'] },
  { title: 'The Notebook', description: 'A timeless love story', tags: ['romantic', 'emotional'], mood: ['sad', 'happy'], genre: ['romance', 'drama'] },
  { title: 'Mad Max Fury Road', description: 'Non-stop action in a post-apocalyptic world', tags: ['intense', 'visual'], mood: ['energetic'], genre: ['action'] },
  { title: 'Interstellar', description: 'Epic space exploration and human survival', tags: ['space', 'epic'], mood: ['calm', 'energetic'], genre: ['scifi', 'drama'] },
];

const songDatabase: Recommendation[] = [
  { title: 'Happy - Pharrell Williams', description: 'Upbeat feel-good anthem', tags: ['upbeat', 'feel-good'], mood: ['happy', 'energetic'], genre: ['pop'] },
  { title: 'Someone Like You - Adele', description: 'Emotional ballad about lost love', tags: ['emotional', 'ballad'], mood: ['sad'], genre: ['pop'] },
  { title: 'Eye of the Tiger - Survivor', description: 'Motivational rock classic', tags: ['motivational', 'classic'], mood: ['energetic'], genre: ['rock'] },
  { title: 'Weightless - Marconi Union', description: 'The most relaxing song ever created', tags: ['relaxing', 'ambient'], mood: ['calm'], genre: ['electronic'] },
  { title: 'Lose Yourself - Eminem', description: 'Powerful hip-hop anthem', tags: ['powerful', 'motivational'], mood: ['energetic'], genre: ['hiphop'] },
  { title: 'Bohemian Rhapsody - Queen', description: 'Epic rock opera masterpiece', tags: ['epic', 'classic'], mood: ['energetic', 'happy'], genre: ['rock'] },
];

const reelsDatabase: Recommendation[] = [
  { title: 'Quick Recipe: 5-Minute Pasta', description: 'Easy cooking tutorial', tags: ['cooking', 'tutorial'], mood: ['happy'], genre: ['any'] },
  { title: 'Funny Cat Compilation', description: 'Hilarious cat moments', tags: ['funny', 'animals'], mood: ['happy'], genre: ['comedy'] },
  { title: 'Motivational Workout', description: 'Get pumped for your workout', tags: ['fitness', 'motivation'], mood: ['energetic'], genre: ['any'] },
  { title: 'Relaxing Nature Sounds', description: 'Peaceful forest ambience', tags: ['nature', 'relaxing'], mood: ['calm'], genre: ['any'] },
  { title: 'Dance Challenge', description: 'Trending dance moves', tags: ['dance', 'trending'], mood: ['energetic', 'happy'], genre: ['any'] },
  { title: 'Life Hack: Organization Tips', description: 'Smart ways to organize your space', tags: ['lifehack', 'organization'], mood: ['calm'], genre: ['any'] },
];

function getDatabaseForCategory(category: Category): Recommendation[] {
  switch (category) {
    case 'movies': return movieDatabase;
    case 'songs': return songDatabase;
    case 'reels': return reelsDatabase;
  }
}

export function getRecommendations(
  category: Category,
  mood: Mood,
  genre: Genre,
  search: string
): Recommendation[] {
  const database = getDatabaseForCategory(category);
  
  return database.filter(item => {
    // Mood filter
    if (mood !== 'any' && !item.mood.includes(mood)) return false;
    
    // Genre filter
    if (genre !== 'any' && !item.genre.includes(genre)) return false;
    
    // Search filter
    if (search.trim()) {
      const searchLower = search.toLowerCase();
      const titleMatch = item.title.toLowerCase().includes(searchLower);
      const descMatch = item.description.toLowerCase().includes(searchLower);
      const tagMatch = item.tags.some(tag => tag.toLowerCase().includes(searchLower));
      if (!titleMatch && !descMatch && !tagMatch) return false;
    }
    
    return true;
  });
}
