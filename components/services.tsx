const services = [
  {
    number: "01",
    title: "Marka Kimliği",
    description: "Logo, renk paleti ve tipografi ile markanızın DNA'sını oluşturuyoruz.",
  },
  {
    number: "02", 
    title: "Sosyal Medya",
    description: "Instagram ve diğer platformlarda etkileyici içerikler ve stratejik yönetim.",
  },
  {
    number: "03",
    title: "Web Tasarım",
    description: "Dönüşüm odaklı, mobil uyumlu ve hızlı web siteleri tasarlıyoruz.",
  },
  {
    number: "04",
    title: "Dijital Pazarlama",
    description: "Hedef kitlenize ulaşmanızı sağlayan stratejik dijital kampanyalar.",
  },
];

export function Services() {
  return (
    <section id="hizmetler" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-12 h-px bg-primary" />
            <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Hizmetler
            </span>
            <span className="w-12 h-px bg-primary" />
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight text-foreground text-balance">
            Neler Yapıyoruz<span className="text-primary">?</span>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-0 border border-border">
          {services.map((service, index) => (
            <div
              key={service.number}
              className={`group relative p-8 lg:p-12 transition-colors duration-300 hover:bg-secondary/50 ${
                index < 2 ? 'border-b border-border' : ''
              } ${index % 2 === 0 ? 'md:border-r border-border' : ''}`}
            >
              {/* Number */}
              <span className="text-6xl lg:text-7xl font-bold text-border group-hover:text-primary transition-colors duration-300">
                {service.number}
              </span>

              {/* Content */}
              <div className="mt-6 space-y-4">
                <h3 className="text-xl lg:text-2xl font-bold text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Hover Arrow */}
              <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                  <path d="M7 17L17 7M17 7H7M17 7V17"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
