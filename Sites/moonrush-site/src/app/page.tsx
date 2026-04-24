import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0f]">
      <Header />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#8b5cf6]/20 via-[#0a0a0f] to-[#0a0a0f]"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#8b5cf6]/30 rounded-full blur-[128px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#06b6d4]/20 rounded-full blur-[128px]"></div>
          
          <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
            <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8b5cf6]/10 border border-[#8b5cf6]/30">
              <span className="w-2 h-2 rounded-full bg-[#8b5cf6] animate-pulse"></span>
              <span className="text-sm text-[#8b5cf6]">Studio Indie Brasileiro</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-[#8b5cf6] via-[#a855f7] to-[#06b6d4] bg-clip-text text-transparent">
                Criamos mundos
              </span>
              <br />
              <span className="text-white">que você explora</span>
            </h1>
            
            <p className="text-xl text-[#64748b] max-w-2xl mx-auto mb-10">
              Somos um studio indie brasileiro apaixonado por criar experiências 
              lúdicas únicas. Cada jogo é uma jornada para novos horizontes.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/jogos" 
                className="px-8 py-4 bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
              >
                Ver Nossos Jogos
              </Link>
              <Link 
                href="/sobre" 
                className="px-8 py-4 border border-[#2d2d3a] rounded-lg text-white font-semibold hover:border-[#8b5cf6] transition-colors"
              >
                Nossa História
              </Link>
            </div>
          </div>
          
          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <svg className="w-6 h-6 text-[#64748b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </section>

        {/* Games Preview Section */}
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">
                Nossos <span className="text-[#8b5cf6]">Jogos</span>
              </h2>
              <p className="text-[#64748b] max-w-xl mx-auto">
                Experiências únicas criadas com paixão e criatividade
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Stellar Drift",
                  genre: "Ação / Espaço",
                  description: "Navegue pelas estrelas em uma aventura épica",
                  color: "from-[#8b5cf6] to-[#06b6d4]"
                },
                {
                  title: "Shadow Realm",
                  genre: "RPG / Suspense",
                  description: "Desvende os mistérios de um mundo sombrio",
                  color: "from-[#7c3aed] to-[#a855f7]"
                },
                {
                  title: "Pixel Chronicles",
                  genre: "Adventure / Retro",
                  description: "Uma jornada pixelada através do tempo",
                  color: "from-[#06b6d4] to-[#8b5cf6]"
                }
              ].map((game, index) => (
                <div 
                  key={index}
                  className="group relative bg-[#1e1e2e] rounded-xl overflow-hidden border border-[#2d2d3a] hover:border-[#8b5cf6]/50 transition-all"
                >
                  <div className={`h-48 bg-gradient-to-br ${game.color} flex items-center justify-center`}>
                    <span className="text-6xl">🎮</span>
                  </div>
                  <div className="p-6">
                    <span className="text-sm text-[#8b5cf6]">{game.genre}</span>
                    <h3 className="text-xl font-bold text-white mt-2 mb-2">{game.title}</h3>
                    <p className="text-[#64748b]">{game.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Link href="/jogos" className="inline-flex items-center gap-2 text-[#8b5cf6] hover:text-[#a855f7] transition-colors">
                Ver todos os jogos
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 px-4 bg-[#1e1e2e]/50">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: "🎯",
                  title: "Experiências Únicas",
                  description: "Cada jogo é uma história esperando para ser vivida"
                },
                {
                  icon: "🚀",
                  title: "Inovação Constante",
                  description: "Sempre explorando novas mecânicas e gêneros"
                },
                {
                  icon: "💜",
                  title: "Feito com Paixão",
                  description: "Desenvolvido por gamers, para gamers"
                }
              ].map((feature, index) => (
                <div key={index} className="text-center p-8">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-[#64748b]">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              Pronto para explorar novos mundos?
            </h2>
            <p className="text-xl text-[#64748b] mb-10">
              Entre em contato e vamos criar algo incrível juntos
            </p>
            <Link 
              href="/contato" 
              className="inline-block px-8 py-4 bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
            >
              Fale Conosco
            </Link>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
