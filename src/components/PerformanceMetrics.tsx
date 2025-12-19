import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { BarChart3, Target, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

// Simulated model performance metrics based on typical NLP benchmarks
const modelMetrics = {
  sarcasm: {
    accuracy: 0.87,
    precision: 0.85,
    recall: 0.89,
    f1Score: 0.87,
  },
  emotion: {
    accuracy: 0.82,
    precision: 0.80,
    recall: 0.83,
    f1Score: 0.81,
  },
};

export function PerformanceMetrics() {
  const [view, setView] = useState<'bar' | 'radar'>('bar');

  const barData = [
    { name: 'Accuracy', sarcasm: modelMetrics.sarcasm.accuracy * 100, emotion: modelMetrics.emotion.accuracy * 100 },
    { name: 'Precision', sarcasm: modelMetrics.sarcasm.precision * 100, emotion: modelMetrics.emotion.precision * 100 },
    { name: 'Recall', sarcasm: modelMetrics.sarcasm.recall * 100, emotion: modelMetrics.emotion.recall * 100 },
    { name: 'F1-Score', sarcasm: modelMetrics.sarcasm.f1Score * 100, emotion: modelMetrics.emotion.f1Score * 100 },
  ];

  const radarData = [
    { metric: 'Accuracy', sarcasm: modelMetrics.sarcasm.accuracy * 100, emotion: modelMetrics.emotion.accuracy * 100 },
    { metric: 'Precision', sarcasm: modelMetrics.sarcasm.precision * 100, emotion: modelMetrics.emotion.precision * 100 },
    { metric: 'Recall', sarcasm: modelMetrics.sarcasm.recall * 100, emotion: modelMetrics.emotion.recall * 100 },
    { metric: 'F1-Score', sarcasm: modelMetrics.sarcasm.f1Score * 100, emotion: modelMetrics.emotion.f1Score * 100 },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card px-3 py-2 text-sm">
          <p className="text-foreground font-medium mb-1">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {entry.value.toFixed(1)}%
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-accent/10">
            <Target className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Model Performance</h3>
            <p className="text-sm text-muted-foreground">AI model evaluation metrics</p>
          </div>
        </div>
        <div className="flex gap-1 p-1 bg-secondary/50 rounded-lg">
          <Button
            variant={view === 'bar' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setView('bar')}
            className="h-8 px-3"
          >
            <BarChart3 className="w-4 h-4" />
          </Button>
          <Button
            variant={view === 'radar' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setView('radar')}
            className="h-8 px-3"
          >
            <Target className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-6 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-accent" />
          <span className="text-sm text-muted-foreground">Sarcasm Detection</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary" />
          <span className="text-sm text-muted-foreground">Emotion Classification</span>
        </div>
      </div>

      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          {view === 'bar' ? (
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="name" 
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                axisLine={{ stroke: 'hsl(var(--border))' }}
              />
              <YAxis 
                domain={[0, 100]}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                axisLine={{ stroke: 'hsl(var(--border))' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="sarcasm" name="Sarcasm" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="emotion" name="Emotion" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          ) : (
            <RadarChart data={radarData}>
              <PolarGrid stroke="hsl(var(--border))" />
              <PolarAngleAxis 
                dataKey="metric" 
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
              />
              <PolarRadiusAxis 
                domain={[0, 100]} 
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
              />
              <Radar
                name="Sarcasm"
                dataKey="sarcasm"
                stroke="hsl(var(--accent))"
                fill="hsl(var(--accent))"
                fillOpacity={0.3}
              />
              <Radar
                name="Emotion"
                dataKey="emotion"
                stroke="hsl(var(--primary))"
                fill="hsl(var(--primary))"
                fillOpacity={0.3}
              />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Info note */}
      <div className="mt-4 flex items-start gap-2 p-3 rounded-lg bg-secondary/30">
        <Info className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
        <p className="text-xs text-muted-foreground">
          Performance metrics are based on AI model benchmarks. Real-world accuracy may vary based on text complexity and context.
        </p>
      </div>
    </div>
  );
}
