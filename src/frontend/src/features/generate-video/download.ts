export function downloadVideo(blobUrl: string, prompt: string) {
  const link = document.createElement('a');
  const filename = `ai-studio-${prompt.slice(0, 30).replace(/[^a-z0-9]/gi, '-')}-${Date.now()}.webm`;
  link.download = filename;
  link.href = blobUrl;
  link.click();
}
