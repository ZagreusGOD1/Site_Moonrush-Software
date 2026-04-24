# Moonrush Software - Site Institucional

Site institucional do studio de jogos indie brasileiro Moonrush Software.

## Tecnologias

- **Next.js 16** - Framework React
- **TypeScript** - Linguagem tipada
- **Tailwind CSS** - Estilização
- **App Router** - Roteamento moderno

## Páginas

| Rota | Descrição |
|------|------------|
| `/` | Home - Página inicial com apresentação |
| `/jogos` | Catálogo de jogos desenvolvidos |
| `/sobre` | História e equipe do studio |
| `/contato` | Formulário de contato e informações |

## Executar o Projeto

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build de produção
npm run build
```

## Estrutura

```
moonrush-site/
├── src/
│   ├── app/
│   │   ├── contato/page.tsx    # Página de contato
│   │   ├── jogos/page.tsx     # Catálogo de jogos
│   │   ├── sobre/page.tsx     # Página sobre
│   │   ├── layout.tsx         # Layout principal
│   │   ├── page.tsx           # Home
│   │   └── globals.css        # Estilos globais
│   └── components/
│       ├── Header.tsx          # Cabeçalho
│       └── Footer.tsx          # Rodapé
├── public/                     # Arquivos estáticos
└── package.json
```

## Design

- **Tema**: Escuro (gaming)
- **Cores**: Roxo/Azul neon (#8b5cf6, #06b6d4)
- **Fonte**: Geist (Next.js)

## Contato

- Email: contato@moonrush.dev
- Site: https://moonrush.dev
