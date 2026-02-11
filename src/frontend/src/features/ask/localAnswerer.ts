import { knowledgeBase } from './knowledgeBase';

export function answerQuestion(question: string) {
  const q = question.toLowerCase();
  
  // Search FAQ
  const match = knowledgeBase.faq.find(item => 
    q.includes(item.question) || item.question.split(' ').some(word => q.includes(word))
  );
  
  if (match) {
    return {
      text: match.answer,
      citations: [match.category],
    };
  }
  
  // Check for feature-specific keywords
  if (q.includes('image') || q.includes('picture')) {
    return {
      text: 'To generate images, use the Image tab. For analyzing images, use the Analyze tab. Images are created using procedural algorithms.',
      citations: ['generation', 'analysis'],
    };
  }
  
  if (q.includes('video')) {
    return {
      text: 'To generate videos, use the Video tab. Enter a prompt and the app will create a short procedural animation.',
      citations: ['generation'],
    };
  }
  
  if (q.includes('personality') || q.includes('trait')) {
    return {
      text: 'The Personality tab provides Big Five trait analysis based on text you provide about yourself. This is for entertainment purposes only.',
      citations: ['personality'],
    };
  }
  
  if (q.includes('recommend') || q.includes('movie') || q.includes('song') || q.includes('music')) {
    return {
      text: 'The Discover tab offers recommendations for movies, songs, and reels. You can filter by mood and genre, then open items on various platforms.',
      citations: ['recommendations'],
    };
  }
  
  // Default response
  return {
    text: `I can help you with: generating images and videos, analyzing text and images, personality insights, and media recommendations. Try asking about a specific feature! ${knowledgeBase.limitations[0]}`,
    citations: ['general'],
  };
}
