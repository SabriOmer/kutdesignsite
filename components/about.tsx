export function About() {
  return (
    <section id="hakkimizda" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left - Content */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <span className="w-12 h-px bg-primary" />
              <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Hakkımızda
              </span>
            </div>

            <h2 className="text-3xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight text-balance">
              Markanızı<br />
              <span className="text-primary">Bir Adım Öne</span><br />
              Taşıyoruz
            </h2>

            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                Kut Design olarak, sıradan tasarımların ötesine geçiyoruz. Her projede 
                müşterilerimizin hikayesini dinliyor, ihtiyaçlarını analiz ediyor ve 
                <span className="text-foreground font-medium"> sektöre özel çözümler</span> üretiyoruz.
              </p>
              <p>
                Butik Cafe, Emlak ve Diş Kliniği sektörlerinde edindiğimiz deneyimle, 
                işletmenizin dijital dünyada güçlü bir şekilde var olmasını sağlıyoruz. 
                Çünkü biz sadece tasarım yapmıyoruz, 
                <span className="text-foreground font-medium"> dijital devrimler başlatıyoruz</span>.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary" />
                  <span className="text-sm uppercase tracking-wider text-foreground font-medium">Özgün Tasarım</span>
                </div>
                <p className="text-sm text-muted-foreground">Şablonlar değil, size özel çözümler</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary" />
                  <span className="text-sm uppercase tracking-wider text-foreground font-medium">Hızlı Teslimat</span>
                </div>
                <p className="text-sm text-muted-foreground">24 saat içinde ilk taslaklarınız hazır</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary" />
                  <span className="text-sm uppercase tracking-wider text-foreground font-medium">Sektör Uzmanlığı</span>
                </div>
                <p className="text-sm text-muted-foreground">3 sektörde derinlemesine bilgi</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary" />
                  <span className="text-sm uppercase tracking-wider text-foreground font-medium">Tam Destek</span>
                </div>
                <p className="text-sm text-muted-foreground">Proje sonrası da yanınızdayız</p>
              </div>
            </div>
          </div>

          {/* Right - Visual Element */}
          <div className="relative">
            <div className="aspect-square relative">
              {/* Large K Letter */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[20rem] lg:text-[28rem] font-bold text-border/50 leading-none select-none">
                  K
                </span>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute top-1/4 left-1/4 w-24 h-24 border border-primary" />
              <div className="absolute bottom-1/4 right-1/4 w-16 h-16 bg-primary" />
              <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-foreground" />
              <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-foreground" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
