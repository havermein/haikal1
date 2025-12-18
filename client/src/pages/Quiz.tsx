import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Layout } from "@/components/game/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressBar } from "@/components/game/ProgressBar";
import { useScore } from "@/hooks/useScore";
import { usePlayerName } from "@/hooks/usePlayerName";
import { CheckCircle, XCircle, ArrowRight, AlertCircle, Lightbulb, Shuffle } from "lucide-react";
import { shuffleArray } from "@/lib/shuffle";
import quizData from "@/data/quiz.json";

export default function Quiz() {
  const [, setLocation] = useLocation();
  const { updateQuizScore } = useScore();
  const { name } = usePlayerName();
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const [questions] = useState(() => shuffleArray(quizData.questions));
  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;
  const scorePerQuestion = 100 / totalQuestions;

  const handleOptionSelect = (index: number) => {
    if (showFeedback) return;
    setSelectedOption(index);
    setShowFeedback(true);

    if (index === currentQuestion.answer) {
      setScore(prev => prev + scorePerQuestion);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowFeedback(false);
    } else {
      finishGame();
    }
  };

  const finishGame = () => {
    setIsFinished(true);
    updateQuizScore(Math.round(score));
    setTimeout(() => {
      setLocation("/result");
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
            <h2 className="text-4xl font-heading font-bold">Kuis Selesai!</h2>
            <p className="text-lg text-muted-foreground">Terima kasih {name}, data kamu sedang disimpan...</p>
          </div>
        </div>
      </Layout>
    );
  }

  const isAnswerCorrect = selectedOption === currentQuestion.answer;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Header Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-heading font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                {quizData.title}
              </h1>
              <p className="text-sm text-muted-foreground mt-1">Soal {currentQuestionIndex + 1} dari {totalQuestions}</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-black text-primary">{Math.round(score)}</div>
              <div className="text-xs text-muted-foreground">Poin</div>
            </div>
          </div>
          <ProgressBar current={currentQuestionIndex + 1} total={totalQuestions} colorClass="bg-primary" />
        </div>

        {/* Question Card */}
        <Card className="border-2 border-primary/20 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 bg-gradient-to-br from-card via-card to-primary/5 overflow-hidden">
          {/* Decorative top bar with animation */}
          <div className="h-1.5 bg-gradient-to-r from-primary via-success to-primary animate-pulse"></div>
          
          <CardHeader className="pb-4 bg-gradient-to-r from-primary/5 to-transparent">
            <div className="flex gap-3 items-start">
              <div className="w-12 h-12 bg-gradient-to-br from-primary/30 to-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0 font-bold text-lg shadow-md group-hover:scale-110 transition-transform">
                {currentQuestionIndex + 1}
              </div>
              <CardTitle className="text-2xl leading-relaxed text-foreground font-bold">
                {currentQuestion.question}
              </CardTitle>
            </div>
          </CardHeader>

          <CardContent className="space-y-4 pt-6">
            <div className="grid gap-3.5">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedOption === index;
                const isCorrectAnswer = index === currentQuestion.answer;
                const isWrongSelected = isSelected && !isCorrectAnswer;

                let containerClass = "rounded-xl transition-all duration-300 border-2 group cursor-pointer ";
                let textColor = "text-foreground";

                if (showFeedback) {
                  if (isCorrectAnswer) {
                    containerClass += "border-success/60 bg-success/15 shadow-lg hover:shadow-xl scale-100";
                    textColor = "text-foreground font-semibold";
                  } else if (isWrongSelected) {
                    containerClass += "border-destructive/60 bg-destructive/15 shadow-lg scale-95 opacity-80";
                    textColor = "text-foreground";
                  } else {
                    containerClass += "border-muted/30 opacity-30 bg-muted/10 scale-95";
                  }
                } else if (isSelected) {
                  containerClass += "border-primary/60 bg-primary/20 shadow-lg scale-100 -translate-y-1";
                  textColor = "text-foreground font-semibold";
                } else {
                  containerClass += "border-muted/40 hover:border-primary/60 hover:bg-primary/10 hover:shadow-md hover:scale-105 hover:-translate-y-1";
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleOptionSelect(index)}
                    disabled={showFeedback}
                    className={`${containerClass} p-4 text-left disabled:cursor-not-allowed`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="mt-1 text-lg font-bold opacity-70 group-hover:opacity-100 transition-opacity">{String.fromCharCode(65 + index)}.</div>
                      <div className="flex-1">
                        <p className={`${textColor} leading-relaxed transition-all`}>{option}</p>
                      </div>
                      {showFeedback && isCorrectAnswer && (
                        <CheckCircle className="w-6 h-6 text-success shrink-0 mt-1 animate-in zoom-in" />
                      )}
                      {showFeedback && isWrongSelected && (
                        <XCircle className="w-6 h-6 text-destructive shrink-0 mt-1 animate-in zoom-in" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {showFeedback && (
              <div className={`mt-6 p-5 rounded-xl border-2 animate-in fade-in slide-in-from-top-4 ${
                isAnswerCorrect 
                  ? "bg-success/10 border-success/30" 
                  : "bg-primary/10 border-primary/30"
              }`}>
                <div className="flex gap-3">
                  <div className={`${isAnswerCorrect ? 'text-success' : 'text-primary'} shrink-0 mt-0.5`}>
                    {isAnswerCorrect ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <Lightbulb className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <p className={`font-bold mb-1 ${isAnswerCorrect ? 'text-success' : 'text-primary'}`}>
                      {isAnswerCorrect ? "✨ Sempurna!" : "💡 Pelajaran:"}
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
              {currentQuestionIndex + 1} dari {totalQuestions}
            </div>
            <Button 
              onClick={handleNext} 
              disabled={!showFeedback}
              className={`transition-all ${showFeedback ? 'shadow-lg shadow-primary/40' : ''}`}
            >
              {currentQuestionIndex === totalQuestions - 1 ? "Lihat Hasil" : "Lanjut"} 
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    </Layout>
  );
}
