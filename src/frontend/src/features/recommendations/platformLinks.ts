import { Category } from './recommender';

interface PlatformLink {
  platform: string;
  url: string;
}

export function getPlatformLinks(title: string, category: Category): PlatformLink[] {
  const query = encodeURIComponent(title);
  
  if (category === 'movies') {
    return [
      { platform: 'YouTube', url: `https://www.youtube.com/results?search_query=${query}+trailer` },
      { platform: 'Netflix', url: `https://www.netflix.com/search?q=${query}` },
    ];
  }
  
  if (category === 'songs') {
    return [
      { platform: 'YouTube', url: `https://www.youtube.com/results?search_query=${query}` },
      { platform: 'Spotify', url: `https://open.spotify.com/search/${query}` },
    ];
  }
  
  if (category === 'reels') {
    return [
      { platform: 'YouTube', url: `https://www.youtube.com/results?search_query=${query}+shorts` },
      { platform: 'TikTok', url: `https://www.tiktok.com/search?q=${query}` },
      { platform: 'Instagram', url: `https://www.instagram.com/explore/tags/${query.replace(/\s+/g, '')}` },
    ];
  }
  
  return [];
}
