import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { usePlayerName } from "@/hooks/usePlayerName";
import { ArrowRight, User, Sparkles, Zap } from "lucide-react";

export default function NameEntry() {
  const [, setLocation] = useLocation();
  const { saveName } = usePlayerName();
  const [inputName, setInputName] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedName = inputName.trim();

    if (!trimmedName) {
      setError("Masukkan nama kamu terlebih dahulu");
      return;
    }

    if (trimmedName.length < 2) {
      setError("Nama harus minimal 2 karakter");
      return;
    }

    if (trimmedName.length > 50) {
      setError("Nama terlalu panjang (maksimal 50 karakter)");
      return;
    }

    setIsLoading(true);
    saveName(trimmedName);

    setTimeout(() => {
      setLocation("/home");
    }, 600);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/20 via-background to-success/20 flex flex-col items-center justify-center px-4 overflow-hidden relative">
      {/* Animated Background Elements */}
      <div className="absolute top-10 left-10 w-48 h-48 bg-primary/15 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-56 h-56 bg-success/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse delay-700"></div>

      <div className="relative z-10 w-full max-w-md space-y-8 animate-in fade-in zoom-in duration-500">
        {/* Header */}
        <div className="text-center space-y-5">
          <div className="flex justify-center gap-3">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-success text-white rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/50 animate-bounce hover:scale-110 transition-transform">
              <User className="w-8 h-8" />
            </div>
            <div className="w-16 h-16 bg-gradient-to-br from-success to-primary text-white rounded-2xl flex items-center justify-center shadow-2xl shadow-success/50 animate-bounce delay-100 hover:scale-110 transition-transform">
              <Sparkles className="w-8 h-8" />
            </div>
          </div>
          <h1 className="text-5xl font-heading font-black bg-gradient-to-r from-primary to-success bg-clip-text text-transparent leading-tight">
            Siapa Nama Kamu?
          </h1>
          <p className="text-lg text-muted-foreground font-medium">
            Perkenalkan dirimu sebelum memulai petualangan! 🎮
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <label htmlFor="name" className="text-base font-bold text-foreground flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Nama Lengkap
            </label>
            <Input
              id="name"
              type="text"
              placeholder="Contoh: Budi Santoso"
              value={inputName}
              onChange={(e) => {
                setInputName(e.target.value);
                setError("");
              }}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleSubmit(e as any);
                }
              }}
              className="h-14 text-base px-6 rounded-2xl border-2 border-muted/50 focus:border-primary focus:shadow-lg focus:shadow-primary/30 transition-all placeholder:text-muted-foreground/50 font-semibold focus:scale-105 hover:border-primary/50"
              disabled={isLoading}
              autoFocus
              data-testid="input-player-name"
            />
          </div>

          {error && (
            <div className="p-4 bg-destructive/15 border-2 border-destructive/40 rounded-2xl text-base text-destructive font-bold animate-in fade-in shake flex items-center gap-3">
              <span className="text-2xl">⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <Button
            type="submit"
            size="lg"
            className="w-full h-14 text-lg rounded-2xl shadow-2xl shadow-primary/40 hover:shadow-primary/60 hover:-translate-y-2 transition-all font-bold bg-gradient-to-r from-primary to-primary/90 text-white group disabled:opacity-50 hover:scale-105"
            disabled={isLoading}
            data-testid="button-start-game"
          >
            {isLoading ? (
              <>
                <span className="inline-block animate-spin mr-2">⏳</span>
                Memproses...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 w-5 h-5 group-hover:rotate-45 transition-transform" />
                Lanjutkan ke Game
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-all" />
              </>
            )}
          </Button>
        </form>

        {/* Footer Note */}
        <p className="text-center text-sm text-muted-foreground/70 font-medium bg-gradient-to-r from-primary/5 to-success/5 p-4 rounded-xl border border-primary/20">
          ✨ Nama kamu akan disimpan untuk sesi ini dan ditampilkan di semua game!
        </p>
      </div>
    </div>
  );
}
