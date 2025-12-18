import { Link } from "wouter";
import { Layout } from "@/components/game/Layout";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useScore } from "@/hooks/useScore";
import { usePlayerName } from "@/hooks/usePlayerName";
import { Trophy, RefreshCw, Home, Sparkles, BookOpen, Briefcase, Zap, Award } from "lucide-react";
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
  const [animateGrade, setAnimateGrade] = useState(false);

  useEffect(() => {
    setAnimateGrade(true);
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
      <div className="max-w-4xl mx-auto py-8 space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
        {/* Welcome Section */}
        <div className="text-center space-y-3 animate-in fade-in slide-in-from-top-4 duration-500">
          <p className="text-lg text-muted-foreground">Hai, <span className="font-bold text-foreground bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">{name}</span>! 🎊</p>
          <p className="text-muted-foreground">Berikut adalah hasil evaluasi lengkap kamu:</p>
        </div>

        {/* Main Result Card */}
        <Card className="border-2 border-primary/20 shadow-2xl hover:shadow-3xl hover:-translate-y-1 transition-all duration-500 bg-gradient-to-br from-card via-card to-primary/5 overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-primary via-success to-primary animate-pulse"></div>
          
          <CardContent className="pt-14 pb-14 px-6 flex flex-col items-center text-center space-y-12">
            
            {/* Grade Circle with Enhanced Animation */}
            <div className={`relative transition-all duration-1000 ${animateGrade ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
              <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-primary/50 to-success/50 rounded-full animate-pulse"></div>
              <div className="absolute -inset-8 blur-2xl bg-gradient-to-r from-primary/20 to-success/20 rounded-full animate-pulse delay-500"></div>
              
              <div className={`relative w-56 h-56 rounded-full border-8 border-primary/40 flex items-center justify-center bg-gradient-to-br from-background to-primary/10 shadow-2xl hover:shadow-3xl transition-all hover:scale-110`}>
                <div className="space-y-3">
                  <div className="flex justify-center">
                    <div className={`${grade.color} animate-bounce hover:animate-spin transition-all`}>
                      <GradeIcon className="w-20 h-20" strokeWidth={1.5} />
                    </div>
                  </div>
                  <span className={`text-8xl font-black block ${grade.color} drop-shadow-lg`}>{grade.label}</span>
                  <span className="text-xs text-muted-foreground font-bold uppercase tracking-widest">GRADE</span>
                </div>
              </div>
            </div>

            {/* Score Badge */}
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-primary/20 to-success/20 border-2 border-primary/40 rounded-full px-8 py-4 shadow-lg hover:shadow-xl hover:scale-105 transition-all group cursor-pointer">
              <Trophy className="w-6 h-6 text-primary group-hover:rotate-12 transition-transform" />
              <span className="font-bold text-xl text-foreground">Skor: <span className="text-primary">{score.total} / 200</span></span>
              <span className="text-base text-success font-bold">({percentage}%)</span>
            </div>

            {/* Message */}
            <div className="space-y-4 max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              <h2 className={`text-4xl font-heading font-bold ${grade.color} drop-shadow-sm`}>
                {grade.message}
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed font-medium">
                Terus asah kemampuanmu dan tingkatkan kepercayaan diri saat melamar kerja. Kamu pasti bisa! 🚀
              </p>
            </div>

            {/* Progress Bar */}
            <div className="w-full max-w-md space-y-3">
              <div className="flex justify-between text-sm font-semibold">
                <span className="text-muted-foreground">Progress Overall</span>
                <span className="text-primary">{percentage}%</span>
              </div>
              <div className="h-4 bg-muted/50 rounded-full overflow-hidden border border-primary/20">
                <div 
                  className={`h-full bg-gradient-to-r from-primary to-success transition-all duration-1000 ease-out`}
                  style={{ width: `${animateGrade ? percentage : 0}%` }}
                />
              </div>
            </div>

            {/* Breakdown Grid */}
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5 pt-8 border-t-2 border-border/50">
              <div className="group bg-gradient-to-br from-primary/15 to-primary/5 hover:from-primary/30 hover:to-primary/15 p-7 rounded-2xl border-2 border-primary/30 transition-all duration-300 hover:shadow-xl hover:scale-105 cursor-pointer">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-gradient-to-br from-primary/40 to-primary/20 rounded-xl text-primary group-hover:scale-125 transition-transform">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <p className="text-base font-bold text-foreground">Kuis Ketenagakerjaan</p>
                    {score.quizCompleted && (
                      <p className="text-xs text-muted-foreground/70 mt-2">✨ Pengetahuan Menyeluruh</p>
                    )}
                  </div>
                </div>
                <div className="mt-5 pt-5 border-t border-primary/20">
                  {score.quizCompleted ? (
                    <div className="text-center space-y-1">
                      <p className="text-4xl font-black text-primary">{score.quiz}</p>
                      <p className="text-xs text-muted-foreground/80 font-semibold">dari 100 poin</p>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground/60 text-center py-3 font-medium">Belum dimainkan</p>
                  )}
                </div>
              </div>

              <div className="group bg-gradient-to-br from-success/15 to-success/5 hover:from-success/30 hover:to-success/15 p-7 rounded-2xl border-2 border-success/30 transition-all duration-300 hover:shadow-xl hover:scale-105 cursor-pointer">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-gradient-to-br from-success/40 to-success/20 rounded-xl text-success group-hover:scale-125 transition-transform">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <p className="text-base font-bold text-foreground">Simulasi Dunia Kerja</p>
                    {score.simulationCompleted && (
                      <p className="text-xs text-muted-foreground/70 mt-2">🎯 Keputusan Tepat</p>
                    )}
                  </div>
                </div>
                <div className="mt-5 pt-5 border-t border-success/20">
                  {score.simulationCompleted ? (
                    <div className="text-center space-y-1">
                      <p className="text-4xl font-black text-success">{score.simulation}</p>
                      <p className="text-xs text-muted-foreground/80 font-semibold">dari 100 poin</p>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground/60 text-center py-3 font-medium">Belum dimainkan</p>
                  )}
                </div>
              </div>
            </div>

            {/* Achievement Badge */}
            {percentage >= 80 && (
              <div className="flex items-center gap-3 p-5 bg-gradient-to-r from-success/20 to-primary/20 border-2 border-success/40 rounded-2xl w-full justify-center animate-in fade-in zoom-in duration-700 delay-500">
                <Award className="w-6 h-6 text-success animate-bounce" />
                <span className="font-bold text-foreground">🏆 Prestasi Luar Biasa!</span>
              </div>
            )}

          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
          <Link href="/home" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full h-14 text-base font-bold group hover:border-primary/60 transition-all hover:scale-105">
              <Home className="mr-2 w-5 h-5 group-hover:-translate-y-1 transition-transform" />
              Kembali ke Beranda
            </Button>
          </Link>
          <Button 
            onClick={handleReset} 
            size="lg" 
            className="w-full sm:w-auto h-14 text-base font-bold shadow-lg shadow-primary/40 hover:shadow-primary/60 transition-all group hover:scale-105 bg-gradient-to-r from-primary to-primary/90 text-white"
          >
            <RefreshCw className="mr-2 w-5 h-5 group-hover:rotate-180 transition-transform duration-700" />
            Main Ulang
          </Button>
        </div>

        {/* Encouragement Quote */}
        <div className="mt-8 p-8 bg-gradient-to-r from-primary/10 via-success/10 to-primary/10 border-2 border-primary/30 rounded-2xl text-center hover:border-primary/60 transition-all hover:shadow-lg group cursor-pointer">
          <div className="flex justify-center mb-3">
            <Sparkles className="w-6 h-6 text-primary group-hover:rotate-45 transition-transform" />
          </div>
          <p className="text-base italic text-foreground font-semibold leading-relaxed">
            "Setiap langkah kecil membawamu lebih dekat ke kesuksesan. Tetap semangat dan terus belajar! 💖"
          </p>
        </div>
      </div>
    </Layout>
  );
}
