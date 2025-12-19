import { SarcasmResult as SarcasmResultType } from '@/types/analysis';
import { AlertTriangle, CheckCircle, Quote } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SarcasmResultProps {
  result: SarcasmResultType;
}

export function SarcasmResult({ result }: SarcasmResultProps) {
  const confidencePercent = Math.round(result.confidence * 100);

  return (
    <div className="glass-card p-6 animate-slide-in-right" style={{ animationDelay: '0.1s' }}>
      <div className="flex items-center gap-3 mb-4">
        <div className={cn(
          "p-2 rounded-lg",
          result.detected ? "bg-accent/10" : "bg-primary/10"
        )}>
          {result.detected ? (
            <AlertTriangle className="w-5 h-5 text-accent" />
          ) : (
            <CheckCircle className="w-5 h-5 text-primary" />
          )}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Sarcasm Detection</h3>
          <p className="text-sm text-muted-foreground">Analysis of ironic or sarcastic tone</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Detection Result */}
        <div className={cn(
          "p-4 rounded-lg border",
          result.detected 
            ? "bg-accent/5 border-accent/20" 
            : "bg-primary/5 border-primary/20"
        )}>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">
              {result.detected ? 'Sarcasm Detected' : 'No Sarcasm Detected'}
            </span>
            <span className={cn(
              "text-2xl font-bold",
              result.detected ? "text-accent" : "text-primary"
            )}>
              {confidencePercent}%
            </span>
          </div>
          <div className="mt-2 h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-1000",
                result.detected ? "bg-accent" : "bg-primary"
              )}
              style={{ width: `${confidencePercent}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-1">Confidence Score</p>
        </div>

        {/* Indicators */}
        {result.indicators && result.indicators.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground flex items-center gap-2">
              <Quote className="w-4 h-4 text-muted-foreground" />
              Linguistic Indicators
            </p>
            <div className="flex flex-wrap gap-2">
              {result.indicators.map((indicator, index) => (
                <span
                  key={index}
                  className="text-xs px-3 py-1.5 rounded-full bg-secondary text-muted-foreground"
                >
                  {indicator}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
