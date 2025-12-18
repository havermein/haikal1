import { useState } from "react";
import { useLocation } from "wouter";
import { Layout } from "@/components/game/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ProgressBar } from "@/components/game/ProgressBar";
import { useScore } from "@/hooks/useScore";
import { usePlayerName } from "@/hooks/usePlayerName";
import { CheckCircle, XCircle, ArrowRight, Lightbulb } from "lucide-react";
import trueFalseData from "@/data/truefalse.json";

export default function TrueFalse() {
  const [, setLocation] = useLocation();
  const { name } = usePlayerName();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const questions = trueFalseData.questions;
  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const scorePerQuestion = 100 / totalQuestions;

  const handleAnswer = (answer: boolean) => {
    if (showFeedback) return;
    
    setSelectedAnswer(answer);
    setShowFeedback(true);

    if (answer === currentQuestion.answer) {
      setScore(prev => prev + scorePerQuestion);
    }
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      finishGame();
    }
  };

  const finishGame = () => {
    setIsFinished(true);
    setTimeout(() => {
      setLocation("/game");
    }, 1500);
  };

  if (isFinished) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 animate-in fade-in zoom-in">
          <div className="w-24 h-24 bg-gradient-to-br from-primary to-success rounded-full flex items-center justify-center text-white animate-bounce shadow-lg shadow-primary/40">
            <CheckCircle className="w-12 h-12" />
          </div>
          <div className="space-y-2">
            <h2 className="text-4xl font-heading font-bold">Tantangan Selesai!</h2>
            <p className="text-lg text-muted-foreground">Skor akhir: <span className="font-bold text-primary">{Math.round(score)}</span> / 100</p>
          </div>
        </div>
      </Layout>
    );
  }

  const isCorrect = selectedAnswer === currentQuestion.answer;

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-heading font-bold bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
                {trueFalseData.title}
              </h1>
              <p className="text-sm text-muted-foreground mt-1">Soal {currentIndex + 1} dari {totalQuestions}</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-black text-primary">{Math.round(score)}</div>
              <div className="text-xs text-muted-foreground">Poin</div>
            </div>
          </div>
          <ProgressBar current={currentIndex + 1} total={totalQuestions} colorClass="bg-primary" />
        </div>

        {/* Statement Card */}
        <Card className="border-2 border-primary/20 shadow-lg bg-gradient-to-br from-card via-card to-primary/5 overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-primary to-success"></div>
          
          <CardContent className="pt-8 pb-6 space-y-6">
            <div className="flex gap-3 items-start">
              <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center text-primary shrink-0">
                <span className="font-bold">{currentIndex + 1}</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground mb-2">Pernyataan:</p>
                <p className="text-2xl font-bold text-foreground leading-relaxed">
                  {currentQuestion.statement}
                </p>
              </div>
            </div>

            {/* Answer Buttons */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <button
                onClick={() => handleAnswer(true)}
                disabled={showFeedback}
                className={`p-6 rounded-2xl font-bold text-lg transition-all duration-300 border-2 ${
                  selectedAnswer === true
                    ? isCorrect
                      ? "border-success/50 bg-success/20 text-foreground shadow-lg"
                      : "border-destructive/50 bg-destructive/20 text-foreground shadow-lg"
                    : "border-muted/30 hover:border-primary/50 hover:bg-primary/10 text-foreground"
                } disabled:cursor-not-allowed`}
              >
                <div className="flex items-center justify-center gap-2">
                  {selectedAnswer === true && showFeedback && (
                    isCorrect ? (
                      <CheckCircle className="w-6 h-6 text-success" />
                    ) : (
                      <XCircle className="w-6 h-6 text-destructive" />
                    )
                  )}
                  BENAR
                </div>
              </button>

              <button
                onClick={() => handleAnswer(false)}
                disabled={showFeedback}
                className={`p-6 rounded-2xl font-bold text-lg transition-all duration-300 border-2 ${
                  selectedAnswer === false
                    ? isCorrect
                      ? "border-success/50 bg-success/20 text-foreground shadow-lg"
                      : "border-destructive/50 bg-destructive/20 text-foreground shadow-lg"
                    : "border-muted/30 hover:border-primary/50 hover:bg-primary/10 text-foreground"
                } disabled:cursor-not-allowed`}
              >
                <div className="flex items-center justify-center gap-2">
                  {selectedAnswer === false && showFeedback && (
                    isCorrect ? (
                      <CheckCircle className="w-6 h-6 text-success" />
                    ) : (
                      <XCircle className="w-6 h-6 text-destructive" />
                    )
                  )}
                  SALAH
                </div>
              </button>
            </div>

            {/* Feedback */}
            {showFeedback && (
              <div className={`p-5 rounded-xl border-2 animate-in fade-in slide-in-from-top-4 ${
                isCorrect 
                  ? "bg-success/10 border-success/30" 
                  : "bg-primary/10 border-primary/30"
              }`}>
                <div className="flex gap-3">
                  <div className={`${isCorrect ? 'text-success' : 'text-primary'} shrink-0 mt-0.5`}>
                    {isCorrect ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <Lightbulb className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <p className={`font-bold mb-1 ${isCorrect ? 'text-success' : 'text-primary'}`}>
                      {isCorrect ? "✨ Benar!" : "💡 Penjelasan:"}
                    </p>
                    <p className="text-sm leading-relaxed text-foreground">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>

          <CardFooter className="justify-between border-t border-border/50 pt-4">
            <div className="text-xs text-muted-foreground">
              {currentIndex + 1} dari {totalQuestions}
            </div>
            <Button 
              onClick={handleNext} 
              disabled={!showFeedback}
              className="transition-all"
            >
              {currentIndex === totalQuestions - 1 ? "Lihat Hasil" : "Berikutnya"} 
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    </Layout>
  );
}
