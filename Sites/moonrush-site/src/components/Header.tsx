import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/90 backdrop-blur-md border-b border-[#2d2d3a]">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] flex items-center justify-center">
            <span className="text-xl">🌙</span>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
            Moonrush
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-[#e2e8f0] hover:text-[#8b5cf6] transition-colors">
            Início
          </Link>
          <Link href="/jogos" className="text-[#e2e8f0] hover:text-[#8b5cf6] transition-colors">
            Jogos
          </Link>
          <Link href="/sobre" className="text-[#e2e8f0] hover:text-[#8b5cf6] transition-colors">
            Sobre
          </Link>
          <Link href="/contato" className="text-[#e2e8f0] hover:text-[#8b5cf6] transition-colors">
            Contato
          </Link>
        </nav>

        <Link 
          href="/contato" 
          className="px-4 py-2 bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] rounded-lg text-white font-medium hover:opacity-90 transition-opacity"
        >
          Fale Conosco
        </Link>
      </div>
    </header>
  );
}