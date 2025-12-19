import { AnalysisHistory as AnalysisHistoryType, EMOTION_LABELS } from '@/types/analysis';
import { Clock, Trash2, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

interface AnalysisHistoryProps {
  history: AnalysisHistoryType[];
  onClear: () => void;
}

export function AnalysisHistory({ history, onClear }: AnalysisHistoryProps) {
  if (history.length === 0) {
    return null;
  }

  return (
    <div className="glass-card p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-secondary">
            <Clock className="w-5 h-5 text-muted-foreground" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Recent Analyses</h3>
            <p className="text-sm text-muted-foreground">Your last {history.length} analysis results</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClear}
          className="text-muted-foreground hover:text-destructive"
        >
          <Trash2 className="w-4 h-4 mr-1" />
          Clear
        </Button>
      </div>

      <div className="space-y-3">
        {history.map((item) => (
          <div
            key={item.id}
            className="p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-start gap-3">
              <MessageSquare className="w-4 h-4 text-muted-foreground mt-1 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground truncate">
                  {item.text.slice(0, 60)}{item.text.length > 60 ? '...' : ''}
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <span className={cn("emotion-badge text-xs", `emotion-${item.result.emotion.primary}`)}>
                    {EMOTION_LABELS[item.result.emotion.primary]}
                  </span>
                  <span className={cn(
                    "text-xs px-2 py-0.5 rounded-full",
                    item.result.sarcasm.detected 
                      ? "bg-accent/15 text-accent"
                      : "bg-primary/15 text-primary"
                  )}>
                    {item.result.sarcasm.detected ? 'Sarcastic' : 'Sincere'}
                  </span>
                  <span className="text-xs text-muted-foreground ml-auto">
                    {formatDistanceToNow(item.timestamp, { addSuffix: true })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
