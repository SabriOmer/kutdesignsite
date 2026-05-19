import Link from "next/link";

const INSTAGRAM_URL = "https://instagram.com/kutdesignagency"; // Instagram adresinizi buraya yazın

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 lg:pt-0">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-32 w-96 h-96 border border-border/30 rounded-full" />
        <div className="absolute bottom-1/4 -left-48 w-[500px] h-[500px] border border-border/20 rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-8 lg:space-y-12">
            {/* Tagline */}
            <div className="flex items-center gap-3">
              <span className="w-12 h-px bg-primary" />
              <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Dijital Ajans
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.1] text-balance">
              <span className="text-foreground">Sıradan Çözümler</span>
              <br />
              <span className="text-foreground">Değil,</span>
              <br />
              <span className="text-primary">Dijital Devrimler</span>
            </h1>

            {/* Description */}
            <p className="text-lg lg:text-xl text-muted-foreground max-w-xl leading-relaxed">
              İşletmenizi sıradanlıktan kurtarıyoruz. Stratejik tasarım ve dijital 
              çözümlerle markanızı bir adım öne taşıyoruz.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground px-8 py-4 text-sm uppercase tracking-widest font-medium hover:bg-primary/90 transition-all duration-300"
              >
                Sipariş Al
                <svg 
                  width="16" 
                  height="16" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17"/>
                </svg>
              </Link>
              <Link
                href="#sektorler"
                className="inline-flex items-center justify-center gap-3 border border-border text-foreground px-8 py-4 text-sm uppercase tracking-widest font-medium hover:bg-foreground hover:text-background transition-all duration-300"
              >
                Sektörünü Keşfet
              </Link>
            </div>
          </div>

          {/* Right - Stats */}
          <div className="lg:col-span-5 mt-12 lg:mt-0">
            <div className="grid grid-cols-2 gap-6 lg:gap-8">
              <div className="space-y-2 p-6 border-l-2 border-primary">
                <span className="text-4xl lg:text-5xl font-bold text-foreground">50+</span>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">Tamamlanan Proje</p>
              </div>
              <div className="space-y-2 p-6 border-l-2 border-border">
                <span className="text-4xl lg:text-5xl font-bold text-foreground">%98</span>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">Müşteri Memnuniyeti</p>
              </div>
              <div className="space-y-2 p-6 border-l-2 border-border">
                <span className="text-4xl lg:text-5xl font-bold text-foreground">3</span>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">Uzman Sektör</p>
              </div>
              <div className="space-y-2 p-6 border-l-2 border-border">
                <span className="text-4xl lg:text-5xl font-bold text-foreground">24h</span>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">Hızlı Teslimat</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-3">
          <span className="text-xs uppercase tracking-widest text-muted-foreground">Keşfet</span>
          <div className="w-px h-16 bg-gradient-to-b from-primary to-transparent" />
        </div>
      </div>
    </section>
  );
}
