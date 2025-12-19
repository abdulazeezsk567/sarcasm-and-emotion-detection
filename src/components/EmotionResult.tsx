import { EmotionResult as EmotionResultType, EMOTION_COLORS, EMOTION_LABELS, EmotionDistribution } from '@/types/analysis';
import { Heart, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EmotionResultProps {
  result: EmotionResultType;
}

export function EmotionResult({ result }: EmotionResultProps) {
  const confidencePercent = Math.round(result.confidence * 100);
  const primaryColor = EMOTION_COLORS[result.primary];
  const primaryLabel = EMOTION_LABELS[result.primary];

  // Sort emotions by distribution
  const sortedEmotions = Object.entries(result.distribution)
    .sort(([, a], [, b]) => b - a) as [keyof EmotionDistribution, number][];

  return (
    <div className="glass-card p-6 animate-slide-in-right" style={{ animationDelay: '0.2s' }}>
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg" style={{ backgroundColor: `${primaryColor}15` }}>
          <Heart className="w-5 h-5" style={{ color: primaryColor }} />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Emotion Classification</h3>
          <p className="text-sm text-muted-foreground">Detected emotional content</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Primary Emotion */}
        <div 
          className="p-4 rounded-lg border"
          style={{ 
            backgroundColor: `${primaryColor}08`,
            borderColor: `${primaryColor}30`
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span 
                className={cn("emotion-badge", `emotion-${result.primary}`)}
              >
                {primaryLabel}
              </span>
              <span className="text-sm text-muted-foreground">Primary Emotion</span>
            </div>
            <span 
              className="text-2xl font-bold"
              style={{ color: primaryColor }}
            >
              {confidencePercent}%
            </span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{ 
                width: `${confidencePercent}%`,
                backgroundColor: primaryColor
              }}
            />
          </div>
        </div>

        {/* Emotion Distribution */}
        <div className="space-y-3">
          <p className="text-sm font-medium text-foreground flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
            Emotion Distribution
          </p>
          <div className="space-y-2">
            {sortedEmotions.map(([emotion, value]) => {
              const percent = Math.round(value * 100);
              const color = EMOTION_COLORS[emotion];
              const label = EMOTION_LABELS[emotion];
              
              return (
                <div key={emotion} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">{label}</span>
                    <span className="text-foreground font-medium">{percent}%</span>
                  </div>
                  <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ 
                        width: `${percent}%`,
                        backgroundColor: color,
                        transitionDelay: `${sortedEmotions.indexOf([emotion, value] as [keyof EmotionDistribution, number]) * 100}ms`
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
