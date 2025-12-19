import { AnalysisDetails as AnalysisDetailsType } from '@/types/analysis';
import { Activity, Tag, Gauge } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AnalysisDetailsProps {
  details: AnalysisDetailsType;
}

export function AnalysisDetails({ details }: AnalysisDetailsProps) {
  // Convert sentiment score from -1 to 1 to 0 to 100
  const sentimentPercent = Math.round((details.sentiment_score + 1) * 50);
  
  const getSentimentLabel = (score: number) => {
    if (score > 0.3) return 'Positive';
    if (score < -0.3) return 'Negative';
    return 'Neutral';
  };

  const getSentimentColor = (score: number) => {
    if (score > 0.3) return 'hsl(var(--primary))';
    if (score < -0.3) return 'hsl(var(--destructive))';
    return 'hsl(var(--muted-foreground))';
  };

  const getIntensityColor = (intensity: string) => {
    switch (intensity) {
      case 'high': return 'text-destructive';
      case 'medium': return 'text-emotion-joy';
      case 'low': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="glass-card p-6 animate-slide-in-right" style={{ animationDelay: '0.4s' }}>
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-primary/10">
          <Activity className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Analysis Details</h3>
          <p className="text-sm text-muted-foreground">Sentiment and key insights</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Sentiment Score */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Sentiment Score</span>
            <span 
              className="text-sm font-medium"
              style={{ color: getSentimentColor(details.sentiment_score) }}
            >
              {getSentimentLabel(details.sentiment_score)}
            </span>
          </div>
          <div className="relative h-3 bg-secondary rounded-full overflow-hidden">
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-r from-destructive via-muted-foreground to-primary opacity-30" />
            {/* Indicator */}
            <div
              className="absolute top-0 w-3 h-3 rounded-full bg-foreground border-2 border-background shadow-lg transition-all duration-1000"
              style={{ 
                left: `calc(${sentimentPercent}% - 6px)`,
              }}
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Negative</span>
            <span>Neutral</span>
            <span>Positive</span>
          </div>
        </div>

        {/* Intensity */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
          <div className="flex items-center gap-2">
            <Gauge className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Emotional Intensity</span>
          </div>
          <span className={cn(
            "text-sm font-medium capitalize",
            getIntensityColor(details.intensity)
          )}>
            {details.intensity}
          </span>
        </div>

        {/* Key Phrases */}
        {details.key_phrases && details.key_phrases.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground flex items-center gap-2">
              <Tag className="w-4 h-4 text-muted-foreground" />
              Key Phrases
            </p>
            <div className="flex flex-wrap gap-2">
              {details.key_phrases.map((phrase, index) => (
                <span
                  key={index}
                  className="text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20"
                >
                  {phrase}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
