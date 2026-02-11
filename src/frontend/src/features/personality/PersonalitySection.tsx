import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { Info, Loader2 } from 'lucide-react';
import { analyzePersonality } from './personalityModel';
import { useSavePersonalityProfile, useGetMyPersonalityProfile } from '@/hooks/useQueries';
import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import AuthGate from '@/components/app/AuthGate';
import { toast } from 'sonner';

function PersonalityContent() {
  const [text, setText] = useState('');
  const [profile, setProfile] = useState<ReturnType<typeof analyzePersonality> | null>(null);
  const saveProfile = useSavePersonalityProfile();
  const { identity } = useInternetIdentity();
  const { data: savedProfile } = useGetMyPersonalityProfile();

  const handleAnalyze = () => {
    if (!text.trim()) {
      toast.error('Please enter some text about yourself');
      return;
    }

    const result = analyzePersonality(text);
    setProfile(result);

    if (identity) {
      saveProfile.mutate({
        openness: BigInt(result.openness),
        conscientiousness: BigInt(result.conscientiousness),
        extraversion: BigInt(result.extraversion),
        agreeableness: BigInt(result.agreeableness),
        neuroticism: BigInt(result.neuroticism),
        summary: result.summary,
      });
    }

    toast.success('Personality profile generated!');
  };

  const displayProfile = profile || (savedProfile ? {
    openness: Number(savedProfile.openness),
    conscientiousness: Number(savedProfile.conscientiousness),
    extraversion: Number(savedProfile.extraversion),
    agreeableness: Number(savedProfile.agreeableness),
    neuroticism: Number(savedProfile.neuroticism),
    summary: savedProfile.summary,
  } : null);

  return (
    <div className="space-y-6">
      <Alert className="bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-900">
        <Info className="h-4 w-4 text-purple-600 dark:text-purple-400" />
        <AlertDescription className="text-sm text-purple-800 dark:text-purple-200">
          <strong>Entertainment Only:</strong> This personality analysis is for informational and entertainment
          purposes. It is not a psychological assessment or medical diagnosis.
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle>Personality Insights</CardTitle>
          <CardDescription>
            Share some text about yourself to receive a Big Five personality trait analysis
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="personality-text">About You</Label>
            <Textarea
              id="personality-text"
              placeholder="Write about your interests, habits, preferences, or answer: What do you enjoy doing? How do you handle stress? How do you interact with others?"
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={8}
            />
          </div>

          <Button onClick={handleAnalyze} disabled={!text.trim() || saveProfile.isPending} className="w-full">
            {saveProfile.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              'Generate Personality Profile'
            )}
          </Button>
        </CardContent>
      </Card>

      {displayProfile && (
        <Card>
          <CardHeader>
            <CardTitle>Your Personality Traits</CardTitle>
            <CardDescription>Based on the Big Five personality model</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <TraitBar label="Openness" value={displayProfile.openness} />
              <TraitBar label="Conscientiousness" value={displayProfile.conscientiousness} />
              <TraitBar label="Extraversion" value={displayProfile.extraversion} />
              <TraitBar label="Agreeableness" value={displayProfile.agreeableness} />
              <TraitBar label="Neuroticism" value={displayProfile.neuroticism} />
            </div>

            <div className="p-4 border rounded-lg bg-muted/50">
              <h4 className="font-semibold mb-2">Summary</h4>
              <p className="text-sm text-muted-foreground">{displayProfile.summary}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function TraitBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-muted-foreground">{value}/100</span>
      </div>
      <Progress value={value} className="h-2" />
    </div>
  );
}

export default function PersonalitySection() {
  return (
    <AuthGate message="Please log in to generate and save your personality insights.">
      <PersonalityContent />
    </AuthGate>
  );
}
