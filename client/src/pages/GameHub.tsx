import { Link } from "wouter";
import { Layout } from "@/components/game/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { BookOpen, Briefcase, PlayCircle, Trophy, Zap, Lightbulb, Brain } from "lucide-react";
import { useScore } from "@/hooks/useScore";
import { cn } from "@/lib/utils";

export default function GameHub() {
  const { score } = useScore();

  return (
    <Layout>
      <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Header */}
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-heading font-bold bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
            Pilih Mode Permainan
          </h1>
          <p className="text-lg text-muted-foreground">
            Uji kemampuanmu dan raih skor tertinggi! 🎮
          </p>
        </div>

        {/* Game Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Quiz Card */}
          <Card className="group hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 overflow-hidden border-2 border-muted/50 bg-gradient-to-br from-card via-card to-primary/5">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
               <BookOpen className="w-40 h-40 text-primary" />
            </div>
            
            <CardHeader className="relative">
              <div className="flex items-start justify-between mb-3">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-100 to-primary/20 dark:from-blue-900/30 dark:to-primary/30 flex items-center justify-center text-primary shadow-lg">
                  <BookOpen className="w-7 h-7" />
                </div>
                {score.quizCompleted && (
                  <div className="flex items-center gap-1.5 bg-success/20 text-success px-3 py-1 rounded-full text-xs font-bold">
                    <Trophy className="w-3.5 h-3.5" /> Selesai
                  </div>
                )}
              </div>
              <CardTitle className="text-2xl">Kuis</CardTitle>
              <CardDescription className="text-sm mt-2 leading-relaxed">
                10 soal tentang hak pekerja dan persiapan karir.
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground font-medium">10 Soal</span>
                    <Zap className="w-4 h-4 text-primary" />
                  </div>
                  {score.quizCompleted && (
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Skor:</span>
                      <span className="text-lg font-bold text-primary">{score.quiz}/100</span>
                    </div>
                  )}
                </div>
                
                <Link 
                  href="/game/quiz" 
                  className={cn(buttonVariants({ variant: "default" }), "w-full h-12 text-base font-semibold shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all group/btn")}
                >
                  <PlayCircle className="mr-2 w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                  Mulai
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Simulation Card */}
          <Card className="group hover:border-success/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 overflow-hidden border-2 border-muted/50 bg-gradient-to-br from-card via-card to-success/5">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
               <Briefcase className="w-40 h-40 text-success" />
            </div>
            
            <CardHeader className="relative">
              <div className="flex items-start justify-between mb-3">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-100 to-success/20 dark:from-green-900/30 dark:to-success/30 flex items-center justify-center text-success shadow-lg">
                  <Briefcase className="w-7 h-7" />
                </div>
                {score.simulationCompleted && (
                  <div className="flex items-center gap-1.5 bg-success/20 text-success px-3 py-1 rounded-full text-xs font-bold">
                    <Trophy className="w-3.5 h-3.5" /> Selesai
                  </div>
                )}
              </div>
              <CardTitle className="text-2xl">Simulasi</CardTitle>
              <CardDescription className="text-sm mt-2 leading-relaxed">
                8 skenario nyata dari dunia kerja.
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground font-medium">8 Skenario</span>
                    <Zap className="w-4 h-4 text-success" />
                  </div>
                  {score.simulationCompleted && (
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Skor:</span>
                      <span className="text-lg font-bold text-success">{score.simulation}/100</span>
                    </div>
                  )}
                </div>
                
                <Link 
                  href="/game/simulation"
                  className={cn(
                    buttonVariants({ variant: "default" }), 
                    "w-full h-12 text-base font-semibold transition-all shadow-lg shadow-success/30 hover:shadow-success/50 group/btn bg-success hover:bg-success/90 text-white"
                  )}
                >
                  <PlayCircle className="mr-2 w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                  Mulai
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Flashcard Card */}
          <Card className="group hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 overflow-hidden border-2 border-muted/50 bg-gradient-to-br from-card via-card to-primary/5">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
               <Lightbulb className="w-40 h-40 text-primary" />
            </div>
            
            <CardHeader className="relative">
              <div className="flex items-start justify-between mb-3">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-100 to-primary/20 dark:from-orange-900/30 dark:to-primary/30 flex items-center justify-center text-primary shadow-lg">
                  <Lightbulb className="w-7 h-7" />
                </div>
              </div>
              <CardTitle className="text-2xl">Flashcard</CardTitle>
              <CardDescription className="text-sm mt-2 leading-relaxed">
                Pelajari istilah & definisi penting.
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground font-medium">8 Kartu</span>
                    <Zap className="w-4 h-4 text-primary" />
                  </div>
                </div>
                
                <Link 
                  href="/game/flashcard" 
                  className={cn(buttonVariants({ variant: "default" }), "w-full h-12 text-base font-semibold shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all group/btn")}
                >
                  <PlayCircle className="mr-2 w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                  Belajar
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* True/False Card */}
          <Card className="group hover:border-success/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 overflow-hidden border-2 border-muted/50 bg-gradient-to-br from-card via-card to-success/5">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
               <Brain className="w-40 h-40 text-success" />
            </div>
            
            <CardHeader className="relative">
              <div className="flex items-start justify-between mb-3">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-100 to-success/20 dark:from-cyan-900/30 dark:to-success/30 flex items-center justify-center text-success shadow-lg">
                  <Brain className="w-7 h-7" />
                </div>
              </div>
              <CardTitle className="text-2xl">Benar/Salah</CardTitle>
              <CardDescription className="text-sm mt-2 leading-relaxed">
                Tantangan cepat tentang pernyataan.
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground font-medium">10 Soal</span>
                    <Zap className="w-4 h-4 text-success" />
                  </div>
                </div>
                
                <Link 
                  href="/game/truefalse"
                  className={cn(buttonVariants({ variant: "default" }), "w-full h-12 text-base font-semibold shadow-lg shadow-success/30 hover:shadow-success/50 transition-all bg-success hover:bg-success/90 text-white group/btn")}
                >
                  <PlayCircle className="mr-2 w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                  Mainkan
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Section */}
        {(score.quizCompleted || score.simulationCompleted) && (
          <Card className="border border-primary/20 bg-gradient-to-r from-primary/5 to-success/5">
            <CardContent className="pt-6">
              <div className="grid grid-cols-4 gap-4 text-center">
                <div>
                  <p className="text-3xl font-black text-foreground">{score.total}</p>
                  <p className="text-xs text-muted-foreground mt-1">Total Poin</p>
                </div>
                <div>
                  <p className="text-3xl font-black bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
                    {score.quizCompleted || score.simulationCompleted ? (score.quizCompleted && score.simulationCompleted ? 2 : 1) : 0}/4
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Mode Selesai</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-success">{Math.round((score.total / 200) * 100)}%</p>
                  <p className="text-xs text-muted-foreground mt-1">Rata-rata</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-primary">4</p>
                  <p className="text-xs text-muted-foreground mt-1">Total Game</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}
