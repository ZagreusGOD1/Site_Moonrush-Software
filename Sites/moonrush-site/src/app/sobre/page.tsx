import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Sobre Nós | Moonrush Software",
  description: "Conheça a história e equipe por trás da Moonrush Software",
};

const team = [
  {
    name: "Alex Moon",
    role: "Fundador & CEO",
    description: "Visionário por trás do studio, com 10+ anos de experiência em desenvolvimento de jogos.",
    icon: "👨‍💻"
  },
  {
    name: "Sarah Stars",
    role: "Diretora de Arte",
    description: "Artista talentosa que dá vida aos mundos visuais da Moonrush.",
    icon: "🎨"
  },
  {
    name: "Mike Nebula",
    role: "Lead Developer",
    description: "Mestre do código, responsável pela engine e sistemas dos jogos.",
    icon: "💻"
  },
  {
    name: "Luna Comet",
    role: "Compositora",
    description: "Criadora das trilhas sonoras que definem a identidade musical dos jogos.",
    icon: "🎵"
  }
];

const milestones = [
  { year: "2020", event: "Fundação da Moonrush Software" },
  { year: "2021", event: "Lançamento do primeiro jogo: Void Runners" },
  { year: "2022", event: "Crescimento para equipe de 5 pessoas" },
  { year: "2023", event: "Lançamento de 3 jogos independentes" },
  { year: "2024", event: "Reconhecimento internacional" },
  { year: "2025", event: "Projeto mais ambicioso: Stellar Drift" }
];

export default function Sobre() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0f]">
      <Header />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="py-24 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#8b5cf6]/20 via-[#0a0a0f] to-[#0a0a0f]"></div>
          <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-[#8b5cf6]/20 rounded-full blur-[96px]"></div>
          
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Sobre <span className="bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">Nós</span>
            </h1>
            <p className="text-xl text-[#64748b]">
              Um studio nascido da paixão por criar experiências inesquecíveis
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-[#1e1e2e] rounded-2xl p-8 md:p-12 border border-[#2d2d3a]">
              <h2 className="text-3xl font-bold text-white mb-6">Nossa História</h2>
              <div className="space-y-4 text-[#e2e8f0] leading-relaxed">
                <p>
                  A Moonrush Software nasceu em 2020, em uma pequena sala no Brasil, 
                  com um sonho grande: criar jogos que marquem a vida das pessoas.
                </p>
                <p>
                  O que começou como um projeto de dois amigos virou uma equipe apaixonada 
                  por inovação e criatividade. Cada membro traz sua própria história e 
                  influência, resultando em uma mistura única de estilos e perspectivas.
                </p>
                <p>
                  Acreditamos que jogos são mais que entretenimento — são uma forma de 
                  arte capaz de evocar emoções profundas e criar conexões significativas. 
                  É por isso que colocamos nosso coração em cada projeto.
                </p>
                <p>
                  Hoje, continuamos crescendo, aprendendo e, o mais importante, 
                  continuamos jogando. Porque no final, somos gamers criando jogos para gamers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-12 text-center">
              Nossa <span className="text-[#8b5cf6]">Jornada</span>
            </h2>
            
            <div className="relative">
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#2d2d3a] -translate-x-1/2"></div>
              
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div key={index} className="relative flex items-center justify-center">
                    <div className="absolute left-1/2 w-4 h-4 bg-[#8b5cf6] rounded-full -translate-x-1/2 z-10"></div>
                    <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8 ml-auto'}`}>
                      <div className="bg-[#1e1e2e] rounded-lg p-4 border border-[#2d2d3a]">
                        <span className="text-[#8b5cf6] font-bold">{milestone.year}</span>
                        <p className="text-white mt-1">{milestone.event}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 px-4 bg-[#1e1e2e]/30">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-12 text-center">
              Nossa <span className="text-[#8b5cf6]">Equipe</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member, index) => (
                <div 
                  key={index}
                  className="bg-[#1e1e2e] rounded-xl p-6 border border-[#2d2d3a] text-center hover:border-[#8b5cf6]/50 transition-all"
                >
                  <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] rounded-full flex items-center justify-center">
                    <span className="text-4xl">{member.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                  <span className="text-sm text-[#8b5cf6] mb-3 block">{member.role}</span>
                  <p className="text-sm text-[#64748b]">{member.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-12 text-center">
              Nossos <span className="text-[#8b5cf6]">Valores</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: "💜",
                  title: "Paixão",
                  description: "Colocamos nosso coração em cada detalhe"
                },
                {
                  icon: "🎯",
                  title: "Qualidade",
                  description: "Buscamos a excelência em tudo que fazemos"
                },
                {
                  icon: "🤝",
                  title: "Comunidade",
                  description: "Jogadores são parte fundamental do nosso time"
                }
              ].map((value, index) => (
                <div key={index} className="text-center p-6">
                  <div className="text-4xl mb-4">{value.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                  <p className="text-[#64748b]">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              Quer fazer parte dessa jornada?
            </h2>
            <p className="text-xl text-[#64748b] mb-10">
              Estamos sempre em busca de novos talentos e colaborações
            </p>
            <Link 
              href="/contato" 
              className="inline-block px-8 py-4 bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
            >
              Entre em Contato
            </Link>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}