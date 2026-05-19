"use client";

import Link from "next/link";
import { useState } from "react";

const INSTAGRAM_URL = "https://instagram.com/kutdesign"; // Instagram adresinizi buraya yazın

const sectors = [
  {
    id: "cafe",
    title: "Butik Cafe",
    number: "01",
    description: "Kafeninizi sıradanlıktan kurtarın. Menü tasarımı, sosyal medya yönetimi ve dijital varlık oluşturma ile müşterilerinizi etkileyin.",
    features: ["Menü Tasarımı", "Instagram Yönetimi", "Logo & Marka Kimliği", "QR Menü Sistemi"],
  },
  {
    id: "emlak",
    title: "Emlak",
    number: "02", 
    description: "Emlak portföyünüzü profesyonel bir şekilde sergileyın. Dijital kataloglar ve sosyal medya stratejileri ile potansiyel müşterilerinize ulaşın.",
    features: ["Portföy Tasarımı", "Dijital Katalog", "Sosyal Medya", "Kurumsal Kimlik"],
  },
  {
    id: "dis-klinigi",
    title: "Diş Kliniği",
    number: "03",
    description: "Kliniğinizin güvenilirliğini artırın. Profesyonel web tasarımı ve hasta odaklı dijital çözümlerle fark yaratın.",
    features: ["Web Sitesi", "Randevu Sistemi", "Hasta İletişimi", "Kurumsal Kimlik"],
  },
];

export function Sectors() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="sektorler" className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 lg:mb-24">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-12 h-px bg-primary" />
              <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Sektörler
              </span>
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold tracking-tight text-foreground text-balance">
              Sektörünü Seç,<br />
              <span className="text-primary">Dönüşümü Başlat</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md lg:text-right leading-relaxed">
            Her sektörün kendine özgü ihtiyaçları var. Biz de bu ihtiyaçlara özel çözümler sunuyoruz.
          </p>
        </div>

        {/* Sector Cards - Desktop */}
        <div className="hidden lg:grid grid-cols-3 gap-0 border border-border">
          {sectors.map((sector, index) => (
            <div
              key={sector.id}
              onMouseEnter={() => setActiveIndex(index)}
              className={`relative p-8 xl:p-12 transition-all duration-500 cursor-pointer group ${
                index !== 2 ? 'border-r border-border' : ''
              } ${activeIndex === index ? 'bg-card' : 'bg-transparent'}`}
            >
              {/* Number */}
              <span className={`text-7xl xl:text-8xl font-bold transition-colors duration-500 ${
                activeIndex === index ? 'text-primary' : 'text-border'
              }`}>
                {sector.number}
              </span>

              {/* Content */}
              <div className="mt-8 space-y-6">
                <h3 className="text-2xl xl:text-3xl font-bold text-foreground">
                  {sector.title}
                </h3>
                <p className={`text-muted-foreground leading-relaxed transition-all duration-500 ${
                  activeIndex === index ? 'opacity-100' : 'opacity-60'
                }`}>
                  {sector.description}
                </p>

                {/* Features */}
                <ul className={`space-y-3 transition-all duration-500 ${
                  activeIndex === index ? 'opacity-100' : 'opacity-0'
                }`}>
                  {sector.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-foreground">
                      <span className="w-1.5 h-1.5 bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 text-sm uppercase tracking-widest font-medium transition-all duration-500 ${
                    activeIndex === index ? 'text-primary translate-x-0 opacity-100' : 'text-muted-foreground -translate-x-4 opacity-0'
                  }`}
                >
                  Sipariş Al
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M17 7H7M17 7V17"/>
                  </svg>
                </Link>
              </div>

              {/* Active Indicator */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-primary transition-transform duration-500 origin-left ${
                activeIndex === index ? 'scale-x-100' : 'scale-x-0'
              }`} />
            </div>
          ))}
        </div>

        {/* Sector Cards - Mobile */}
        <div className="lg:hidden space-y-6">
          {sectors.map((sector) => (
            <div
              key={sector.id}
              className="border border-border p-6 space-y-6"
            >
              <div className="flex items-start justify-between">
                <span className="text-5xl font-bold text-primary">
                  {sector.number}
                </span>
                <h3 className="text-xl font-bold text-foreground text-right">
                  {sector.title}
                </h3>
              </div>
              
              <p className="text-muted-foreground leading-relaxed">
                {sector.description}
              </p>

              <ul className="grid grid-cols-2 gap-3">
                {sector.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="w-1.5 h-1.5 bg-primary flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm uppercase tracking-widest font-medium"
              >
                Sipariş Al
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7M17 7H7M17 7V17"/>
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
