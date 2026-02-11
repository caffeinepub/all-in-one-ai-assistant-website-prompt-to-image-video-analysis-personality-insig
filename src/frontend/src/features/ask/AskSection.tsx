import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Info, Send, Loader2 } from 'lucide-react';
import { answerQuestion } from './localAnswerer';
import { useAskAssistant, useGetAssistantHistory } from '@/hooks/useQueries';
import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import AuthGate from '@/components/app/AuthGate';
import { toast } from 'sonner';

function AskContent() {
  const [question, setQuestion] = useState('');
  const [currentAnswer, setCurrentAnswer] = useState<ReturnType<typeof answerQuestion> | null>(null);
  const askAssistant = useAskAssistant();
  const { identity } = useInternetIdentity();
  const { data: history = [] } = useGetAssistantHistory(identity?.getPrincipal());

  const handleAsk = async () => {
    if (!question.trim()) {
      toast.error('Please enter a question');
      return;
    }

    const answer = await answerQuestion(question);
    setCurrentAnswer(answer);

    if (identity) {
      askAssistant.mutate({
        question,
        answer: answer.text,
      });
    }

    setQuestion('');
    toast.success('Answer generated!');
  };

  return (
    <div className="space-y-6">
      <Alert className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900">
        <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
        <AlertDescription className="text-sm text-blue-800 dark:text-blue-200">
          <strong>Local Knowledge Base:</strong> Answers are generated from built-in help content and your saved data.
          This assistant does not use external AI services.
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle>Ask a Question</CardTitle>
          <CardDescription>Get answers from the app's knowledge base and your saved items</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="e.g., How do I generate an image? What features are available?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
            />
            <Button onClick={handleAsk} disabled={!question.trim() || askAssistant.isPending} size="icon">
              {askAssistant.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </div>

          {currentAnswer && (
            <div className="p-4 border rounded-lg bg-muted/50 space-y-3">
              <p className="text-sm">{currentAnswer.text}</p>
              {currentAnswer.citations.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {currentAnswer.citations.map((citation, i) => (
                    <Badge key={i} variant="outline" className="text-xs">
                      {citation}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {history.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Conversation History</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px] pr-4">
              <div className="space-y-4">
                {history.map((entry, i) => (
                  <div key={i} className="space-y-2">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <p className="text-sm font-medium">Q: {entry.question}</p>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-lg">
                      <p className="text-sm text-muted-foreground">A: {entry.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default function AskSection() {
  return (
    <AuthGate message="Please log in to ask questions and save your conversation history.">
      <AskContent />
    </AuthGate>
  );
}
