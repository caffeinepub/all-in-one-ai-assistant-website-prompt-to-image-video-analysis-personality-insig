export const knowledgeBase = {
  faq: [
    {
      question: 'how to generate image',
      answer: 'Go to the Image tab, enter a prompt describing what you want, and click Generate. The app will create a procedural image based on your prompt.',
      category: 'generation',
    },
    {
      question: 'how to generate video',
      answer: 'Go to the Video tab, enter a prompt, and click Generate. The app will create a short animated video using procedural techniques.',
      category: 'generation',
    },
    {
      question: 'analyze text',
      answer: 'Go to the Analyze tab, select Text Analysis, paste your text, and click Analyze. You will receive sentiment, keywords, and a summary.',
      category: 'analysis',
    },
    {
      question: 'analyze image',
      answer: 'Go to the Analyze tab, select Image Analysis, upload an image, optionally add notes, and click Analyze. The app will extract file metadata.',
      category: 'analysis',
    },
    {
      question: 'personality insights',
      answer: 'Go to the Personality tab, write about yourself, and click Generate. You will receive a Big Five personality trait analysis.',
      category: 'personality',
    },
    {
      question: 'recommendations',
      answer: 'Go to the Discover tab, select a category (movies, songs, or reels), choose filters, and browse recommendations. Click platform buttons to open items.',
      category: 'recommendations',
    },
    {
      question: 'what can this app do',
      answer: 'This app offers: procedural image and video generation, text and image analysis, personality insights, Q&A assistance, and media recommendations.',
      category: 'general',
    },
    {
      question: 'is this ai',
      answer: 'This app uses local algorithms and heuristics, not external AI services. It provides procedural generation and rule-based analysis.',
      category: 'general',
    },
  ],
  limitations: [
    'This is an MVP with on-device processing only.',
    'No external AI models or cloud services are used.',
    'Image and video generation are procedural, not AI-based.',
    'Analysis features use simple heuristics, not machine learning.',
  ],
};
