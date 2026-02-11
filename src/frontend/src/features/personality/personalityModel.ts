function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

export function analyzePersonality(text: string) {
  const words = text.toLowerCase().split(/\s+/);
  
  // Trait indicators (simplified heuristic)
  const opennessWords = ['creative', 'curious', 'art', 'music', 'travel', 'new', 'ideas', 'imagination', 'explore'];
  const conscientiousnessWords = ['organized', 'plan', 'schedule', 'goal', 'work', 'responsible', 'detail', 'careful'];
  const extraversionWords = ['social', 'party', 'friends', 'talk', 'outgoing', 'energy', 'people', 'group'];
  const agreeablenessWords = ['kind', 'help', 'care', 'empathy', 'trust', 'cooperative', 'friendly', 'compassion'];
  const neuroticismWords = ['stress', 'worry', 'anxious', 'nervous', 'fear', 'upset', 'emotional', 'sensitive'];
  
  const countMatches = (indicators: string[]) => {
    return words.filter(word => indicators.some(ind => word.includes(ind))).length;
  };
  
  // Base scores with some randomness from text hash
  const seed = hashString(text);
  const baseVariation = (seed % 20) - 10;
  
  const openness = Math.min(100, Math.max(30, 50 + countMatches(opennessWords) * 8 + baseVariation));
  const conscientiousness = Math.min(100, Math.max(30, 50 + countMatches(conscientiousnessWords) * 8 + (seed % 15)));
  const extraversion = Math.min(100, Math.max(30, 50 + countMatches(extraversionWords) * 8 - baseVariation));
  const agreeableness = Math.min(100, Math.max(30, 50 + countMatches(agreeablenessWords) * 8 + (seed % 10)));
  const neuroticism = Math.min(100, Math.max(20, 40 + countMatches(neuroticismWords) * 8 - (seed % 12)));
  
  // Generate summary
  const traits: string[] = [];
  if (openness > 65) traits.push('open to new experiences');
  if (conscientiousness > 65) traits.push('organized and goal-oriented');
  if (extraversion > 65) traits.push('outgoing and energetic');
  if (agreeableness > 65) traits.push('cooperative and compassionate');
  if (neuroticism < 50) traits.push('emotionally stable');
  
  const summary = traits.length > 0
    ? `You appear to be ${traits.join(', ')}. This profile suggests a balanced personality with unique strengths.`
    : 'Your personality profile shows a balanced mix of traits across all dimensions.';
  
  return {
    openness,
    conscientiousness,
    extraversion,
    agreeableness,
    neuroticism,
    summary,
  };
}
