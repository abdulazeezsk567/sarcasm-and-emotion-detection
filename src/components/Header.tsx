import { Brain, Github, Sparkles } from 'lucide-react';

export function Header() {
  return (
    <header className="relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full blur-3xl" />
      
      <div className="relative container mx-auto px-4 py-12">
        <div className="flex flex-col items-center text-center space-y-4">
          {/* Logo */}
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse-glow" />
            <div className="relative p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20">
              <Brain className="w-12 h-12 text-primary" />
            </div>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              <span className="text-gradient">Sarcasm & Emotion</span>
              <br />
              <span className="text-foreground">Detection</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Advanced NLP-powered analysis to detect sarcasm and classify emotions in text using AI
            </p>
          </div>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/50">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">AI-Powered</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/50">
              <span className="text-sm text-muted-foreground">6 Emotion Classes</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/50">
              <span className="text-sm text-muted-foreground">Real-time Analysis</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
