# 🎬 Coleção Digital - Landing Page

Uma landing page moderna e responsiva para a **Coleção Digital**, a maior coleção de HQs, séries e desenhos do Brasil. Desenvolvida com Next.js 14, TypeScript e Tailwind CSS.

## 📋 Sobre o Projeto

A **Coleção Digital** é uma plataforma que oferece acesso a mais de **1.68TB** de conteúdo premium organizado, incluindo:

- 📚 **HQs e Quadrinhos** - Coleções completas de super-heróis e mangás
- 🎬 **Séries e Desenhos** - Conteúdo infantil e adulto
- 🎮 **Entretenimento Digital** - Organizado e categorizado
- 🔒 **Acesso Seguro** - Sistema de pagamento integrado

## ✨ Características

### 🎨 Interface Moderna
- Design responsivo e mobile-first
- Tema escuro/claro com suporte automático
- Animações suaves e interativas
- Componentes UI modernos com Radix UI

### 🚀 Performance
- Next.js 14 com App Router
- Otimização de imagens automática
- Carregamento rápido e SEO otimizado
- Analytics integrado (Vercel Analytics)

### 💳 Sistema de Vendas
- Landing page de conversão otimizada
- Integração com sistema de pagamento
- Ofertas de upsell e downsell
- Call-to-actions estratégicos

## 🛠️ Tecnologias Utilizadas

### Frontend
- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização utilitária
- **Radix UI** - Componentes acessíveis
- **Lucide React** - Ícones modernos

### Funcionalidades
- **React Hook Form** - Gerenciamento de formulários
- **Zod** - Validação de schemas
- **Next Themes** - Gerenciamento de temas
- **Sonner** - Notificações toast
- **Embla Carousel** - Carrosséis interativos

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ 
- npm, yarn ou pnpm

### Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/PedroHBachiega/colecaodigital.git
cd colecaodigital
```

2. **Instale as dependências**
```bash
npm install
# ou
yarn install
# ou
pnpm install
```

3. **Execute o projeto em desenvolvimento**
```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

4. **Acesse no navegador**
```
http://localhost:3000
```

### Scripts Disponíveis

```bash
npm run dev      # Inicia o servidor de desenvolvimento
npm run build    # Gera build de produção
npm run start    # Inicia o servidor de produção
npm run lint     # Executa o linter
```

## 📁 Estrutura do Projeto

```
colecaodigital/
├── app/                    # App Router (Next.js 14)
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página principal
│   └── animations.js      # Animações customizadas
├── components/            # Componentes React
│   ├── ui/               # Componentes UI (Radix + Tailwind)
│   └── theme-provider.tsx # Provedor de temas
├── hooks/                # Custom hooks
├── lib/                  # Utilitários
├── public/               # Arquivos estáticos
└── README.md
```

## 🎯 Funcionalidades Principais

### 🏠 Landing Page
- Hero section com call-to-action
- Seção de benefícios e características
- Testemunhos e provas sociais
- FAQ interativo
- Sistema de ofertas (upsell/downsell)

### 💰 Sistema de Vendas
- Integração com gateway de pagamento
- Ofertas especiais e descontos
- Garantia de satisfação
- Suporte ao cliente

### 📱 Responsividade
- Design mobile-first
- Breakpoints otimizados
- Componentes adaptativos
- Performance em todos os dispositivos

## 🔧 Configuração

### Variáveis de Ambiente
Crie um arquivo `.env.local` na raiz do projeto:

```env
# Analytics (opcional)
NEXT_PUBLIC_VERCEL_ANALYTICS_ID=your_analytics_id

# URLs de Checkout
NEXT_PUBLIC_CHECKOUT_COMPLETE=https://pay.cakto.com.br/36i2d2r_556777
NEXT_PUBLIC_CHECKOUT_BASIC=https://pay.cakto.com.br/5u9747w_557673
```

### Personalização
- **Cores**: Edite `tailwind.config.js` para personalizar o tema
- **Fontes**: Configure as fontes em `app/layout.tsx`
- **Conteúdo**: Modifique os textos em `app/page.tsx`

## 📊 Performance

- **Lighthouse Score**: 95+ em todas as métricas
- **Core Web Vitals**: Otimizado
- **SEO**: Meta tags e estrutura otimizada
- **Acessibilidade**: Componentes Radix UI acessíveis

## 🚀 Deploy

### Vercel (Recomendado)
1. Conecte o repositório ao Vercel
2. Configure as variáveis de ambiente
3. Deploy automático a cada push

### Outras Plataformas
- **Netlify**: Compatível com Next.js
- **Railway**: Deploy simples
- **DigitalOcean**: App Platform

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Contato

**Pedro H. Bachiega**
- GitHub: [@PedroHBachiega](https://github.com/PedroHBachiega)
- Projeto: [Coleção Digital](https://github.com/PedroHBachiega/colecaodigital)

---

⭐ **Se este projeto te ajudou, considere dar uma estrela!**

## 🎨 Preview

![Coleção Digital Preview](public/digital-collection-package-icon.jpg)

*Landing page moderna e responsiva para a maior coleção digital do Brasil*
