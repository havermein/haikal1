import { Link } from "wouter";
import { Layout } from "@/components/game/Layout";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, BookOpen, CheckCircle, Users, Zap, TrendingUp, Award } from "lucide-react";
import heroImage from "@assets/generated_images/modern_career_growth_illustration.png";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <Layout>
      <div className="space-y-16 py-8 lg:py-16">
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text Content */}
          <div className="flex-1 space-y-8 text-center lg:text-left animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="space-y-5">
              <div className="inline-block">
                <div className="px-4 py-2 bg-gradient-to-r from-primary/20 to-success/20 border border-primary/40 rounded-full text-sm font-semibold text-primary mb-4 w-fit mx-auto lg:mx-0">
                  🎯 Persiapan Karir Terbaik
                </div>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-heading font-black tracking-tight text-foreground leading-[1.2] space-y-3">
                <span className="block">Siap Hadapi</span>
                <span className="block bg-gradient-to-r from-primary via-success to-primary bg-clip-text text-transparent">Dunia Kerja?</span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Pelajari hak pekerja, tips interview, dan etika profesional melalui game interaktif yang seru. 🚀
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
              <Link href="/game" className={cn(buttonVariants({ size: "lg" }), "h-14 px-8 text-lg rounded-xl shadow-xl shadow-primary/40 hover:shadow-primary/60 hover:-translate-y-2 transition-all font-bold bg-gradient-to-r from-primary to-primary/90 text-white group")}>
                <a className="flex items-center">
                  <Zap className="mr-2 w-5 h-5 group-hover:scale-125 transition-transform" />
                  Mulai Bermain Sekarang
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Link>
              <Link href="/result" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-14 px-8 text-lg rounded-xl border-2 hover:bg-muted/50 font-semibold group")}>
                <a className="flex items-center">
                  <TrendingUp className="mr-2 w-5 h-5 group-hover:scale-125 transition-transform" />
                  Lihat Progress
                </a>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-10 border-t border-border/50">
              <FeatureItem icon={BookOpen} text="10 Soal Edukatif" />
              <FeatureItem icon={CheckCircle} text="8 Simulasi Nyata" />
              <FeatureItem icon={Users} text="Ramah Pemula" />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-6 bg-gradient-to-br from-primary/5 to-success/5 p-6 rounded-2xl border border-primary/10">
              <div>
                <div className="text-3xl font-black text-primary">18+</div>
                <p className="text-sm text-muted-foreground">Total Konten</p>
              </div>
              <div>
                <div className="text-3xl font-black text-success">100%</div>
                <p className="text-sm text-muted-foreground">Gratis</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1 w-full max-w-lg lg:max-w-xl animate-in fade-in zoom-in duration-1000 delay-300">
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-primary via-success to-primary rounded-3xl blur-2xl opacity-30 group-hover:opacity-60 transition-opacity duration-1000 animate-pulse"></div>
              <Card className="relative border-0 shadow-2xl overflow-hidden rounded-3xl bg-gradient-to-br from-card via-card to-primary/5 backdrop-blur-sm hover:shadow-3xl transition-all duration-500">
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
        <div className="space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-foreground">
              Apa yang Kamu Dapatkan?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Pengalaman belajar yang menyenangkan dan edukatif untuk masa depan karirmu
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            <FeatureCard 
              icon={<BookOpen className="w-8 h-8" />}
              title="Kuis Interaktif"
              description="10 soal menarik tentang hak pekerja, interview, dan etika kerja."
              color="from-primary"
            />
            <FeatureCard 
              icon={<Zap className="w-8 h-8" />}
              title="Simulasi Realistis"
              description="8 skenario nyata dari dunia kerja untuk melatih keputusan kamu."
              color="from-success"
            />
            <FeatureCard 
              icon={<Award className="w-8 h-8" />}
              title="Sertifikat Progress"
              description="Lihat perkembangan dan grade mu dengan sistem penilaian yang fair."
              color="from-primary"
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}

function FeatureItem({ icon: Icon, text }: { icon: any, text: string }) {
  return (
    <div className="flex items-center justify-center lg:justify-start gap-3 text-muted-foreground font-semibold group hover:text-foreground transition-colors">
      <div className="p-2 bg-gradient-to-br from-primary/20 to-success/20 rounded-full text-primary group-hover:scale-110 group-hover:shadow-lg transition-transform">
        <Icon className="w-5 h-5" />
      </div>
      <span>{text}</span>
    </div>
  );
}

function FeatureCard({ icon, title, description, color }: any) {
  return (
    <Card className={`group border-2 border-muted/50 hover:border-${color === 'from-primary' ? 'primary' : 'success'}/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 overflow-hidden bg-gradient-to-br from-card to-card/50`}>
      <CardContent className="p-6 space-y-4">
        <div className={`w-12 h-12 bg-gradient-to-br ${color} to-${color === 'from-primary' ? 'primary' : 'success'}/70 text-white rounded-xl flex items-center justify-center shadow-lg group-hover:scale-125 transition-transform`}>
          {icon}
        </div>
        <h3 className="text-xl font-bold text-foreground">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}
