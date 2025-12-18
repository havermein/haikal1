import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { GraduationCap, Briefcase, ArrowRight, Sparkles } from "lucide-react";

export default function Intro() {
  const [, setLocation] = useLocation();
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setShowContent(true);
  }, []);

  const handleStart = () => {
    setLocation("/name");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/20 via-background to-success/20 flex flex-col items-center justify-center px-4 overflow-hidden relative">
      {/* Animated Background Elements - Enhanced */}
      <div className="absolute top-10 left-10 w-48 h-48 bg-primary/15 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-56 h-56 bg-success/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse delay-500"></div>

      <div className={`text-center space-y-10 relative z-10 max-w-2xl transition-all duration-1000 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        {/* Logo & Title - Enhanced */}
        <div className="space-y-6 animate-in fade-in slide-in-from-top-8 duration-1000">
          <div className="flex justify-center gap-4">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/70 text-primary-foreground rounded-3xl flex items-center justify-center shadow-2xl shadow-primary/50 animate-bounce hover:scale-110 transition-transform">
              <GraduationCap className="w-10 h-10" />
            </div>
            <div className="w-20 h-20 bg-gradient-to-br from-success to-success/70 text-success-foreground rounded-3xl flex items-center justify-center shadow-2xl shadow-success/50 animate-bounce delay-100 hover:scale-110 transition-transform">
              <Briefcase className="w-10 h-10" />
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-heading font-black tracking-tight leading-tight">
            <span className="bg-gradient-to-r from-primary via-success to-primary bg-clip-text text-transparent animate-in fade-in slide-in-from-top-4">
              SiapKerja
            </span>
          </h1>
          
          <div className="space-y-2">
            <p className="text-2xl md:text-3xl bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent font-bold">
              Game Edukasi Ketenagakerjaan
            </p>
            <p className="text-base text-muted-foreground/90 pt-3 font-medium">
              Persiapkan Karirmu Sejak Sekarang 🚀
            </p>
            <p className="text-sm text-muted-foreground/70 pt-2">
              Dibuat oleh <span className="font-bold text-foreground bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">Haikal Joanelman</span>
            </p>
          </div>
        </div>

        {/* Description - Enhanced */}
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
          <div className="p-6 bg-gradient-to-br from-primary/10 to-success/10 rounded-2xl border border-primary/20 backdrop-blur-sm">
            <p className="text-lg text-foreground leading-relaxed font-medium">
              ✨ Pelajari cara melamar kerja, pahami hak & kewajiban pekerja, dan kuasai etika profesional melalui game interaktif yang menyenangkan.
            </p>
          </div>
        </div>

        {/* Features Preview - Enhanced */}
        <div className="grid grid-cols-3 gap-4 py-8 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-500">
          <div className="p-4 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl border border-primary/30 group hover:border-primary/60 hover:shadow-lg transition-all">
            <Sparkles className="w-6 h-6 text-primary mx-auto mb-2 group-hover:scale-125 transition-transform" />
            <div className="text-3xl font-black text-primary">10</div>
            <p className="text-xs text-muted-foreground font-semibold mt-1">Soal Kuis</p>
          </div>
          <div className="p-4 bg-gradient-to-br from-success/20 to-success/5 rounded-2xl border border-success/30 group hover:border-success/60 hover:shadow-lg transition-all">
            <Sparkles className="w-6 h-6 text-success mx-auto mb-2 group-hover:scale-125 transition-transform" />
            <div className="text-3xl font-black text-success">8</div>
            <p className="text-xs text-muted-foreground font-semibold mt-1">Skenario</p>
          </div>
          <div className="p-4 bg-gradient-to-br from-primary/20 to-success/20 rounded-2xl border border-primary/30 group hover:border-success/60 hover:shadow-lg transition-all">
            <Sparkles className="w-6 h-6 text-primary mx-auto mb-2 group-hover:scale-125 transition-transform" />
            <div className="text-3xl font-black text-foreground">100%</div>
            <p className="text-xs text-muted-foreground font-semibold mt-1">Gratis</p>
          </div>
        </div>

        {/* CTA Button - Enhanced */}
        <div className="pt-4 animate-in fade-in zoom-in duration-1000 delay-700 space-y-4">
          <Button 
            size="lg"
            onClick={handleStart}
            className="h-16 px-12 text-xl rounded-2xl shadow-2xl shadow-primary/50 hover:shadow-primary/70 hover:-translate-y-2 transition-all duration-300 group font-bold bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white"
          >
            <Sparkles className="mr-2 w-6 h-6 group-hover:rotate-12 transition-transform" />
            Mulai Petualangan Sekarang
            <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-2 transition-transform" />
          </Button>
          <p className="text-sm text-muted-foreground/80 font-medium animate-pulse">
            ✨ Klik untuk memulai perjalanan karirmu →
          </p>
        </div>
      </div>
    </div>
  );
}
