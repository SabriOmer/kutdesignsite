import Link from "next/link";

const INSTAGRAM_URL = "https://instagram.com/kutdesign"; // Instagram adresinizi buraya yazın

export function Footer() {
  return (
    <footer className="py-16 lg:py-24 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5 space-y-6">
            <Link href="/">
              <span className="text-2xl lg:text-3xl font-bold tracking-tight text-foreground">
                KUT<span className="text-primary">.</span>
              </span>
            </Link>
            <p className="text-muted-foreground leading-relaxed max-w-sm">
              Sıradan çözümler değil, dijital devrimler. Markanızı bir adım öne taşıyoruz.
            </p>
            <Link
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-foreground hover:text-primary transition-colors"
            >
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="currentColor"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              <span className="text-sm uppercase tracking-widest">@kutdesign</span>
            </Link>
          </div>

          {/* Links */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-sm uppercase tracking-widest text-muted-foreground">Navigasyon</h4>
            <nav className="flex flex-col gap-4">
              <Link href="#hizmetler" className="text-foreground hover:text-primary transition-colors">
                Hizmetler
              </Link>
              <Link href="#sektorler" className="text-foreground hover:text-primary transition-colors">
                Sektörler
              </Link>
              <Link href="#hakkimizda" className="text-foreground hover:text-primary transition-colors">
                Hakkımızda
              </Link>
            </nav>
          </div>

          {/* Sectors */}
          <div className="lg:col-span-4 space-y-6">
            <h4 className="text-sm uppercase tracking-widest text-muted-foreground">Sektörler</h4>
            <div className="flex flex-col gap-4">
              <span className="text-foreground">Butik Cafe</span>
              <span className="text-foreground">Emlak</span>
              <span className="text-foreground">Diş Kliniği</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col lg:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 Kut Design. Tüm hakları saklıdır.
          </p>
          <p className="text-sm text-muted-foreground">
            Dijital Devrimler Burada Başlar
          </p>
        </div>
      </div>
    </footer>
  );
}
