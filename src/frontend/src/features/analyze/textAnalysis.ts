export function analyzeText(text: string) {
  const words = text.toLowerCase().split(/\s+/);
  
  // Simple sentiment analysis
  const positiveWords = ['good', 'great', 'excellent', 'happy', 'love', 'wonderful', 'amazing', 'fantastic', 'best'];
  const negativeWords = ['bad', 'terrible', 'awful', 'hate', 'worst', 'horrible', 'poor', 'disappointing'];
  
  let positiveCount = 0;
  let negativeCount = 0;
  
  words.forEach(word => {
    if (positiveWords.includes(word)) positiveCount++;
    if (negativeWords.includes(word)) negativeCount++;
  });
  
  let sentiment = 'Neutral';
  if (positiveCount > negativeCount) sentiment = 'Positive';
  else if (negativeCount > positiveCount) sentiment = 'Negative';
  
  // Extract keywords (simple frequency-based)
  const wordFreq = new Map<string, number>();
  const stopWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'is', 'are', 'was', 'were', 'be', 'been', 'being']);
  
  words.forEach(word => {
    if (word.length > 3 && !stopWords.has(word)) {
      wordFreq.set(word, (wordFreq.get(word) || 0) + 1);
    }
  });
  
  const keywords = Array.from(wordFreq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([word]) => word);
  
  // Generate summary (first sentence or first 100 chars)
  const sentences = text.split(/[.!?]+/);
  const summary = sentences[0]?.trim().slice(0, 100) + (sentences[0]?.length > 100 ? '...' : '') || 'No summary available';
  
  return {
    sentiment,
    keywords,
    summary,
  };
}
