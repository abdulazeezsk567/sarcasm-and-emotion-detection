import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Brain, Loader2, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TextInputProps {
  onAnalyze: (text: string) => Promise<unknown>;
  isLoading: boolean;
}

const SAMPLE_TEXTS = [
  "Oh great, another Monday morning. Just what I needed to make my week complete!",
  "I'm so happy! Just got promoted at work and celebrating with my family!",
  "This is absolutely terrifying. I can't believe what's happening in the world.",
  "Whatever, I don't really care about it anyway.",
  "Wow! I never expected this surprise party! You guys are amazing!",
  "I can't believe they did this to me. I'm furious right now.",
];

export function TextInput({ onAnalyze, isLoading }: TextInputProps) {
  const [text, setText] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      await onAnalyze(text);
    }
  };

  const handleSampleClick = (sampleText: string) => {
    setText(sampleText);
  };

  return (
    <div className="glass-card p-6 space-y-4 animate-fade-in">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-primary/10">
          <Brain className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Text Analysis</h2>
          <p className="text-sm text-muted-foreground">Enter text to detect sarcasm and emotions</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Textarea
          placeholder="Enter your text here... Try something like: 'Oh great, another Monday morning!'"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="min-h-[120px] bg-secondary/50 border-border/50 focus:border-primary/50 resize-none text-foreground placeholder:text-muted-foreground"
          disabled={isLoading}
        />

        <div className="flex flex-wrap gap-2">
          <span className="text-xs text-muted-foreground">Try samples:</span>
          {SAMPLE_TEXTS.slice(0, 3).map((sample, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleSampleClick(sample)}
              className={cn(
                "text-xs px-2 py-1 rounded-md transition-colors",
                "bg-secondary/50 hover:bg-secondary text-muted-foreground hover:text-foreground"
              )}
            >
              {sample.slice(0, 30)}...
            </button>
          ))}
        </div>

        <Button
          type="submit"
          variant="glow"
          size="lg"
          className="w-full"
          disabled={isLoading || !text.trim()}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Analyze Text
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
