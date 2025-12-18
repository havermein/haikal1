import { Link } from "wouter";
import { Layout } from "@/components/game/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { BookOpen, Briefcase, PlayCircle, Trophy, Zap, Lightbulb, Brain, Sparkles } from "lucide-react";
import { useScore } from "@/hooks/useScore";
import { cn } from "@/lib/utils";

export default function GameHub() {
  const { score } = useScore();

  const games = [
    {
      href: "/game/quiz",
      icon: BookOpen,
      title: "Kuis",
      description: "10 soal tentang hak pekerja dan persiapan karir.",
      count: "10 Soal",
      color: "from-blue-100 to-primary/20 dark:from-blue-900/30",
      textColor: "text-primary",
      completed: score.quizCompleted,
      score: score.quiz,
      bgGradient: "from-card via-card to-primary/5",
      hoverBorder: "hover:border-primary/50",
      shadowColor: "shadow-primary/30 hover:shadow-primary/50"
    },
    {
      href: "/game/simulation",
      icon: Briefcase,
      title: "Simulasi",
      description: "8 skenario nyata dari dunia kerja.",
      count: "8 Skenario",
      color: "from-green-100 to-success/20 dark:from-green-900/30",
      textColor: "text-success",
      completed: score.simulationCompleted,
      score: score.simulation,
      bgGradient: "from-card via-card to-success/5",
      hoverBorder: "hover:border-success/50",
      shadowColor: "shadow-success/30 hover:shadow-success/50"
    },
    {
      href: "/game/flashcard",
      icon: Lightbulb,
      title: "Flashcard",
      description: "Pelajari istilah & definisi penting.",
      count: "8 Kartu",
      color: "from-orange-100 to-primary/20 dark:from-orange-900/30",
      textColor: "text-primary",
      completed: false,
      score: null,
      bgGradient: "from-card via-card to-primary/5",
      hoverBorder: "hover:border-primary/50",
      shadowColor: "shadow-primary/30 hover:shadow-primary/50"
    },
    {
      href: "/game/truefalse",
      icon: Brain,
      title: "Benar/Salah",
      description: "Tantangan cepat tentang pernyataan.",
      count: "10 Soal",
      color: "from-cyan-100 to-success/20 dark:from-cyan-900/30",
      textColor: "text-success",
      completed: false,
      score: null,
      bgGradient: "from-card via-card to-success/5",
      hoverBorder: "hover:border-success/50",
      shadowColor: "shadow-success/30 hover:shadow-success/50"
    }
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-block">
            <div className="px-5 py-3 bg-gradient-to-r from-primary/20 to-success/20 border border-primary/30 rounded-full text-sm font-bold text-primary mb-4 hover:border-primary/60 transition-all">
              <Sparkles className="w-4 h-4 inline-block mr-2 animate-spin" style={{animationDuration: '3s'}} />
              4 Game Mode
            </div>
          </div>
          <h1 className="text-5xl lg:text-6xl font-heading font-bold bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
            Pilih Mode Permainan
          </h1>
          <p className="text-xl text-muted-foreground">
            Uji kemampuanmu dan raih skor tertinggi! 🎮
          </p>
        </div>

        {/* Game Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5">
          {games.map((game) => {
            const Icon = game.icon;
            return (
              <Card 
                key={game.href}
                className={`group transition-all duration-300 ${game.hoverBorder} hover:shadow-2xl hover:-translate-y-3 overflow-hidden border-2 border-muted/50 bg-gradient-to-br ${game.bgGradient} cursor-pointer`}
              >
                <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
                   <Icon className="w-32 h-32" />
                </div>
                
                <CardHeader className="relative pb-3">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${game.color} flex items-center justify-center ${game.textColor} shadow-lg group-hover:scale-125 group-hover:rotate-12 transition-all`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    {game.completed && (
                      <div className={`flex items-center gap-1.5 bg-success/30 text-success px-3 py-1.5 rounded-full text-xs font-bold shadow-lg animate-bounce`}>
                        <Trophy className="w-3.5 h-3.5" /> Selesai
                      </div>
                    )}
                  </div>
                  <CardTitle className="text-2xl group-hover:text-primary transition-colors">{game.title}</CardTitle>
                  <CardDescription className="text-xs mt-2 leading-relaxed group-hover:text-foreground/60 transition-colors">
                    {game.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4 pt-2">
                  <div className="p-3 bg-muted/60 rounded-xl group-hover:bg-muted/80 transition-colors">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-muted-foreground font-semibold">{game.count}</span>
                      <Zap className={`w-4 h-4 ${game.textColor}`} />
                    </div>
                    {game.completed && game.score !== null && (
                      <div className="flex items-center justify-between pt-2 border-t border-border/50">
                        <span className="text-xs text-muted-foreground">Skor:</span>
                        <span className={`font-bold text-lg ${game.textColor}`}>{game.score}/100</span>
                      </div>
                    )}
                  </div>
                  
                  <Link 
                    href={game.href} 
                    className={cn(
                      buttonVariants({ variant: "default" }), 
                      `w-full h-12 text-base font-semibold transition-all group/btn ${game.shadowColor}`,
                      game.completed ? `${game.textColor}` : "",
                      game.href.includes("simulation") ? "bg-success hover:bg-success/90 text-white" : "",
                      game.href.includes("truefalse") ? "bg-success hover:bg-success/90 text-white" : ""
                    )}
                  >
                    <PlayCircle className="mr-2 w-5 h-5 group-hover/btn:scale-125 group-hover/btn:rotate-12 transition-all" />
                    {game.completed ? "Main Lagi" : "Mulai"}
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Stats Section */}
        {(score.quizCompleted || score.simulationCompleted) && (
          <Card className="border-2 border-primary/30 bg-gradient-to-r from-primary/10 via-success/5 to-primary/10 hover:border-primary/60 transition-all shadow-lg group">
            <CardContent className="pt-8 pb-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div className="group/stat hover:scale-110 transition-transform cursor-pointer">
                  <p className="text-4xl font-black text-foreground group-hover/stat:text-primary transition-colors">{score.total}</p>
                  <p className="text-xs text-muted-foreground mt-2 font-semibold">Total Poin</p>
                </div>
                <div className="group/stat hover:scale-110 transition-transform cursor-pointer">
                  <p className="text-4xl font-black bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
                    {(score.quizCompleted ? 1 : 0) + (score.simulationCompleted ? 1 : 0)}/4
                  </p>
                  <p className="text-xs text-muted-foreground mt-2 font-semibold">Mode Selesai</p>
                </div>
                <div className="group/stat hover:scale-110 transition-transform cursor-pointer">
                  <p className="text-4xl font-black text-success">{Math.round((score.total / 200) * 100)}%</p>
                  <p className="text-xs text-muted-foreground mt-2 font-semibold">Rata-rata</p>
                </div>
                <div className="group/stat hover:scale-110 transition-transform cursor-pointer">
                  <p className="text-4xl font-black text-primary">4</p>
                  <p className="text-xs text-muted-foreground mt-2 font-semibold">Total Game</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}
