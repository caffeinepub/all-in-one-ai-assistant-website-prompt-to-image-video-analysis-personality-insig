import { Card, CardContent } from '@/components/ui/card';

export default function HeroOverview() {
  return (
    <section className="container mx-auto px-4 py-12 max-w-7xl">
      <Card className="overflow-hidden border-0 shadow-lg">
        <div className="relative h-64 md:h-80 overflow-hidden">
          <img
            src="/assets/generated/hero-studio.dim_1600x900.png"
            alt="AI Studio workspace"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">Your Creative AI Workspace</h2>
            <p className="text-muted-foreground max-w-2xl">
              Generate procedural images and videos, analyze text and photos, explore personality insights, ask
              questions, and discover personalized recommendations—all in one place.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}
