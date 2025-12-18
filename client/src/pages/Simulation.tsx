import { useState } from "react";
import { useLocation } from "wouter";
import { Layout } from "@/components/game/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressBar } from "@/components/game/ProgressBar";
import { useScore } from "@/hooks/useScore";
import { usePlayerName } from "@/hooks/usePlayerName";
import { ArrowRight, MessageSquare, Briefcase, Lightbulb, CheckCircle, Shuffle } from "lucide-react";
import { shuffleArray } from "@/lib/shuffle";
import simulationData from "@/data/simulation.json";

export default function Simulation() {
  const [, setLocation] = useLocation();
  const { updateSimulationScore } = useScore();
  const { name } = usePlayerName();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoiceIndex, setSelectedChoiceIndex] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const [scenarios] = useState(() => shuffleArray(simulationData.scenarios));
  const currentScenario = scenarios[currentIndex];
  const totalScenarios = scenarios.length;

  const handleChoiceSelect = (index: number) => {
    if (showFeedback) return;
    
    setSelectedChoiceIndex(index);
    setShowFeedback(true);
    
    const choiceScore = currentScenario.choices[index].score;
    setScore(prev => prev + choiceScore);
  };

  const handleNext = () => {
    if (currentIndex < totalScenarios - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedChoiceIndex(null);
      setShowFeedback(false);
    } else {
      finishGame();
    }
  };

  const finishGame = () => {
    setIsFinished(true);
    const maxPossibleScore = totalScenarios * 100;
    const finalNormalizedScore = Math.round((score / maxPossibleScore) * 100);
    
    updateSimulationScore(finalNormalizedScore);
    setTimeout(() => {
      setLocation("/result");
    }, 1500);
  };

  if (isFinished) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 animate-in fade-in zoom-in">
          <div className="w-24 h-24 bg-gradient-to-br from-success to-primary rounded-full flex items-center justify-center text-white animate-bounce shadow-lg shadow-success/40">
            <CheckCircle className="w-12 h-12" />
          </div>
          <div className="space-y-2">
            <h2 className="text-4xl font-heading font-bold">Simulasi Selesai!</h2>
            <p className="text-lg text-muted-foreground">Analisis performa kerjamu sedang diproses, {name}...</p>
          </div>
        </div>
      </Layout>
    );
  }

  const isChoiceCorrect = selectedChoiceIndex !== null && currentScenario.choices[selectedChoiceIndex].score > 0;

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Header Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-heading font-bold bg-gradient-to-r from-success to-success/70 bg-clip-text text-transparent">
                {simulationData.title}
              </h1>
              <p className="text-sm text-muted-foreground mt-1">Skenario {currentIndex + 1} dari {totalScenarios}</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-black text-success">{Math.round((score / (currentIndex + 1)) * 100 || 0)}</div>
              <div className="text-xs text-muted-foreground">Rata-rata</div>
            </div>
          </div>
          <ProgressBar 
            current={currentIndex + 1} 
            total={totalScenarios} 
            colorClass="bg-success"
          />
        </div>

        {/* Scenario Card */}
        <Card className="border-2 border-success/20 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 bg-gradient-to-br from-card via-card to-success/5 overflow-hidden">
          {/* Decorative top bar with animation */}
          <div className="h-1.5 bg-gradient-to-r from-success via-primary to-success animate-pulse"></div>
          
          <CardHeader className="pb-3 bg-gradient-to-r from-success/10 to-transparent">
            <div className="flex items-start gap-4">
              <div className="p-3.5 bg-gradient-to-br from-success/30 to-success/10 rounded-xl text-success shrink-0 shadow-md group-hover:scale-110 transition-transform">
                <Briefcase className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-2xl text-foreground font-bold">{currentScenario.title}</CardTitle>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  {currentScenario.description}
                </p>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="pt-8 pb-6">
            <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-4">
              ❓ Apa yang akan kamu lakukan?
            </h3>
            
            <div className="grid gap-4 md:grid-cols-2">
              {currentScenario.choices.map((choice, index) => {
                const isSelected = selectedChoiceIndex === index;
                const isCorrect = choice.score > 0;

                let containerClass = "group rounded-xl transition-all duration-300 border-2 cursor-pointer p-5 ";
                let borderClass = "";

                if (showFeedback) {
                  if (isSelected) {
                    borderClass = isCorrect 
                      ? "border-success/60 bg-success/15 shadow-lg scale-100" 
                      : "border-destructive/60 bg-destructive/15 shadow-lg scale-95 opacity-80";
                  } else {
                    borderClass = "border-muted/30 opacity-30 bg-muted/10 scale-95";
                  }
                } else if (isSelected) {
                  borderClass = "border-success/60 bg-success/20 shadow-lg scale-100 -translate-y-1";
                } else {
                  borderClass = "border-muted/40 hover:border-success/60 hover:bg-success/10 hover:shadow-md hover:scale-105 hover:-translate-y-1";
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleChoiceSelect(index)}
                    disabled={showFeedback}
                    className={containerClass + borderClass}
                  >
                    <div className="flex items-start justify-between gap-3 h-full">
                      <p className={`font-medium text-left leading-snug text-foreground text-sm md:text-base ${showFeedback && isSelected ? 'font-semibold' : ''} transition-all`}>
                        {choice.text}
                      </p>
                      {showFeedback && isSelected && (
                        <div className="text-lg ml-auto shrink-0">
                          {isCorrect ? (
                            <span className="animate-in zoom-in text-2xl">✨</span>
                          ) : (
                            <span className="animate-in zoom-in text-2xl">⚠️</span>
                          )}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {showFeedback && selectedChoiceIndex !== null && (
              <div className={`mt-8 p-6 rounded-xl border-2 animate-in fade-in slide-in-from-bottom-4 ${
                isChoiceCorrect
                  ? "bg-success/10 border-success/30"
                  : "bg-primary/10 border-primary/30"
              }`}>
                <div className="flex gap-4">
                  <div className={`${isChoiceCorrect ? 'text-success' : 'text-primary'} shrink-0 mt-1`}>
                    {isChoiceCorrect ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <Lightbulb className="w-6 h-6" />
                    )}
                  </div>
                  <div>
                    <p className={`font-bold mb-2 ${isChoiceCorrect ? 'text-success' : 'text-primary'}`}>
                      {isChoiceCorrect ? "✅ Keputusan Tepat!" : "💡 Pelajaran Penting:"}
                    </p>
                    <p className="text-sm leading-relaxed text-foreground">
                      {currentScenario.choices[selectedChoiceIndex].feedback}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
          
          <CardFooter className="bg-muted/30 border-t border-border/50 justify-between pt-4">
            <div className="text-xs text-muted-foreground">
              {currentIndex + 1} dari {totalScenarios}
            </div>
            <Button 
              onClick={handleNext} 
              disabled={!showFeedback}
              className={`transition-all ${showFeedback ? 'shadow-lg shadow-success/40' : ''}`}
            >
              {currentIndex === totalScenarios - 1 ? "Lihat Hasil" : "Skenario Berikutnya"} 
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    </Layout>
  );
}
