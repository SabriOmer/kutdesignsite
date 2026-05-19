"use client";

import Link from "next/link";

const INSTAGRAM_DM = "https://ig.me/m/kutdesignagency"; // Instagram DM linki

const sectors = ["Butik Cafe", "Emlakçı", "Diş Kliniği"];

const packages = [
  {
    name: "Giriş",
    subtitle: "Başlangıç",
    services: {
      cafe: ["Logo Tasarımı", "Kartvizit Tasarımı", "1 Afiş Tasarımı"],
      emlak: ["Logo Tasarımı", "Kartvizit Tasarımı", "1 Afiş Tasarımı"],
      dis: ["Logo Tasarımı", "Kartvizit Tasarımı", "1 Afiş Tasarımı"],
    },
  },
  {
    name: "Büyüme",
    subtitle: "Gelişmiş",
    services: {
      cafe: [,"Masa Rezervasyonu","Logo Tasarımı", "Kartvizit Tasarımı", "1 Afiş Tasarımı", "3 Post Dosyası", "2 Reels Dosyası", "Maps Düzenleme"],
      emlak: ["Logo Tasarımı", "Kartvizit Tasarımı", "1 Afiş Tasarımı", "3 Post Dosyası", "2 Reels Dosyası", "Maps Düzenleme","İlan Taslağı ve AI Prompt Seti"],
      dis: ["Logo Tasarımı", "Kartvizit Tasarımı", "1 Afiş Tasarımı", "3 Post Dosyası", "2 Reels Dosyası", "Maps Düzenleme"],
    },
  },
  {
    name: "Master",
    subtitle: "Kapsamlı",
    services: {
      cafe: ["Logo Tasarımı", "Kartvizit Tasarımı", "1 Afiş Tasarımı", "3 Post Dosyası", "2 Reels Dosyası", "Maps Düzenleme", "Profesyonel Web Sitesi", "IG DM Otomasyon", "Yorum Otomasyon"],
      emlak: ["Logo Tasarımı", "Kartvizit Tasarımı", "1 Afiş Tasarımı", "3 Post Dosyası", "2 Reels Dosyası", "Maps Düzenleme", "Profesyonel Web Sitesi", "IG DM Otomasyon", "Yorum Otomasyon"],
      dis: ["Logo Tasarımı", "Kartvizit Tasarımı", "1 Afiş Tasarımı", "3 Post Dosyası", "2 Reels Dosyası", "Maps Düzenleme", "Profesyonel Web Sitesi", "IG DM Otomasyon", "Yorum Otomasyon"],
    },
  },
];

const sectorKeys: Array<"cafe" | "emlak" | "dis"> = ["cafe", "emlak", "dis"];

export function PricingTable() {
  return (
    <section id="fiyatlandirma" className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="space-y-4 mb-16 lg:mb-24">
          <div className="flex items-center gap-3">
            <span className="w-12 h-px bg-primary" />
            <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Hizmet Paketleri
            </span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight text-foreground text-balance">
            Sektörün İhtiyaçlarına Uygun<br />
            <span className="text-primary">Hizmet Paketleri</span>
          </h2>
          <p className="text-muted-foreground max-w-lg leading-relaxed mt-4">
            Her sektör için özel olarak tasarlanmış paketler. Başlangıçtan uzmanlığa kadar yolculuğunuz.
          </p>
        </div>

        {/* Pricing Table */}
        <div className="overflow-x-auto">
          <div className="min-w-full border border-border">
            {/* Header - Sector Names */}
            <div className="grid grid-cols-4 border-b border-border bg-muted/30">
              <div className="p-6 lg:p-8 border-r border-border" />
              {sectors.map((sector) => (
                <div
                  key={sector}
                  className={`p-6 lg:p-8 ${
                    sector !== sectors[sectors.length - 1] ? "border-r border-border" : ""
                  }`}
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">
                    {sector}
                  </p>
                </div>
              ))}
            </div>

            {/* Package Rows */}
            {packages.map((pkg, index) => (
              <div key={pkg.name} className={`border-b border-border ${index % 2 === 1 ? "bg-card/50" : ""}`}>
                {/* Package Header Row */}
                <div className="grid grid-cols-4 border-b border-border">
                  <div className="p-6 lg:p-8 border-r border-border flex flex-col justify-center">
                    <h3 className="text-lg lg:text-xl font-bold text-foreground">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wide">
                      {pkg.subtitle}
                    </p>
                  </div>
                  {sectors.map((sector, sectorIndex) => (
                    <div
                      key={sector}
                      className={`p-6 lg:p-8 ${
                        sector !== sectors[sectors.length - 1] ? "border-r border-border" : ""
                      } flex flex-col gap-3`}
                    >
                      <ul className="space-y-2">
                        {pkg.services[sectorKeys[sectorIndex]].map((service) => (
                          <li
                            key={service}
                            className="text-sm text-foreground flex items-start gap-2"
                          >
                            <span className="w-1.5 h-1.5 bg-primary mt-1.5 flex-shrink-0" />
                            <span>{service}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 lg:mt-24 space-y-8">
          <div className="p-8 lg:p-12 bg-secondary/20 border border-border rounded-none">
            <h3 className="text-2xl font-bold text-foreground mb-4">Hizmet Felsefemiz</h3>
            <ul className="space-y-3 text-foreground">
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold mt-0.5">✓</span>
                <span>Sadece yüksek kaliteli tasarım dosyaları teslim ederiz</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold mt-0.5">✓</span>
                <span>Web sitesi ve otomasyon kurulumunu biz yapıyoruz</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold mt-0.5">✓</span>
                <span>Sosyal medya yönetimi veya aylık raporlama hizmeti bulunmamaktadır</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold mt-0.5">✓</span>
                <span>Tüm dosya ve sistemler size tamamen aittir</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={INSTAGRAM_DM}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-accent text-accent-foreground font-bold text-base hover:bg-accent/90 transition-colors text-center border border-accent"
            >
              Bilgi Al
            </Link>
            <Link
              href={INSTAGRAM_DM}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-secondary text-secondary-foreground font-bold text-base hover:bg-secondary/80 transition-colors text-center border border-border"
            >
              Bilgi Al
            </Link>
            <Link
              href={INSTAGRAM_DM}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-accent text-accent-foreground font-bold text-base hover:bg-accent/90 transition-colors text-center border border-accent"
            >
              Bilgi Al
            </Link>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-12 lg:mt-16 pt-12 border-t border-border text-center">
          <p className="text-muted-foreground text-sm leading-relaxed">
            Sorularınız mı var?{" "}
            <Link
              href={INSTAGRAM_DM}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent font-semibold hover:opacity-80 transition-opacity"
            >
              Instagram DM&apos;den bize ulaşın
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
