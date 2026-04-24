import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Contato | Moonrush Software",
  description: "Entre em contato com a Moonrush Software",
};

export default function Contato() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0f]">
      <Header />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="py-24 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#8b5cf6]/20 via-[#0a0a0f] to-[#0a0a0f]"></div>
          
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Fale <span className="bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">Conosco</span>
            </h1>
            <p className="text-xl text-[#64748b]">
              Tem alguma pergunta, proposta ou apenas quer dizer olá? Adoramos ouvir você!
            </p>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Form */}
              <div className="bg-[#1e1e2e] rounded-2xl p-8 border border-[#2d2d3a]">
                <h2 className="text-2xl font-bold text-white mb-6">Envie uma mensagem</h2>
                
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm text-[#64748b] mb-2">Nome</label>
                      <input 
                        type="text" 
                        id="name" 
                        className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#2d2d3a] rounded-lg text-white focus:border-[#8b5cf6] focus:outline-none transition-colors"
                        placeholder="Seu nome"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm text-[#64748b] mb-2">Email</label>
                      <input 
                        type="email" 
                        id="email" 
                        className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#2d2d3a] rounded-lg text-white focus:border-[#8b5cf6] focus:outline-none transition-colors"
                        placeholder="seu@email.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm text-[#64748b] mb-2">Assunto</label>
                    <select 
                      id="subject"
                      className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#2d2d3a] rounded-lg text-white focus:border-[#8b5cf6] focus:outline-none transition-colors"
                    >
                      <option value="">Selecione um assunto</option>
                      <option value="general">Geral</option>
                      <option value="partnership">Parceria</option>
                      <option value="careers">Carreiras</option>
                      <option value="press">Imprensa</option>
                      <option value="bug">Reportar Bug</option>
                      <option value="other">Outro</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm text-[#64748b] mb-2">Mensagem</label>
                    <textarea 
                      id="message" 
                      rows={6}
                      className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#2d2d3a] rounded-lg text-white focus:border-[#8b5cf6] focus:outline-none transition-colors resize-none"
                      placeholder="Conte-nos tudo..."
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    className="w-full py-4 bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
                  >
                    Enviar Mensagem
                  </button>
                </form>
              </div>

              {/* Contact Info */}
              <div className="space-y-6">
                {/* Email */}
                <div className="bg-[#1e1e2e] rounded-2xl p-8 border border-[#2d2d3a]">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#8b5cf6]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[#8b5cf6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">Email</h3>
                      <p className="text-[#64748b]">contato@moonrush.dev</p>
                      <p className="text-[#64748b]">press@moonrush.dev</p>
                    </div>
                  </div>
                </div>

                {/* Social Media */}
                <div className="bg-[#1e1e2e] rounded-2xl p-8 border border-[#2d2d3a]">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#06b6d4]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[#06b6d4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Redes Sociais</h3>
                      <div className="flex gap-3">
                        {[
                          { name: "Twitter", icon: "𝕏" },
                          { name: "Discord", icon: "💬" },
                          { name: "Itch.io", icon: "🎮" },
                          { name: "Steam", icon: "🎯" }
                        ].map((social) => (
                          <a 
                            key={social.name}
                            href="#"
                            className="w-10 h-10 bg-[#2d2d3a] rounded-lg flex items-center justify-center text-[#e2e8f0] hover:bg-[#8b5cf6]/30 transition-colors"
                            title={social.name}
                          >
                            {social.icon}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div className="bg-[#1e1e2e] rounded-2xl p-8 border border-[#2d2d3a]">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#a855f7]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[#a855f7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">Localização</h3>
                      <p className="text-[#64748b]">Brasil</p>
                      <p className="text-sm text-[#64748b] mt-2">
                        Trabalhamos remotamente com equipe distribuída por todo o Brasil
                      </p>
                    </div>
                  </div>
                </div>

                {/* Response Time */}
                <div className="bg-gradient-to-r from-[#8b5cf6]/10 to-[#06b6d4]/10 rounded-2xl p-8 border border-[#8b5cf6]/30">
                  <h3 className="text-lg font-semibold text-white mb-2">Tempo de Resposta</h3>
                  <p className="text-[#64748b]">
                    Respondemos todas as mensagens em até <span className="text-[#8b5cf6]">48 horas</span>. 
                    Para questões urgentes, nos encontre nas redes sociais.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-4 bg-[#1e1e2e]/30">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-12 text-center">
              Perguntas <span className="text-[#8b5cf6]">Frequentes</span>
            </h2>
            
            <div className="space-y-4">
              {[
                {
                  q: "Como posso trabalhar na Moonrush?",
                  a: "Estamos sempre em busca de novos talentos! Envie seu portfólio para careers@moonrush.dev"
                },
                {
                  q: "Vocês aceitam parcerias?",
                  a: "Sim! Adoramos colaborações. Entre em contato pelo formulário acima explicando sua proposta."
                },
                {
                  q: "Posso fazer um jogo para a Moonrush?",
                  a: "Estamos abertos a ideias! Mas pedimos que primeiro entre em contato antes de enviar qualquer material."
                },
                {
                  q: "Vocês fazem jogos por encomenda?",
                  a: "No momento, focamos em projetos originais. Mas adoramos ouvir sobre parcerias estratégicas."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-[#1e1e2e] rounded-xl p-6 border border-[#2d2d3a]">
                  <h3 className="text-lg font-semibold text-white mb-2">{faq.q}</h3>
                  <p className="text-[#64748b]">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}