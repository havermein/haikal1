import { useState } from "react";
import { useLocation } from "wouter";
import { Layout } from "@/components/game/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ProgressBar } from "@/components/game/ProgressBar";
import { usePlayerName } from "@/hooks/usePlayerName";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle, RotateCw } from "lucide-react";
import flashcardData from "@/data/flashcards.json";

export default function Flashcard() {
  const [, setLocation] = useLocation();
  const { name } = usePlayerName();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [completedCards, setCompletedCards] = useState<Set<number>>(new Set());
  const [isFinished, setIsFinished] = useState(false);

  const cards = flashcardData.cards;
  const currentCard = cards[currentIndex];
  const totalCards = cards.length;

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const markCompleted = () => {
    const newCompleted = new Set(completedCards);
    newCompleted.add(currentIndex);
    setCompletedCards(newCompleted);
  };

  const handleNext = () => {
    if (currentIndex < totalCards - 1) {
      setCurrentIndex(prev => prev + 1);
      setIsFlipped(false);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setIsFlipped(false);
    }
  };

  const handleFinish = () => {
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
            <h2 className="text-4xl font-heading font-bold">Selesai Belajar!</h2>
            <p className="text-lg text-muted-foreground">Kamu sudah mempelajari {totalCards} kartu, {name}! 🎉</p>
          </div>
        </div>
      </Layout>
    );
  }

  const progress = ((completedCards.size / totalCards) * 100);

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-heading font-bold bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
                {flashcardData.title}
              </h1>
              <p className="text-sm text-muted-foreground mt-1">Kartu {currentIndex + 1} dari {totalCards}</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-black text-primary">{completedCards.size}</div>
              <div className="text-xs text-muted-foreground">Dipelajari</div>
            </div>
          </div>
          <ProgressBar current={currentIndex + 1} total={totalCards} colorClass="bg-primary" />
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary to-success transition-all duration-500" 
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Flashcard */}
        <div className="flex justify-center">
          <button
            onClick={handleFlip}
            className="w-full max-w-lg perspective cursor-pointer"
          >
            <Card className={`border-2 border-primary/30 shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden h-96 flex items-center justify-center bg-gradient-to-br from-card via-card to-primary/5 hover:border-primary/60 ${isFlipped ? 'ring-2 ring-success/50' : ''}`}>
              <CardContent className="p-0 w-full h-full flex items-center justify-center">
                <div className="text-center space-y-4 px-8 animate-in fade-in">
                  {!isFlipped ? (
                    <div className="space-y-3">
                      <BookOpen className="w-12 h-12 text-primary mx-auto" />
                      <p className="text-sm text-muted-foreground font-medium">Pertanyaan:</p>
                      <p className="text-3xl font-bold text-foreground leading-snug">
                        {currentCard.front}
                      </p>
                      <p className="text-xs text-muted-foreground animate-pulse">Klik kartu untuk melihat jawaban →</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <RotateCw className="w-12 h-12 text-success mx-auto" />
                      <p className="text-sm text-muted-foreground font-medium">Jawaban:</p>
                      <p className="text-xl font-semibold text-foreground leading-relaxed">
                        {currentCard.back}
                      </p>
                      <p className="text-xs text-muted-foreground animate-pulse">Klik untuk melihat pertanyaan lagi ←</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </button>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
          <Button
            variant="outline"
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="px-6 group"
          >
            <ArrowLeft className="mr-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Sebelumnya
          </Button>

          <Button
            onClick={markCompleted}
            className={`px-6 ${completedCards.has(currentIndex) ? 'bg-success hover:bg-success/90' : 'bg-primary hover:bg-primary/90'}`}
          >
            {completedCards.has(currentIndex) ? (
              <>
                <CheckCircle className="mr-2 w-4 h-4" />
                Sudah Dipelajari
              </>
            ) : (
              <>
                <BookOpen className="mr-2 w-4 h-4" />
                Tandai Selesai
              </>
            )}
          </Button>

          {currentIndex === totalCards - 1 ? (
            <Button
              onClick={handleFinish}
              className="px-6 bg-success hover:bg-success/90 group"
            >
              Selesai
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              className="px-6 group"
            >
              Berikutnya
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          )}
        </div>
      </div>
    </Layout>
  );
}
