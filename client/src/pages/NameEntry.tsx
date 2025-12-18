import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { usePlayerName } from "@/hooks/usePlayerName";
import { ArrowRight, User, Sparkles } from "lucide-react";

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
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/20 via-background to-success/20 flex flex-col items-center justify-center px-4 overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute top-10 left-10 w-48 h-48 bg-primary/15 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-56 h-56 bg-success/15 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="relative z-10 w-full max-w-md space-y-8 animate-in fade-in zoom-in duration-500">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="w-24 h-24 bg-gradient-to-br from-primary to-success text-white rounded-3xl flex items-center justify-center shadow-2xl shadow-primary/50 animate-bounce">
              <User className="w-12 h-12" />
            </div>
          </div>
          <h1 className="text-4xl font-heading font-bold bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
            Siapa Nama Kamu?
          </h1>
          <p className="text-muted-foreground text-lg">
            Perkenalkan dirimu sebelum memulai petualangan! 🎮
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-3">
            <label htmlFor="name" className="text-base font-bold text-foreground flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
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
              className="h-14 text-base px-5 rounded-2xl border-2 border-muted/50 focus:border-primary focus:shadow-lg focus:shadow-primary/20 transition-all placeholder:text-muted-foreground/50 font-medium"
              disabled={isLoading}
              autoFocus
              data-testid="input-player-name"
            />
          </div>

          {error && (
            <div className="p-4 bg-destructive/10 border-2 border-destructive/30 rounded-xl text-base text-destructive font-semibold animate-in fade-in shake">
              ⚠️ {error}
            </div>
          )}

          <Button
            type="submit"
            size="lg"
            className="w-full h-14 text-lg rounded-2xl shadow-xl shadow-primary/40 hover:shadow-primary/60 hover:-translate-y-2 transition-all font-bold bg-gradient-to-r from-primary to-primary/90 text-white group disabled:opacity-50"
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
                <span className="mr-2">🚀</span>
                Lanjutkan ke Game
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </Button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-muted-foreground/70 font-medium">
          Nama kamu akan disimpan untuk sesi ini ✨
        </p>
      </div>
    </div>
  );
}
