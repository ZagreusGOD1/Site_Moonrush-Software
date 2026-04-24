import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0f] border-t border-[#2d2d3a] py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] flex items-center justify-center">
                <span className="text-xl">🌙</span>
              </div>
              <span className="text-xl font-bold text-white">Moonrush Software</span>
            </Link>
            <p className="text-[#64748b] max-w-md">
              Studio indie brasileiro criando experiências lúdicas que transportam 
              jogadores para novos mundos. Paixão, criatividade e inovação em cada jogo.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Navegação</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-[#64748b] hover:text-[#8b5cf6] transition-colors">Início</Link></li>
              <li><Link href="/jogos" className="text-[#64748b] hover:text-[#8b5cf6] transition-colors">Jogos</Link></li>
              <li><Link href="/sobre" className="text-[#64748b] hover:text-[#8b5cf6] transition-colors">Sobre Nós</Link></li>
              <li><Link href="/contato" className="text-[#64748b] hover:text-[#8b5cf6] transition-colors">Contato</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Conecte-se</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-[#64748b] hover:text-[#8b5cf6] transition-colors">Twitter/X</a></li>
              <li><a href="#" className="text-[#64748b] hover:text-[#8b5cf6] transition-colors">Discord</a></li>
              <li><a href="#" className="text-[#64748b] hover:text-[#8b5cf6] transition-colors">Itch.io</a></li>
              <li><a href="#" className="text-[#64748b] hover:text-[#8b5cf6] transition-colors">Steam</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#2d2d3a] mt-8 pt-8 text-center text-[#64748b]">
          <p>© 2026 Moonrush Software. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}