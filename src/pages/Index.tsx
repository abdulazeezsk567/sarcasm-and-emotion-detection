import { Header } from '@/components/Header';
import { TextInput } from '@/components/TextInput';
import { SarcasmResult } from '@/components/SarcasmResult';
import { EmotionResult } from '@/components/EmotionResult';
import { EmotionChart } from '@/components/EmotionChart';
import { AnalysisDetails } from '@/components/AnalysisDetails';
import { PerformanceMetrics } from '@/components/PerformanceMetrics';
import { AnalysisHistory } from '@/components/AnalysisHistory';
import { useTextAnalysis } from '@/hooks/useTextAnalysis';

const Index = () => {
  const { analyzeText, isLoading, result, history, clearHistory } = useTextAnalysis();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 pb-16">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Input Section */}
          <section className="max-w-2xl mx-auto">
            <TextInput onAnalyze={analyzeText} isLoading={isLoading} />
          </section>

          {/* Results Section */}
          {result && (
            <section className="grid gap-6 md:grid-cols-2">
              <SarcasmResult result={result.sarcasm} />
              <EmotionResult result={result.emotion} />
              <EmotionChart distribution={result.emotion.distribution} />
              <AnalysisDetails details={result.analysis} />
            </section>
          )}

          {/* Performance Metrics */}
          <section className="max-w-4xl mx-auto">
            <PerformanceMetrics />
          </section>

          {/* History Section */}
          <section className="max-w-4xl mx-auto">
            <AnalysisHistory history={history} onClear={clearHistory} />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Sarcasm and Emotion Detection Using NLP • Powered by AI
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
