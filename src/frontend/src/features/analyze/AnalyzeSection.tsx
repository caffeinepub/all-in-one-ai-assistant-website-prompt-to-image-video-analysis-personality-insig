import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { FileText, Image, AlertTriangle, Loader2 } from 'lucide-react';
import { analyzeText } from './textAnalysis';
import { analyzeImage } from './imageIntrospection';
import { useSaveMessage, useGetMessages, useUploadImage, useGetImagesSorted } from '@/hooks/useQueries';
import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import AuthGate from '@/components/app/AuthGate';
import { EmptyState } from '@/components/app/SectionState';
import { toast } from 'sonner';

function TextAnalysisTab() {
  const [text, setText] = useState('');
  const [analysis, setAnalysis] = useState<ReturnType<typeof analyzeText> | null>(null);
  const saveMessage = useSaveMessage();
  const { identity } = useInternetIdentity();
  const { data: messages = [] } = useGetMessages(identity?.getPrincipal());

  const handleAnalyze = () => {
    if (!text.trim()) {
      toast.error('Please enter some text to analyze');
      return;
    }

    const result = analyzeText(text);
    setAnalysis(result);

    if (identity) {
      saveMessage.mutate({
        content: text,
        analysis: {
          sentiment: result.sentiment,
          keywords: result.keywords,
          summary: result.summary,
        },
      });
    }

    toast.success('Text analyzed successfully!');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Text Analysis
          </CardTitle>
          <CardDescription>Analyze sentiment, extract keywords, and generate summaries</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="text-input">Text to Analyze</Label>
            <Textarea
              id="text-input"
              placeholder="Enter your text here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={6}
            />
          </div>

          <Button onClick={handleAnalyze} disabled={!text.trim() || saveMessage.isPending} className="w-full">
            {saveMessage.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              'Analyze Text'
            )}
          </Button>

          {analysis && (
            <div className="space-y-4 p-4 border rounded-lg bg-muted/50">
              <div>
                <h4 className="font-semibold mb-2">Sentiment</h4>
                <Badge variant={analysis.sentiment === 'Positive' ? 'default' : analysis.sentiment === 'Negative' ? 'destructive' : 'secondary'}>
                  {analysis.sentiment}
                </Badge>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Keywords</h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.keywords.map((keyword, i) => (
                    <Badge key={i} variant="outline">
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Summary</h4>
                <p className="text-sm text-muted-foreground">{analysis.summary}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {identity && messages.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Analysis History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {messages.slice(0, 5).map((msg, i) => (
                <div key={i} className="p-3 border rounded-lg text-sm">
                  <p className="text-muted-foreground mb-2">{msg.content.slice(0, 100)}...</p>
                  {msg.analysis && (
                    <Badge variant="outline" className="text-xs">
                      {msg.analysis.sentiment}
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function ImageAnalysisTab() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [userPrompt, setUserPrompt] = useState('');
  const [analysis, setAnalysis] = useState<Awaited<ReturnType<typeof analyzeImage>> | null>(null);
  const uploadImage = useUploadImage();
  const { identity } = useInternetIdentity();
  const { data: images = [] } = useGetImagesSorted(identity?.getPrincipal());

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result as string);
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      toast.error('Please select an image');
      return;
    }

    const result = await analyzeImage(file, userPrompt);
    setAnalysis(result);

    if (identity) {
      uploadImage.mutate({
        description: result.notes,
        basicMetadata: result.metadata,
        userPrompt: userPrompt || 'No specific questions',
      });
    }

    toast.success('Image analyzed successfully!');
  };

  return (
    <div className="space-y-6">
      <Alert className="bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900">
        <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-500" />
        <AlertDescription className="text-sm text-amber-800 dark:text-amber-200">
          <strong>Non-Biometric Analysis:</strong> This tool extracts basic file metadata only. It does not perform
          face recognition or identify real individuals from photos.
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Image className="h-5 w-5" />
            Image Analysis
          </CardTitle>
          <CardDescription>Upload an image to extract metadata and add notes</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="image-upload">Select Image</Label>
            <Input id="image-upload" type="file" accept="image/*" onChange={handleFileChange} />
          </div>

          {preview && (
            <div className="relative rounded-lg overflow-hidden border bg-muted max-w-md mx-auto">
              <img src={preview} alt="Preview" className="w-full h-auto" />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="user-prompt">Questions or Notes (Optional)</Label>
            <Textarea
              id="user-prompt"
              placeholder="e.g., What should I remember about this image?"
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              rows={3}
            />
          </div>

          <Button onClick={handleAnalyze} disabled={!file || uploadImage.isPending} className="w-full">
            {uploadImage.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              'Analyze Image'
            )}
          </Button>

          {analysis && (
            <div className="space-y-4 p-4 border rounded-lg bg-muted/50">
              <div>
                <h4 className="font-semibold mb-2">File Information</h4>
                <p className="text-sm text-muted-foreground">{analysis.metadata}</p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Notes</h4>
                <p className="text-sm text-muted-foreground">{analysis.notes}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {identity && images.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Image History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {images.slice(0, 5).map((img, i) => (
                <div key={i} className="p-3 border rounded-lg text-sm">
                  <p className="text-muted-foreground mb-1">{img.basicMetadata}</p>
                  <p className="text-xs text-muted-foreground">{img.description.slice(0, 100)}...</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default function AnalyzeSection() {
  const { identity } = useInternetIdentity();

  return (
    <AuthGate message="Please log in to analyze and save your text and image data.">
      <Tabs defaultValue="text" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="text">Text Analysis</TabsTrigger>
          <TabsTrigger value="image">Image Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="text" className="mt-6">
          <TextAnalysisTab />
        </TabsContent>

        <TabsContent value="image" className="mt-6">
          <ImageAnalysisTab />
        </TabsContent>
      </Tabs>
    </AuthGate>
  );
}
