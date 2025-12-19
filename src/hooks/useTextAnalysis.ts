import { useState, useCallback } from 'react';
import { AnalysisResult, AnalysisHistory } from '@/types/analysis';
import { toast } from '@/hooks/use-toast';

// FastAPI backend URL - adjust if needed
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export function useTextAnalysis() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<AnalysisHistory[]>([]);

  const analyzeText = useCallback(async (text: string) => {
    if (!text.trim()) {
      toast({
        title: 'Empty text',
        description: 'Please enter some text to analyze.',
        variant: 'destructive',
      });
      return null;
    }

    setIsLoading(true);
    
    try {
      const response = await fetch(`${API_BASE_URL}/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ detail: 'Analysis failed' }));
        throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (!data.success || !data.analysis) {
        throw new Error(data.error || 'Invalid response from analysis');
      }

      const analysisResult: AnalysisResult = data.analysis;
      setResult(analysisResult);

      // Add to history
      const historyItem: AnalysisHistory = {
        id: crypto.randomUUID(),
        text,
        result: analysisResult,
        timestamp: new Date(),
      };
      setHistory(prev => [historyItem, ...prev].slice(0, 10)); // Keep last 10

      toast({
        title: 'Analysis complete',
        description: `Detected ${analysisResult.emotion.primary} emotion with ${Math.round(analysisResult.emotion.confidence * 100)}% confidence`,
      });

      return analysisResult;
    } catch (error) {
      console.error('Analysis error:', error);
      
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      toast({
        title: 'Analysis failed',
        description: errorMessage,
        variant: 'destructive',
      });
      
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearResult = useCallback(() => {
    setResult(null);
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  return {
    analyzeText,
    isLoading,
    result,
    history,
    clearResult,
    clearHistory,
  };
}
