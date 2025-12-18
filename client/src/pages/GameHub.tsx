import { Link } from "wouter";
import { Layout } from "@/components/game/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { BookOpen, Briefcase, PlayCircle, Trophy, Zap } from "lucide-react";
import { useScore } from "@/hooks/useScore";
import { cn } from "@/lib/utils";

export default function GameHub() {
  const { score } = useScore();

  return (
    <Layout>
      <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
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
        <div className="grid md:grid-cols-2 gap-6">
          {/* Quiz Card */}
          <Card className="group hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 overflow-hidden border-2 border-muted/50 bg-gradient-to-br from-card via-card to-primary/5">
            {/* Background decoration */}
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
              <CardTitle className="text-2xl">Kuis Ketenagakerjaan</CardTitle>
              <CardDescription className="text-sm mt-2 leading-relaxed">
                Uji pengetahuanmu tentang hak pekerja, aturan melamar kerja, dan persiapan karir profesional.
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground font-medium">10 Soal Menarik</span>
                    <Zap className="w-4 h-4 text-primary" />
                  </div>
                  {score.quizCompleted && (
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Skor Kamu:</span>
                      <span className="text-lg font-bold text-primary">{score.quiz} / 100</span>
                    </div>
                  )}
                </div>
                
                <Link 
                  href="/game/quiz" 
                  className={cn(buttonVariants({ variant: "default" }), "w-full h-12 text-base font-semibold shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all group/btn")}
                >
                  <PlayCircle className="mr-2 w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                  {score.quizCompleted ? "Main Lagi" : "Mulai Kuis"}
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Simulation Card */}
          <Card className="group hover:border-success/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 overflow-hidden border-2 border-muted/50 bg-gradient-to-br from-card via-card to-success/5">
            {/* Background decoration */}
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
              <CardTitle className="text-2xl">Simulasi Dunia Kerja</CardTitle>
              <CardDescription className="text-sm mt-2 leading-relaxed">
                Hadapi 8 skenario nyata dalam melamar kerja dan kehidupan kantor. Buat keputusan yang tepat!
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground font-medium">8 Skenario Realistis</span>
                    <Zap className="w-4 h-4 text-success" />
                  </div>
                  {score.simulationCompleted && (
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Skor Kamu:</span>
                      <span className="text-lg font-bold text-success">{score.simulation} / 100</span>
                    </div>
                  )}
                </div>
                
                <Link 
                  href="/game/simulation"
                  className={cn(
                    buttonVariants({ variant: score.simulationCompleted ? "outline" : "default" }), 
                    "w-full h-12 text-base font-semibold transition-all shadow-lg shadow-success/30 hover:shadow-success/50 group/btn",
                    !score.simulationCompleted && 'bg-success hover:bg-success/90 text-white border-success'
                  )}
                >
                  <PlayCircle className="mr-2 w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                  {score.simulationCompleted ? "Main Lagi" : "Mulai Simulasi"}
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Section */}
        {(score.quizCompleted || score.simulationCompleted) && (
          <Card className="border border-primary/20 bg-gradient-to-r from-primary/5 to-success/5">
            <CardContent className="pt-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-3xl font-black text-foreground">{score.total}</p>
                  <p className="text-xs text-muted-foreground mt-1">Total Poin</p>
                </div>
                <div>
                  <p className="text-3xl font-black bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
                    {score.quizCompleted || score.simulationCompleted ? (score.quizCompleted && score.simulationCompleted ? 2 : 1) : 0}/2
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Mode Selesai</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-success">{Math.round((score.total / 200) * 100)}%</p>
                  <p className="text-xs text-muted-foreground mt-1">Rata-rata</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}
