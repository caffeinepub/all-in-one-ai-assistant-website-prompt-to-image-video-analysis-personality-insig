import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import Header from '@/components/app/Header';
import HeroOverview from '@/components/app/HeroOverview';
import AppLayout from '@/components/app/AppLayout';
import GenerateImageSection from '@/features/generate-image/GenerateImageSection';
import GenerateVideoSection from '@/features/generate-video/GenerateVideoSection';
import AnalyzeSection from '@/features/analyze/AnalyzeSection';
import PersonalitySection from '@/features/personality/PersonalitySection';
import AskSection from '@/features/ask/AskSection';
import RecommendationsSection from '@/features/recommendations/RecommendationsSection';
import { Sparkles, Image, Video, ScanSearch, Brain, MessageSquare, Star } from 'lucide-react';

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <AppLayout>
        <Header />
        <HeroOverview />
        
        <main className="container mx-auto px-4 py-8 max-w-7xl">
          <Tabs defaultValue="generate-image" className="w-full">
            <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 gap-2 h-auto p-2 bg-muted/50">
              <TabsTrigger value="generate-image" className="flex items-center gap-2 data-[state=active]:bg-background">
                <Image className="h-4 w-4" />
                <span className="hidden sm:inline">Image</span>
              </TabsTrigger>
              <TabsTrigger value="generate-video" className="flex items-center gap-2 data-[state=active]:bg-background">
                <Video className="h-4 w-4" />
                <span className="hidden sm:inline">Video</span>
              </TabsTrigger>
              <TabsTrigger value="analyze" className="flex items-center gap-2 data-[state=active]:bg-background">
                <ScanSearch className="h-4 w-4" />
                <span className="hidden sm:inline">Analyze</span>
              </TabsTrigger>
              <TabsTrigger value="personality" className="flex items-center gap-2 data-[state=active]:bg-background">
                <Brain className="h-4 w-4" />
                <span className="hidden sm:inline">Personality</span>
              </TabsTrigger>
              <TabsTrigger value="ask" className="flex items-center gap-2 data-[state=active]:bg-background">
                <MessageSquare className="h-4 w-4" />
                <span className="hidden sm:inline">Ask</span>
              </TabsTrigger>
              <TabsTrigger value="recommendations" className="flex items-center gap-2 data-[state=active]:bg-background">
                <Star className="h-4 w-4" />
                <span className="hidden sm:inline">Discover</span>
              </TabsTrigger>
            </TabsList>

            <div className="mt-8">
              <TabsContent value="generate-image" className="mt-0">
                <GenerateImageSection />
              </TabsContent>

              <TabsContent value="generate-video" className="mt-0">
                <GenerateVideoSection />
              </TabsContent>

              <TabsContent value="analyze" className="mt-0">
                <AnalyzeSection />
              </TabsContent>

              <TabsContent value="personality" className="mt-0">
                <PersonalitySection />
              </TabsContent>

              <TabsContent value="ask" className="mt-0">
                <AskSection />
              </TabsContent>

              <TabsContent value="recommendations" className="mt-0">
                <RecommendationsSection />
              </TabsContent>
            </div>
          </Tabs>
        </main>

        <footer className="border-t mt-16 py-8 bg-muted/30">
          <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            <p>
              © {new Date().getFullYear()} · Built with{' '}
              <Sparkles className="inline h-3 w-3 text-amber-500" /> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== 'undefined' ? window.location.hostname : 'ai-studio'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium hover:text-foreground transition-colors underline decoration-dotted"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </footer>
      </AppLayout>
      <Toaster />
    </ThemeProvider>
  );
}
