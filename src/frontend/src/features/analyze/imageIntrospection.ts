export async function analyzeImage(file: File, userPrompt: string) {
  // Extract basic metadata
  const metadata = `Type: ${file.type}, Size: ${(file.size / 1024).toFixed(2)} KB`;
  
  // Get dimensions
  const img = new Image();
  const dimensions = await new Promise<string>((resolve) => {
    img.onload = () => {
      resolve(`${img.width}x${img.height}px`);
    };
    img.src = URL.createObjectURL(file);
  });
  
  const fullMetadata = `${metadata}, Dimensions: ${dimensions}`;
  
  // Generate notes based on user prompt
  let notes = `Image uploaded on ${new Date().toLocaleDateString()}.`;
  
  if (userPrompt.trim()) {
    notes += ` User notes: ${userPrompt}`;
  } else {
    notes += ' No specific notes provided.';
  }
  
  return {
    metadata: fullMetadata,
    notes,
  };
}
