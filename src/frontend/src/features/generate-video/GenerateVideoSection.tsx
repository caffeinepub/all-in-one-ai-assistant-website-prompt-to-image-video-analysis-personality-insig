import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Download, Video, Info } from 'lucide-react';
import { generateProceduralVideo } from './proceduralVideo';
import { downloadVideo } from './download';
import { toast } from 'sonner';

export default function GenerateVideoSection() {
  const [prompt, setPrompt] = useState('');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt');
      return;
    }

    setIsGenerating(true);
    try {
      const url = await generateProceduralVideo(prompt);
      setVideoUrl(url);
      toast.success('Video generated successfully!');
    } catch (error) {
      toast.error('Failed to generate video');
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (videoUrl) {
      downloadVideo(videoUrl, prompt);
      toast.success('Video downloaded!');
    }
  };

  return (
    <div className="space-y-6">
      <Alert className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900">
        <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
        <AlertDescription className="text-sm text-blue-800 dark:text-blue-200">
          <strong>Procedural Animation:</strong> This feature creates deterministic animated patterns based on your
          prompt using on-device rendering. It does not use AI video models.
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Video className="h-5 w-5" />
            Generate Video
          </CardTitle>
          <CardDescription>Enter a prompt to create a unique procedural animation</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="video-prompt">Prompt</Label>
            <Input
              id="video-prompt"
              placeholder="e.g., flowing particles, rotating geometry, pulsing waves..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            />
          </div>

          <Button onClick={handleGenerate} disabled={isGenerating || !prompt.trim()} className="w-full">
            {isGenerating ? 'Generating (this may take a moment)...' : 'Generate Video'}
          </Button>

          {videoUrl && (
            <div className="space-y-4">
              <div className="relative rounded-lg overflow-hidden border bg-muted">
                <video src={videoUrl} controls className="w-full h-auto" />
              </div>
              <Button onClick={handleDownload} variant="outline" className="w-full gap-2">
                <Download className="h-4 w-4" />
                Download Video
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
