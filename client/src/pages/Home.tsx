import { Link } from "wouter";
import { Layout } from "@/components/game/Layout";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, BookOpen, CheckCircle, Users, Zap, TrendingUp, Award, Sparkles, Rocket } from "lucide-react";
import heroImage from "@assets/generated_images/modern_career_growth_illustration.png";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <Layout>
      <div className="space-y-20 py-8 lg:py-16">
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text Content */}
          <div className="flex-1 space-y-8 text-center lg:text-left animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="space-y-5">
              <div className="inline-block">
                <div className="px-5 py-3 bg-gradient-to-r from-primary/30 to-success/30 border-2 border-primary/40 rounded-full text-sm font-bold text-primary mb-6 w-fit mx-auto lg:mx-0 hover:shadow-lg hover:shadow-primary/30 transition-all cursor-pointer group">
                  <Rocket className="w-4 h-4 inline-block mr-2 group-hover:rotate-45 transition-transform" />
                  Persiapan Karir Terbaik
                </div>
              </div>
              
              <h1 className="text-6xl lg:text-8xl font-heading font-black tracking-tighter text-foreground leading-[1.1] space-y-3">
                <span className="block">Siap Hadapi</span>
                <span className="block bg-gradient-to-r from-primary via-primary to-success bg-clip-text text-transparent hover:from-primary/80 hover:to-success/80 transition-all">Dunia Kerja?</span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed font-semibold">
                Pelajari hak pekerja, tips interview, dan etika profesional melalui game interaktif yang seru. 🚀
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Link href="/game" className={cn(buttonVariants({ size: "lg" }), "h-14 px-8 text-lg rounded-2xl shadow-2xl shadow-primary/50 hover:shadow-primary/80 hover:-translate-y-2 transition-all font-bold bg-gradient-to-r from-primary to-primary/90 text-white group")}>
                <a className="flex items-center justify-center w-full">
                  <Zap className="mr-3 w-6 h-6 group-hover:scale-125 group-hover:rotate-12 transition-all" />
                  Mulai Bermain Sekarang
                  <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-2 transition-all" />
                </a>
              </Link>
              <Link href="/result" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-14 px-8 text-lg rounded-2xl border-2 hover:bg-muted/50 font-semibold group hover:border-primary/50 transition-all")}>
                <a className="flex items-center justify-center w-full">
                  <TrendingUp className="mr-2 w-6 h-6 group-hover:scale-125 transition-transform" />
                  Lihat Progress
                </a>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-10 border-t border-border/50">
              <FeatureItem icon={BookOpen} text="28+ Konten" />
              <FeatureItem icon={CheckCircle} text="4 Game Mode" />
              <FeatureItem icon={Users} text="100% Gratis" />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6 bg-gradient-to-br from-primary/10 to-success/10 p-6 rounded-2xl border border-primary/20 hover:border-primary/50 transition-all">
              <div className="group cursor-pointer">
                <div className="text-4xl font-black text-primary group-hover:scale-110 transition-transform">28+</div>
                <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">Total Konten</p>
              </div>
              <div className="group cursor-pointer">
                <div className="text-4xl font-black text-success group-hover:scale-110 transition-transform">4</div>
                <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">Game Mode</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1 w-full max-w-lg lg:max-w-xl animate-in fade-in zoom-in duration-1000 delay-300">
            <div className="relative group">
              <div className="absolute -inset-3 bg-gradient-to-r from-primary via-success to-primary rounded-3xl blur-2xl opacity-40 group-hover:opacity-70 transition-opacity duration-1000 animate-pulse"></div>
              <div className="absolute -inset-2 bg-gradient-to-r from-primary to-success rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
              <Card className="relative border-0 shadow-2xl overflow-hidden rounded-3xl bg-gradient-to-br from-card via-card to-primary/5 backdrop-blur-sm hover:shadow-3xl transition-all duration-500 group-hover:-translate-y-4 group-hover:scale-105">
                <CardContent className="p-0">
                  <img 
                    src={heroImage} 
                    alt="Ilustrasi Dunia Kerja" 
                    className="w-full h-auto object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="space-y-10">
          <div className="text-center space-y-4">
            <div className="inline-block">
              <Sparkles className="w-8 h-8 text-primary mx-auto mb-2 animate-spin" style={{animationDuration: '3s'}} />
            </div>
            <h2 className="text-5xl lg:text-6xl font-heading font-bold text-foreground">
              Apa yang Kamu Dapatkan?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Pengalaman belajar yang menyenangkan dan edukatif untuk masa depan karirmu
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            <FeatureCard 
              icon={<BookOpen className="w-8 h-8" />}
              title="Kuis Interaktif"
              description="10 soal menarik tentang hak pekerja, interview, dan etika kerja dengan penjelasan lengkap."
              color="from-primary"
            />
            <FeatureCard 
              icon={<Zap className="w-8 h-8" />}
              title="Simulasi Realistis"
              description="8 skenario nyata dari dunia kerja untuk melatih keputusan dan soft skill kamu."
              color="from-success"
            />
            <FeatureCard 
              icon={<Award className="w-8 h-8" />}
              title="Pembelajaran Mendalam"
              description="8 flashcard + 10 soal benar/salah untuk memperkuat pemahaman dan memori jangka panjang."
              color="from-primary"
            />
          </div>
        </div>

        {/* CTA Section */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 via-success/10 to-primary/20 border-2 border-primary/30 p-8 lg:p-12 hover:border-primary/60 transition-all group">
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-success/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          
          <div className="relative space-y-6 text-center max-w-2xl mx-auto">
            <h3 className="text-4xl font-heading font-bold text-foreground">
              Siap Memulai Petualangan?
            </h3>
            <p className="text-lg text-muted-foreground">
              Jangan tunggu lagi! Mulai belajar sekarang dan persiapkan dirimu untuk masa depan karir yang cemerlang. 💪
            </p>
            <Link href="/game" className={cn(buttonVariants({ size: "lg" }), "h-14 px-10 text-lg rounded-2xl shadow-2xl shadow-primary/50 hover:shadow-primary/80 hover:-translate-y-2 transition-all font-bold group inline-flex")}>
              <a className="flex items-center">
                <Rocket className="mr-2 w-6 h-6 group-hover:rotate-45 transition-transform" />
                Ayo Main Sekarang
                <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-2 transition-all" />
              </a>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}

function FeatureItem({ icon: Icon, text }: { icon: any, text: string }) {
  return (
    <div className="flex items-center justify-center lg:justify-start gap-3 text-muted-foreground font-semibold group hover:text-foreground transition-all">
      <div className="p-2.5 bg-gradient-to-br from-primary/30 to-success/30 rounded-full text-primary group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/30 transition-all">
        <Icon className="w-5 h-5" />
      </div>
      <span className="group-hover:translate-x-1 transition-transform">{text}</span>
    </div>
  );
}

function FeatureCard({ icon, title, description, color }: any) {
  return (
    <Card className={`group border-2 border-muted/50 hover:border-${color === 'from-primary' ? 'primary' : 'success'}/60 transition-all duration-300 hover:shadow-2xl hover:-translate-y-3 overflow-hidden bg-gradient-to-br from-card to-card/50 cursor-pointer`}>
      <CardContent className="p-7 space-y-4 h-full flex flex-col">
        <div className={`w-14 h-14 bg-gradient-to-br ${color} to-${color === 'from-primary' ? 'primary' : 'success'}/70 text-white rounded-xl flex items-center justify-center shadow-lg group-hover:scale-125 group-hover:rotate-6 transition-all`}>
          {icon}
        </div>
        <div className="space-y-2 flex-1">
          <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">{title}</h3>
          <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors">{description}</p>
        </div>
        <div className="pt-4 border-t border-border/50">
          <div className="flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
            Pelajari lebih lanjut
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
