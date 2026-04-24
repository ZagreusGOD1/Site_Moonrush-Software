import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Jogos | Moonrush Software",
  description: "Conheça todos os jogos desenvolvidos pela Moonrush Software",
};

const games = [
  {
    id: 1,
    title: "Stellar Drift",
    genre: "Ação / Espaço",
    releaseDate: "2025",
    description: "Embarque em uma jornada épica pelas estrelas. Pilote sua nave espacial através de galáxias misteriosas, lute contra naves inimigas e descubra os segredos do universo.",
    features: ["Combatimento espacial", "Exploração de galáxias", "História imersiva", "Gráficos impressionantes"],
    color: "from-[#8b5cf6] to-[#06b6d4]",
    icon: "🚀"
  },
  {
    id: 2,
    title: "Shadow Realm",
    genre: "RPG / Suspense",
    releaseDate: "2024",
    description: "Entre em um mundo sombrio cheio de mistérios e perigos. Desvende segredos ancestrais, lute contra criaturas das trevas e descubra a verdade por trás do Shadow Realm.",
    features: ["Sistema de magia", "Combate estratégico", "Mundo aberto", "Múltiplos finais"],
    color: "from-[#7c3aed] to-[#a855f7]",
    icon: "🌑"
  },
  {
    id: 3,
    title: "Pixel Chronicles",
    genre: "Adventure / Retro",
    releaseDate: "2024",
    description: "Uma aventura pixelada que vai mexer com sua nostalgia. Explore dungeons, resolva puzzles e salve o reino em uma jornada épica com visual clássico.",
    features: ["Gameplay clássico", "Bosses desafiadores", "Trilha sonora original", "Segredos ocultos"],
    color: "from-[#06b6d4] to-[#8b5cf6]",
    icon: "👾"
  },
  {
    id: 4,
    title: "Neon Pulse",
    genre: "Rhythm / Sci-Fi",
    releaseDate: "2023",
    description: "Um jogo de ritmo neonizado em um futuro distante. Sincronize seus movimentos com a música e lute contra o sistema que controla a humanidade.",
    features: ["Músicas originais", "Combate rítmico", "Visual cyberpunk", "Múltiplas dificuldades"],
    color: "from-[#ec4899] to-[#8b5cf6]",
    icon: "🎵"
  },
  {
    id: 5,
    title: "Crystal Caverns",
    genre: "Puzzle / Exploration",
    releaseDate: "2023",
    description: "Explore cavernas cristalinas cheias de desafios. Use cristais para resolver puzzles e descobrir os segredos ocultos nas profundezas.",
    features: ["50+ níveis", "Mecânicas únicas", "Coleta de cristais", "Desafios bônus"],
    color: "from-[#10b981] to-[#06b6d4]",
    icon: "💎"
  },
  {
    id: 6,
    title: "Void Runners",
    genre: "Endless Runner",
    releaseDate: "2022",
    description: "Corra sem fim pelo vazio do espaço. Desvie de obstáculos, colete power-ups e alcance a maior distância possível neste jogo casual e viciante.",
    features: ["High scores", "Personalização", "Atualizações frequentes", "Desafios diários"],
    color: "from-[#f59e0b] to-[#ec4899]",
    icon: "⚡"
  }
];

export default function Jogos() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0f]">
      <Header />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="py-24 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#8b5cf6]/20 via-[#0a0a0f] to-[#0a0a0f]"></div>
          
          <div className="relative z-10 max-w-6xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Nossos <span className="bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">Jogos</span>
            </h1>
            <p className="text-xl text-[#64748b] max-w-2xl mx-auto">
              Uma coleção de experiências únicas, cada uma oferecendo uma jornada diferente pelo mundo dos jogos indie
            </p>
          </div>
        </section>

        {/* Games Grid */}
        <section className="py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {games.map((game) => (
                <div 
                  key={game.id}
                  className="group bg-[#1e1e2e] rounded-2xl overflow-hidden border border-[#2d2d3a] hover:border-[#8b5cf6]/50 transition-all"
                >
                  <div className={`h-64 bg-gradient-to-br ${game.color} flex items-center justify-center relative`}>
                    <span className="text-8xl">{game.icon}</span>
                    <div className="absolute top-4 right-4 px-3 py-1 bg-black/30 rounded-full text-sm text-white">
                      {game.releaseDate}
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-[#8b5cf6] font-medium">{game.genre}</span>
                      <span className="text-sm text-[#64748b]">Lançado em {game.releaseDate}</span>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-3">{game.title}</h3>
                    <p className="text-[#64748b] mb-6">{game.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {game.features.map((feature, index) => (
                        <span 
                          key={index}
                          className="px-3 py-1 bg-[#2d2d3a] rounded-full text-sm text-[#e2e8f0]"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                    
                    <button className="w-full py-3 border border-[#2d2d3a] rounded-lg text-white font-medium hover:border-[#8b5cf6] hover:bg-[#8b5cf6]/10 transition-all">
                      Em breve - Wishlist na Steam
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              Tem uma ideia de jogo?
            </h2>
            <p className="text-xl text-[#64748b] mb-10">
              Adoramos ouvir ideias novas. Entre em contato e quem sabe não colaboramos no seu projeto!
            </p>
            <Link 
              href="/contato" 
              className="inline-block px-8 py-4 bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
            >
              Propor Colaboração
            </Link>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}