import { Link, useLocation } from "wouter";
import { Briefcase, GraduationCap, Home, Trophy, Sparkles } from "lucide-react";
import { usePlayerName } from "@/hooks/usePlayerName";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { name } = usePlayerName();

  const navItems = [
    { href: "/home", label: "Beranda", icon: Home },
    { href: "/game", label: "Mulai Main", icon: Briefcase },
    { href: "/result", label: "Progress", icon: Trophy },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-foreground">
      {/* Animated Background Gradient */}
      <div className="fixed inset-0 pointer-events-none opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-success/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b-2 border-primary/10 bg-background/90 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70 shadow-lg">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo & Brand */}
          <Link href="/home" className="flex items-center gap-3 font-heading font-bold text-lg hover:opacity-80 transition-all group">
            <div className="bg-gradient-to-br from-primary to-success text-white p-2 rounded-xl group-hover:scale-110 group-hover:shadow-lg transition-all shadow-md">
              <GraduationCap className="w-6 h-6" />
            </div>
            <span className="hidden sm:inline-block tracking-tight">
              {name ? (
                <div className="flex flex-col leading-tight">
                  <span className="text-xs text-muted-foreground font-normal uppercase tracking-widest">Halo,</span>
                  <span className="text-foreground font-bold">{name}</span>
                </div>
              ) : (
                <span className="text-foreground">Siap<span className="text-primary">Kerja</span></span>
              )}
            </span>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const isActive = location === item.href;
              const Icon = item.icon;
              return (
                <Link 
                  key={item.href} 
                  href={item.href}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 group ${
                    isActive 
                      ? "bg-gradient-to-r from-primary/20 to-success/20 text-primary border border-primary/40 shadow-md" 
                      : "text-muted-foreground hover:bg-primary/10 hover:text-foreground hover:scale-105"
                  }`}
                >
                  <Icon className={`w-5 h-5 transition-all ${isActive ? 'group-hover:scale-125' : ''}`} />
                  <span className="hidden sm:inline-block">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6 md:py-10 relative z-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-primary/10 bg-gradient-to-b from-background to-muted/20 py-8 md:py-10 backdrop-blur-sm relative z-10">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground space-y-2">
          <div className="flex justify-center mb-3">
            <Sparkles className="w-5 h-5 text-primary animate-spin" style={{animationDuration: '3s'}} />
          </div>
          <p className="font-bold text-foreground text-base">Game Edukasi Ketenagakerjaan</p>
          <p className="font-medium">© 2025 SiapKerja Project</p>
          <p className="text-xs">Dibuat dengan 💖 oleh <span className="font-bold text-foreground">Haikal Joanelman</span></p>
          <p className="text-xs">Untuk Pelajar Indonesia 🇮🇩</p>
        </div>
      </footer>
    </div>
  );
}
