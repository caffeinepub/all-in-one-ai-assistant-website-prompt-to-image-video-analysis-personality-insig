export function downloadImage(dataUrl: string, prompt: string) {
  const link = document.createElement('a');
  const filename = `ai-studio-${prompt.slice(0, 30).replace(/[^a-z0-9]/gi, '-')}-${Date.now()}.png`;
  link.download = filename;
  link.href = dataUrl;
  link.click();
}
