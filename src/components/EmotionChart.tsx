import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { EmotionDistribution, EMOTION_COLORS, EMOTION_LABELS } from '@/types/analysis';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { PieChartIcon, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EmotionChartProps {
  distribution: EmotionDistribution;
}

export function EmotionChart({ distribution }: EmotionChartProps) {
  const [chartType, setChartType] = useState<'pie' | 'bar'>('pie');

  const data = Object.entries(distribution).map(([key, value]) => ({
    name: EMOTION_LABELS[key as keyof EmotionDistribution],
    value: Math.round(value * 100),
    color: EMOTION_COLORS[key as keyof EmotionDistribution],
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="glass-card px-3 py-2 text-sm">
          <p className="text-foreground font-medium">{data.name}</p>
          <p className="text-muted-foreground">{data.value}%</p>
        </div>
      );
    }
    return null;
  };

  const CustomLegend = ({ payload }: any) => (
    <div className="flex flex-wrap justify-center gap-3 mt-4">
      {payload?.map((entry: any, index: number) => (
        <div key={index} className="flex items-center gap-1.5">
          <div 
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-xs text-muted-foreground">{entry.value}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="glass-card p-6 animate-slide-in-right" style={{ animationDelay: '0.3s' }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Emotion Visualization</h3>
          <p className="text-sm text-muted-foreground">Interactive chart view</p>
        </div>
        <div className="flex gap-1 p-1 bg-secondary/50 rounded-lg">
          <Button
            variant={chartType === 'pie' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setChartType('pie')}
            className={cn("h-8 px-3")}
          >
            <PieChartIcon className="w-4 h-4" />
          </Button>
          <Button
            variant={chartType === 'bar' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setChartType('bar')}
            className={cn("h-8 px-3")}
          >
            <BarChart3 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'pie' ? (
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="45%"
                innerRadius={50}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
                stroke="transparent"
              >
                {data.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.color}
                    className="transition-all duration-300 hover:opacity-80"
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend content={<CustomLegend />} />
            </PieChart>
          ) : (
            <BarChart data={data} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
              <XAxis 
                type="number" 
                domain={[0, 100]}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                axisLine={{ stroke: 'hsl(var(--border))' }}
              />
              <YAxis 
                type="category" 
                dataKey="name" 
                width={70}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                axisLine={{ stroke: 'hsl(var(--border))' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="value" 
                radius={[0, 4, 4, 0]}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
