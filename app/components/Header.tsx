export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-accent font-bold text-xl">IG→WA</div>
        <nav className="hidden md:flex gap-6 text-sm text-muted">
          <a href="#como-funciona" className="hover:text-foreground">
            Como funciona
          </a>
          <a href="#recursos" className="hover:text-foreground">
            Recursos
          </a>
          <a href="#depoimentos" className="hover:text-foreground">
            Depoimentos
          </a>
        </nav>
      </div>
    </header>
  );
}
