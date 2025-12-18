import { Link } from "wouter";
import { Layout } from "@/components/game/Layout";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useScore } from "@/hooks/useScore";
import { usePlayerName } from "@/hooks/usePlayerName";
import { Trophy, RefreshCw, Home, Sparkles, BookOpen, Briefcase, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function Result() {
  const { score, resetScore } = useScore();
  const { name } = usePlayerName();
  const [grade, setGrade] = useState<{ label: string, color: string, message: string, icon: any }>({ 
    label: "-", 
    color: "text-muted", 
    message: "...",
    icon: Trophy
  });

  useEffect(() => {
    const percentage = Math.round((score.total / 200) * 100);
    
    if (percentage >= 90) {
      setGrade({ 
        label: "A+", 
        color: "text-success", 
        message: "Luar Biasa! Kamu Sangat Siap Kerja! 🎉",
        icon: Sparkles
      });
    } else if (percentage >= 80) {
      setGrade({ 
        label: "A", 
        color: "text-primary", 
        message: "Hebat! Pemahamanmu Sangat Baik. 🌟",
        icon: Sparkles
      });
    } else if (percentage >= 70) {
      setGrade({ 
        label: "B", 
        color: "text-blue-400", 
        message: "Bagus! Tingkatkan Sedikit Lagi. 💪",
        icon: Zap
      });
    } else if (percentage >= 50) {
      setGrade({ 
        label: "C", 
        color: "text-yellow-500", 
        message: "Cukup Baik, Tapi Perlu Belajar Lagi. 📚",
        icon: BookOpen
      });
    } else {
      setGrade({ 
        label: "D", 
        color: "text-destructive", 
        message: "Jangan Menyerah! Coba Pelajari Materi Lagi. 💪",
        icon: Zap
      });
    }
  }, [score]);

  const handleReset = () => {
    if (confirm("Apakah kamu yakin ingin mengulang dari awal? Semua skor akan dihapus.")) {
      resetScore();
      window.location.href = "/game";
    }
  };

  const percentage = Math.round((score.total / 200) * 100);
  const GradeIcon = grade.icon;

  return (
    <Layout>
      <div className="max-w-3xl mx-auto py-8 space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
        {/* Welcome Section */}
        <div className="text-center space-y-2">
          <p className="text-muted-foreground">Hai, <span className="font-semibold text-foreground">{name}</span>! Berikut hasil evaluasimu:</p>
        </div>

        {/* Main Result Card */}
        <Card className="border-0 shadow-2xl bg-gradient-to-br from-card via-card to-primary/5 overflow-hidden">
          <div className="h-1.5 bg-gradient-to-r from-primary via-success to-primary animate-pulse"></div>
          
          <CardContent className="pt-12 pb-12 px-6 flex flex-col items-center text-center space-y-10">
            
            {/* Grade Circle with Animation */}
            <div className="relative">
              <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-primary/40 to-success/40 rounded-full animate-pulse"></div>
              <div className={`relative w-48 h-48 rounded-full border-8 border-muted/30 flex items-center justify-center bg-gradient-to-br from-background to-primary/5 shadow-2xl`}>
                <div className="space-y-2">
                  <div className="flex justify-center">
                    <div className={`${grade.color} animate-bounce`}>
                      <GradeIcon className="w-16 h-16" strokeWidth={1.5} />
                    </div>
                  </div>
                  <span className={`text-7xl font-black block ${grade.color}`}>{grade.label}</span>
                  <span className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Grade</span>
                </div>
              </div>
            </div>

            {/* Score Badge */}
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-6 py-3">
              <Trophy className="w-5 h-5 text-primary" />
              <span className="font-bold text-lg text-foreground">Skor: <span className="text-primary">{score.total} / 200</span></span>
              <span className="text-sm text-primary font-semibold">({percentage}%)</span>
            </div>

            {/* Message */}
            <div className="space-y-3 max-w-lg">
              <h2 className={`text-3xl font-heading font-bold ${grade.color}`}>
                {grade.message}
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Terus asah kemampuanmu dan tingkatkan kepercayaan diri saat melamar kerja. Kamu pasti bisa! 🚀
              </p>
            </div>

            {/* Breakdown Grid */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-border/50">
              <div className="group bg-gradient-to-br from-primary/10 to-primary/5 hover:from-primary/20 hover:to-primary/10 p-6 rounded-2xl border border-primary/20 transition-all duration-300 hover:shadow-lg">
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 bg-primary/20 rounded-lg text-primary">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground">Kuis Ketenagakerjaan</p>
                    {score.quizCompleted && (
                      <p className="text-xs text-muted-foreground/60 mt-1">5 bonus poin untuk pengetahuan</p>
                    )}
                  </div>
                </div>
                <div className="mt-4">
                  {score.quizCompleted ? (
                    <div className="text-center">
                      <p className="text-3xl font-bold text-foreground">{score.quiz}</p>
                      <p className="text-xs text-muted-foreground mt-1">dari 100 poin</p>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground text-center py-4">Belum dimainkan</p>
                  )}
                </div>
              </div>

              <div className="group bg-gradient-to-br from-success/10 to-success/5 hover:from-success/20 hover:to-success/10 p-6 rounded-2xl border border-success/20 transition-all duration-300 hover:shadow-lg">
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 bg-success/20 rounded-lg text-success">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground">Simulasi Dunia Kerja</p>
                    {score.simulationCompleted && (
                      <p className="text-xs text-muted-foreground/60 mt-1">Keputusan yang tepat</p>
                    )}
                  </div>
                </div>
                <div className="mt-4">
                  {score.simulationCompleted ? (
                    <div className="text-center">
                      <p className="text-3xl font-bold text-foreground">{score.simulation}</p>
                      <p className="text-xs text-muted-foreground mt-1">dari 100 poin</p>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground text-center py-4">Belum dimainkan</p>
                  )}
                </div>
              </div>
            </div>

          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/home" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full h-12 group">
              <Home className="mr-2 w-4 h-4 group-hover:-translate-y-1 transition-transform" />
              Kembali ke Beranda
            </Button>
          </Link>
          <Button 
            onClick={handleReset} 
            size="lg" 
            className="w-full sm:w-auto h-12 shadow-lg shadow-primary/40 hover:shadow-primary/60 transition-all group"
          >
            <RefreshCw className="mr-2 w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
            Main Ulang
          </Button>
        </div>

        {/* Encouragement Quote */}
        <div className="mt-8 p-6 bg-gradient-to-r from-primary/5 to-success/5 border border-primary/20 rounded-2xl text-center">
          <p className="text-sm italic text-muted-foreground">
            "Setiap langkah kecil membawamu lebih dekat ke kesuksesan. Tetap semangat dan terus belajar! 💖"
          </p>
        </div>
      </div>
    </Layout>
  );
}
