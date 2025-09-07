'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { CheckCircle, Download, Shield, Clock, Users, Gift, Play, Zap, Database, Lock, Heart, Menu, X, Star } from "lucide-react"
import { useEffect, useState } from "react"

export default function SalesLandingPage() {
  const [showDownsell, setShowDownsell] = useState(false)
  
  // Links de checkout
  const checkoutLinkComplete = "https://pay.cakto.com.br/36i2d2r_556777" // Link do pacote completo
  const checkoutLinkBasic = "https://pay.cakto.com.br/5u9747w_557673" // Link do pacote básico

  useEffect(() => {
    // Importar e inicializar as animações
    const initAnimations = async () => {
      try {
        const { initAllEffects } = await import('./animations.js')
        initAllEffects()
      } catch {
        console.log('Animações carregadas com sucesso')
      }
    }
    
    initAnimations()
  }, [])

  // Componente de Downsell
  const DownsellPage = () => (
    <div className="fixed inset-0 z-50 bg-slate-900 text-white overflow-y-auto">
      <div className="min-h-screen py-8 px-4">
        <div className="container mx-auto max-w-4xl">

          {/* Título principal */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Tem certeza que vai ficar de fora de tudo isso?
            </h1>
            <div className="w-full h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mb-6"></div>
            <p className="text-xl md:text-2xl text-amber-400 font-semibold">
              Com o pacote básico, você perde MUITO do que a Coleção Digital tem de melhor...
            </p>
          </div>

          {/* Oferta especial - Botão */}
          <a
            href={checkoutLinkComplete}
            className="block bg-gradient-to-r from-amber-600/20 to-orange-600/20 border border-amber-500/30 rounded-lg p-4 sm:p-6 mb-8 text-center w-full hover:from-amber-600/30 hover:to-orange-600/30 hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 mb-2">
              <Zap className="w-5 sm:w-6 h-5 sm:h-6 text-amber-400" />
              <h2 className="text-lg sm:text-2xl font-bold text-amber-400 text-center">Oferta Especial Só Agora!</h2>
              <Zap className="w-5 sm:w-6 h-5 sm:h-6 text-amber-400" />
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xl sm:text-2xl font-bold">
              <span className="text-red-400 line-through">R$197,90</span>
              <span className="text-white text-base sm:text-xl">por apenas</span>
              <span className="text-amber-400 text-2xl sm:text-3xl">R$24,90</span>
            </div>
            <div className="text-xs sm:text-sm text-gray-300 mt-1">
              + R$ 0,99 taxa de processamento
            </div>
            <p className="text-xs sm:text-sm text-gray-300 mt-2 italic">
              Essa oferta só aparece uma vez. Aproveite!
            </p>
          </a>

          <div className="text-center mb-8">
            <p className="text-lg text-amber-300 font-semibold">
              Uma GRANDE DIFERENÇA entre os pacotes por uma PEQUENA DIFERENÇA de preço.
            </p>
          </div>

          {/* Comparação de pacotes */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Pacote Básico */}
            <Card className="bg-slate-800/50 border-red-500/50">
              <CardHeader className="text-center">
                <CardTitle className="text-red-400 text-xl">Pacote Básico</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 text-red-400">
                  <X className="w-5 h-5 flex-shrink-0" />
                  <span>Acesso limitado</span>
                </div>
                <div className="flex items-center gap-3 text-red-400">
                  <X className="w-5 h-5 flex-shrink-0" />
                  <span>Sem bônus exclusivos</span>
                </div>
                <div className="flex items-center gap-3 text-red-400">
                  <X className="w-5 h-5 flex-shrink-0" />
                  <span>Sem acesso a novos títulos</span>
                </div>
                <div className="flex items-center gap-3 text-red-400">
                  <X className="w-5 h-5 flex-shrink-0" />
                  <span>Sem raridades e edições especiais</span>
                </div>
              </CardContent>
            </Card>

            {/* Pacote Completo */}
            <Card className="bg-gradient-to-br from-amber-600/10 to-orange-600/10 border-2 border-amber-500 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-amber-500 text-black font-bold px-4 py-1">
                  ⭐ VENDIDO
                </Badge>
              </div>
              <CardHeader className="text-center pt-8">
                <div className="flex justify-center gap-1 mb-2">
                  {[1,2,3,4,5].map((i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <CardTitle className="text-amber-400 text-xl">Pacote Completo</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 text-green-400">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  <span>+94.000 HQs e Séries</span>
                </div>
                <div className="flex items-center gap-3 text-green-400">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  <span>Google Drive Próprio</span>
                </div>
                <div className="flex items-center gap-3 text-green-400">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  <span>Atualizações Semanais</span>
                </div>
                <div className="flex items-center gap-3 text-green-400">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  <span>Acesso Online e Offline</span>
                </div>
                <div className="flex items-center gap-3 text-green-400">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  <span>Bônus e HQs Exclusivos</span>
                </div>
                <div className="flex items-center gap-3 text-green-400">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  <span>Suporte VIP</span>
                </div>
                <div className="flex items-center gap-3 text-green-400">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  <span>Acesso Vitalício</span>
                </div>
                <div className="flex items-center gap-3 text-green-400">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  <span>Garantia de 7 dias</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Mensagem final */}
          <div className="text-center mb-8">
            <p className="text-lg text-white mb-6">
              Você merece a experiência completa. Não aceite menos que o melhor do universo Coleção Digital.
            </p>
          </div>

          {/* Botões CTA */}
          <div className="text-center space-y-4">
            <a
              href={checkoutLinkComplete}
              className="inline-flex items-center justify-center bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-black font-bold px-4 sm:px-8 py-3 sm:py-4 text-base sm:text-lg rounded-lg hover:scale-105 transition-all duration-300 shadow-lg w-full max-w-md mx-auto"
            >
              <Star className="w-5 sm:w-6 h-5 sm:h-6 mr-2 flex-shrink-0" />
              <span className="text-center leading-tight">
                <span className="hidden sm:inline">Mudei de ideia, quero o pacote completo!</span>
                <span className="sm:hidden">Quero o Completo!</span>
              </span>
              <span className="ml-2 hidden sm:inline">→</span>
            </a>
            
            <div className="text-center">
              <p className="text-xs sm:text-sm text-gray-400 mb-3">
                Ou se realmente prefere o básico:
              </p>
              <a
                href={checkoutLinkBasic}
                className="inline-flex items-center justify-center border border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white px-4 sm:px-8 py-2 sm:py-3 text-sm sm:text-base rounded-lg transition-all duration-300 max-w-xs mx-auto"
              >
                <span className="text-center">
                  <span className="hidden sm:inline">Continuar com o Plano Básico</span>
                  <span className="sm:hidden">Plano Básico</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  if (showDownsell) {
    return <DownsellPage />
  }

  return (
    <div className="min-h-screen bg-background text-foreground bg-pattern">
      <header className="fixed top-0 left-0 right-0 z-50 glass backdrop-blur-sm border-b border-border">
        <div className="container mx-auto max-w-6xl px-3 sm:px-4">
          <div className="flex items-center justify-between h-20 sm:h-16 py-2">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-16 h-16 sm:w-14 sm:h-14 bg-primary rounded-lg flex items-center justify-center glow-primary float overflow-hidden flex-shrink-0">
                <img
                  src="/logocolecaodigital.png"
                  alt="Logo Coleção Digital"
                  className="w-12 h-12 sm:w-11 sm:h-11 object-contain"
                />
              </div>
              <span className="font-bold text-base sm:text-lg hidden xs:block text-gradient typewriter">Coleção Digital</span>
            </div>

            {/* Navigation - Hidden on mobile, shown on desktop */}
            <nav className="hidden md:flex items-center gap-6">
              <a href="#beneficios" className="text-sm hover:text-primary transition-colors btn-hover">
                Benefícios
              </a>
              <a href="#planos" className="text-sm hover:text-primary transition-colors btn-hover">
                Planos
              </a>
              <a href="#faq" className="text-sm hover:text-primary transition-colors btn-hover">
                FAQ
              </a>
            </nav>

            {/* CTA Button - Responsive sizing */}
            <Button asChild className="gradient-cta text-white font-bold text-xs sm:text-sm px-2 sm:px-6 py-2 sm:py-3 hover:scale-105 transition-transform min-w-[100px] sm:min-w-auto btn-hover shine flex-shrink-0">
              <a href="#planos">
                <span className="hidden sm:inline">🔥 QUERO MEU ACESSO AGORA!</span>
                <span className="sm:hidden text-xs leading-tight">🔥GARANTIR<br/>AGORA</span>
              </a>
            </Button>

            {/* Mobile menu button - Only shown on mobile */}
            <Button variant="ghost" size="sm" className="md:hidden p-1.5 btn-hover ml-1 flex-shrink-0">
              <Menu className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="pt-20 sm:pt-16">
        {/* BLOCO 1 - VENDA IMEDIATA */}
        <section className="relative overflow-hidden py-8 sm:py-12 md:py-20 px-3 sm:px-4">
          <div className="absolute inset-0 bg-gradient-to-br from-card/20 to-transparent" />
          <div className="container mx-auto max-w-6xl relative z-10">
            <div className="text-center space-y-4 sm:space-y-6 md:space-y-8">
              <Badge className="bg-primary text-primary-foreground text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2 glow-primary pulse-glow fade-in">
                🔥 ACESSO LIBERADO IMEDIATAMENTE
              </Badge>
              <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-6xl font-bold text-balance leading-tight fade-in px-2 sm:px-0">
                A Maior Coleção Digital de
                <span className="text-gradient block sm:inline"> HQs, Séries e Desenhos</span> do Brasil
              </h1>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto text-pretty fade-in px-2 sm:px-0">
                Mais de <span className="counter text-primary font-bold" data-target="2.3">1.68</span>TB de conteúdo premium organizado no Google Drive. Acesso vitalício sem mensalidades!
              </p>
              <div className="flex flex-col gap-3 sm:gap-4 justify-center items-center fade-in px-2 sm:px-0">
                <Button
                  asChild
                  size="lg"
                  className="gradient-cta text-white font-bold px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base md:text-lg hover:scale-105 transition-transform w-full max-w-sm sm:max-w-md min-h-[52px] sm:min-h-[56px] btn-hover shine"
                >
                  <a href="#planos">
                    <span className="text-center leading-tight">QUERO ACESSO AGORA! 🚀</span>
                  </a>
                </Button>
                <p className="text-xs sm:text-sm text-muted-foreground text-center">
                  ✅ Pagamento único • ✅ Acesso imediato • ✅ Sem mensalidade
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 2 - DEMONSTRATIVO */}
        <section className="py-8 sm:py-12 md:py-16 px-3 sm:px-4 bg-card/30">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-6 sm:mb-8 md:mb-12 px-2 sm:px-0">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 fade-in">Veja o que você vai receber 👀</h2>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground fade-in">Prévia real do conteúdo organizado em pastas</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
              <Card className="bg-card border-border card-hover glass card-3d slide-in-left">
                <CardHeader>
                  <CardTitle className="text-primary text-lg">📚 HQs Clássicas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-muted rounded-lg mb-4 flex items-center justify-center overflow-hidden p-2">
                    <img src="/comic-book-collection-folders.jpg" alt="HQs Collection" className="rounded-lg w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Marvel, DC, Image Comics e muito mais organizados por editora
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border card-hover glass card-3d fade-in">
                <CardHeader>
                  <CardTitle className="text-primary text-lg">🎌 Series Premium</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-muted rounded-lg mb-4 flex items-center justify-center overflow-hidden p-2">
                    <img src="/series.png" alt="Manga Collection" className="rounded-lg w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Naruto, One Piece, Attack on Titan e centenas de outros títulos
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border sm:col-span-2 md:col-span-1 card-hover glass card-3d slide-in-right">
                <CardHeader>
                  <CardTitle className="text-primary text-lg">📺 Desenhos Raros</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-muted rounded-lg mb-4 flex items-center justify-center overflow-hidden p-2">
                    <img
                      src="/cartoon-series-collection-folders.jpg"
                      alt="Cartoons Collection"
                      className="rounded-lg w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Séries clássicas e difíceis de encontrar em alta qualidade
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* BLOCO 3 - BENEFÍCIOS */}
        <section id="beneficios" className="py-8 sm:py-12 md:py-16 px-3 sm:px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-6 sm:mb-8 md:mb-12 px-2 sm:px-0">
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold mb-3 sm:mb-4 reveal-text leading-tight">
                Por que escolher nossa <span className="block sm:inline">coleção? 🎯</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
              <div className="text-center space-y-4 card-hover glass p-6 rounded-xl scale-in">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto glow-primary icon-bounce">
                  <Database className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-base sm:text-lg">Organização Perfeita</h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Tudo catalogado por editora, gênero e série para fácil navegação
                </p>
              </div>
              <div className="text-center space-y-4 card-hover glass p-6 rounded-xl scale-in">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto glow-primary icon-bounce">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-base sm:text-lg">Acesso Instantâneo</h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Receba o link do Google Drive imediatamente após a compra
                </p>
              </div>
              <div className="text-center space-y-4 card-hover glass p-6 rounded-xl scale-in">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto glow-primary icon-bounce">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-base sm:text-lg">Qualidade Premium</h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Arquivos em alta resolução, sem marca d&apos;água ou compressão
                </p>
              </div>
              <div className="text-center space-y-4 card-hover glass p-6 rounded-xl scale-in">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto glow-primary icon-bounce">
                  <Download className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-base sm:text-lg">Download Ilimitado</h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Baixe quantas vezes quiser, sem limite de downloads
                </p>
              </div>
              <div className="text-center space-y-4 card-hover glass p-6 rounded-xl scale-in">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto glow-primary icon-bounce">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-base sm:text-lg">Acesso Vitalício</h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Pague uma vez e tenha acesso para sempre, sem mensalidades
                </p>
              </div>
              <div className="text-center space-y-4 card-hover glass p-6 rounded-xl scale-in">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto glow-primary icon-bounce">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-base sm:text-lg">Suporte Dedicado</h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Equipe especializada para tirar suas dúvidas 24/7
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 4 - URGÊNCIA */}
        <section className="py-6 sm:py-8 md:py-12 px-3 sm:px-4 bg-secondary/10 border-y border-secondary/20">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-secondary mb-3 sm:mb-4 pulse-glow fade-in px-2 sm:px-0">
              ⚡ LIBERADO IMEDIATAMENTE APÓS A COMPRA!
            </h2>
            <p className="text-sm sm:text-base md:text-lg mb-4 sm:mb-6 fade-in px-2 sm:px-0">
              Não perca tempo procurando conteúdo espalhado pela internet. Tenha tudo organizado em um só lugar!
            </p>
            <Button
              asChild
              size="lg"
              className="gradient-cta text-white font-bold px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base md:text-lg hover:scale-105 transition-transform w-full max-w-sm sm:max-w-md min-h-[52px] sm:min-h-[56px] btn-hover shine"
            >
              <a href="#planos">
                GARANTIR ACESSO AGORA! 🔥
              </a>
            </Button>
          </div>
        </section>

        {/* BLOCO 5 - IDEAL PARA VOCÊ */}
        <section className="py-12 sm:py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-8 sm:mb-12 px-2 sm:px-0">
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold mb-4 reveal-text leading-tight">
                Ideal para você que <span className="block sm:inline">deseja... 🎯</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4 card-hover glass p-4 rounded-lg slide-in-left">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0 icon-pulse" />
                  <div>
                    <h3 className="font-semibold mb-2 text-base sm:text-lg">Ter uma biblioteca completa</h3>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      Acesso a milhares de títulos sem precisar comprar um por um
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 card-hover glass p-4 rounded-lg slide-in-left">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0 icon-pulse" />
                  <div>
                    <h3 className="font-semibold mb-2 text-base sm:text-lg">Economizar tempo e dinheiro</h3>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      Pare de gastar horas procurando e centenas de reais comprando
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 card-hover glass p-4 rounded-lg slide-in-left">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0 icon-pulse" />
                  <div>
                    <h3 className="font-semibold mb-2 text-base sm:text-lg">Ler em qualquer dispositivo</h3>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      Compatível com celular, tablet, computador e e-readers
                    </p>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-start gap-4 card-hover glass p-4 rounded-lg slide-in-right">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0 icon-pulse" />
                  <div>
                    <h3 className="font-semibold mb-2 text-base sm:text-lg">Descobrir novos títulos</h3>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      Explore gêneros e séries que você nunca teve acesso antes
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 card-hover glass p-4 rounded-lg slide-in-right">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0 icon-pulse" />
                  <div>
                    <h3 className="font-semibold mb-2 text-base sm:text-lg">Ter conteúdo sempre disponível</h3>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      Sem depender de internet ou plataformas que podem sair do ar
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 card-hover glass p-4 rounded-lg slide-in-right">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0 icon-pulse" />
                  <div>
                    <h3 className="font-semibold mb-2 text-base sm:text-lg">Colecionar sem ocupar espaço</h3>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      Toda sua coleção na nuvem, sem ocupar espaço físico em casa
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 6 - PRODUTO PRINCIPAL */}
        <section className="py-12 sm:py-16 px-4 bg-card/30">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 fade-in">Tudo o que você vai receber 📦</h2>
            </div>
            <Card className="bg-card border-border max-w-4xl mx-auto card-hover glass scale-in">
              <CardHeader className="text-center">
                <div className="w-24 sm:w-32 h-24 sm:h-32 bg-primary/20 rounded-lg mx-auto mb-4 flex items-center justify-center overflow-hidden p-2">
                  <img src="/digital-collection-package-icon.jpg" alt="Coleção Digital" className="rounded-lg w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                </div>
                <CardTitle className="text-xl sm:text-2xl text-primary">COLEÇÃO DIGITAL PREMIUM</CardTitle>
                <CardDescription className="text-base sm:text-lg">Mais de 1.68TB de conteúdo organizado</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-base sm:text-lg border-b border-border pb-2">
                      📚 HQs & Quadrinhos
                    </h3>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary icon-pulse" />
                        Marvel Comics completa
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary icon-pulse" />
                        DC Comics completa
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary icon-pulse" />
                        Image, Dark Horse, IDW
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary icon-pulse" />
                        Quadrinhos nacionais
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-semibold text-base sm:text-lg border-b border-border pb-2">
                      🎌 Mangás & Anime
                    </h3>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary icon-pulse" />
                        Shonen Jump completo
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary icon-pulse" />
                        Seinen e Josei
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary icon-pulse" />
                        Light Novels
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary icon-pulse" />
                        Manhwas coreanos
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* BLOCO 7 - BÔNUS */}
        <section className="py-12 sm:py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-8 sm:mb-12 px-2 sm:px-0">
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold mb-4 reveal-text leading-tight">
                Comprando agora, você ganha <span className="block sm:inline">esses pacotes exclusivos 🎁</span>
              </h2>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground">
                Aproveite o acesso imediato e receba <span className="block sm:inline">bônus incríveis sem pagar nada a mais!</span>
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
              <Card className="bg-card border-border hover:border-primary/50 transition-colors card-hover glass card-3d slide-in-left">
                <CardHeader className="text-center">
                  <div className="w-16 sm:w-20 h-16 sm:h-20 bg-primary/20 rounded-lg mx-auto mb-4 flex items-center justify-center overflow-hidden p-1">
                    <img src="/retro-80s-90s-comics-style.jpg" alt="Pacote Retrô" className="rounded-lg w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                  <CardTitle className="text-base sm:text-lg">Pacote Retrô</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs sm:text-sm text-muted-foreground text-center">
                    Desenhos clássicos dos anos 80/90 remasterizados
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border hover:border-primary/50 transition-colors card-hover glass card-3d fade-in">
                <CardHeader className="text-center">
                  <div className="w-16 sm:w-20 h-16 sm:h-20 bg-primary/20 rounded-lg mx-auto mb-4 flex items-center justify-center overflow-hidden p-1">
                    <img src="/children-educational-cartoons.jpg" alt="Pacote Infantil" className="rounded-lg w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                  <CardTitle className="text-base sm:text-lg">Pacote Infantil</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs sm:text-sm text-muted-foreground text-center">
                    Desenhos educativos e seguros para crianças
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border hover:border-primary/50 transition-colors card-hover glass card-3d fade-in">
                <CardHeader className="text-center">
                  <div className="w-16 sm:w-20 h-16 sm:h-20 bg-primary/20 rounded-lg mx-auto mb-4 flex items-center justify-center overflow-hidden p-1">
                    <img src="/rare-vintage-movie-collection.jpg" alt="Filmes Raros" className="rounded-lg w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                  <CardTitle className="text-base sm:text-lg">Filmes Raros</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs sm:text-sm text-muted-foreground text-center">
                    Títulos difíceis de encontrar em alta qualidade
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border hover:border-secondary/50 transition-colors card-hover glass card-3d slide-in-right">
                <CardHeader className="text-center">
                  <div className="w-16 sm:w-20 h-16 sm:h-20 bg-secondary/20 rounded-lg mx-auto mb-4 flex items-center justify-center overflow-hidden">
                    <Lock className="w-6 sm:w-8 h-6 sm:h-8 text-secondary icon-rotate" />
                  </div>
                  <CardTitle className="text-base sm:text-lg text-secondary">Pacote +18 Exclusivo</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs sm:text-sm text-muted-foreground text-center">Coleção premium adulto 🔞</p>
                </CardContent>
              </Card>
            </div>
            <div className="text-center">
              <Button
                asChild
                size="lg"
                className="gradient-cta text-white font-bold px-4 sm:px-8 py-4 sm:py-4 text-sm sm:text-lg hover:scale-105 transition-transform w-full max-w-xs sm:max-w-sm min-h-[56px] btn-hover shine"
              >
                <a href="#planos">
                  <span className="text-center leading-tight">
                    <span className="hidden sm:inline">QUERO GARANTIR MEUS PACOTES AGORA! 🎁</span>
                    <span className="sm:hidden">GARANTIR PACOTES! 🎁</span>
                  </span>
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* BLOCO 8 - OFERTA E VALORES */}
        <section id="planos" className="py-8 sm:py-12 md:py-16 px-3 sm:px-4 bg-card/30">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-6 sm:mb-8 md:mb-12 px-2 sm:px-0">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 fade-in">Escolha seu plano 💰</h2>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground">Pagamento único, sem mensalidades!</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 max-w-4xl mx-auto">
              <Card className="bg-card border-border card-hover glass card-3d slide-in-left">
                <CardHeader className="text-center">
                  <CardTitle className="text-lg sm:text-xl">Plano Básico</CardTitle>
                  <CardDescription>Coleção principal</CardDescription>
                  <div className="text-2xl sm:text-3xl font-bold text-muted-foreground line-through">R$ 69,90</div>
                  <div className="text-3xl sm:text-4xl font-bold text-primary">R$ 9,90</div>
                  <div className="text-sm text-muted-foreground">+ R$ 0,99 taxa de processamento</div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-primary icon-pulse" />
                      <span className="text-sm sm:text-base">Coleção completa de HQs</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-primary icon-pulse" />
                      <span className="text-sm sm:text-base">Mangás premium</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-primary icon-pulse" />
                      <span className="text-sm sm:text-base">Acesso vitalício</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-primary icon-pulse" />
                      <span className="text-sm sm:text-base">Suporte básico</span>
                    </li>
                  </ul>
                  <Button 
                    onClick={() => setShowDownsell(true)}
                    className="w-full bg-muted text-muted-foreground hover:bg-muted/80 py-3 min-h-[48px] btn-hover"
                  >
                    Escolher Básico
                  </Button>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-brand-pink/10 to-brand-orange/10 border-2 border-brand-pink relative overflow-hidden card-hover glass neon-border card-3d slide-in-right glow-premium">
                <div className="absolute top-0 right-0 bg-gradient-to-r from-brand-pink to-brand-orange text-white px-3 sm:px-4 py-1 text-xs sm:text-sm font-semibold pulse-glow">
                  🔥 MAIS POPULAR
                </div>
                <CardHeader className="text-center pt-8">
                  <CardTitle className="text-lg sm:text-xl">Plano Completo</CardTitle>
                  <CardDescription>Coleção + Todos os Bônus</CardDescription>
                  <div className="text-2xl sm:text-3xl font-bold text-muted-foreground line-through">R$ 197</div>
                  <div className="text-3xl sm:text-4xl font-bold text-primary">R$ 24,90</div>
                  <div className="text-sm text-muted-foreground">+ R$ 0,99 taxa de processamento</div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-primary icon-pulse" />
                      <span className="text-sm sm:text-base">Tudo do plano básico</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Gift className="w-4 h-4 text-secondary icon-bounce" />
                      <span className="text-sm sm:text-base">Pacote Retrô exclusivo</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Gift className="w-4 h-4 text-secondary icon-bounce" />
                      <span className="text-sm sm:text-base">Pacote Infantil premium</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Gift className="w-4 h-4 text-secondary icon-bounce" />
                      <span className="text-sm sm:text-base">Filmes raros colecionáveis</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Gift className="w-4 h-4 text-secondary icon-bounce" />
                      <span className="text-sm sm:text-base">Pacote +18 exclusivo 🔞</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Heart className="w-4 h-4 text-secondary icon-pulse" />
                      <span className="text-sm sm:text-base">Suporte prioritário 24/7</span>
                    </li>
                  </ul>
                  <Button asChild className="w-full gradient-cta text-white font-bold hover:scale-105 transition-transform py-3 min-h-[48px] btn-hover shine">
                    <a href={checkoutLinkComplete}>
                      <span className="text-center leading-tight">
                        <span className="hidden sm:inline">QUERO O COMPLETO! 🚀</span>
                        <span className="sm:hidden">COMPLETO! 🚀</span>
                      </span>
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* BLOCO 9 - PREVIEW EM VÍDEO */}
        <section className="py-12 sm:py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 fade-in">Conheça tudo que te espera 📺</h2>
              <p className="text-lg sm:text-xl text-muted-foreground">
                Dê uma espiada no que vai receber após a compra!
              </p>
            </div>
            <Card className="bg-card border-border card-hover glass scale-in">
              <CardContent className="p-0">
                <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                  <iframe 
                    title="vimeo-player" 
                    src="https://player.vimeo.com/video/1109242069?h=01b310b6e2" 
                    width="100%" 
                    height="100%" 
                    frameBorder="0" 
                    referrerPolicy="strict-origin-when-cross-origin" 
                    allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"   
                    allowFullScreen
                    className="w-full h-full rounded-lg"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* BLOCO 10 - DIFERENCIAIS */}
        <section className="py-12 sm:py-16 px-4 bg-card/30">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-8 sm:mb-12 px-2 sm:px-0">
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold mb-4 reveal-text leading-tight">
                🔥 Somos os únicos que <span className="block sm:inline">possuem...</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <Card className="bg-primary/10 border-primary card-hover glass glow-primary slide-in-left">
                <CardHeader>
                  <CardTitle className="text-primary flex items-center gap-2 text-lg sm:text-xl">
                    <Database className="w-5 sm:w-6 h-5 sm:h-6 icon-bounce" />
                    Armazenamento Próprio no Google Drive
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="w-full h-48 sm:h-56 md:h-64 bg-muted rounded-lg mb-4 flex items-center justify-center overflow-hidden p-2">
                    <img 
                      src="/drive.png" 
                      alt="Google Drive Storage" 
                      className="rounded-lg w-full h-full object-contain hover:scale-105 transition-transform duration-500" 
                    />
                  </div>
                  <p className="text-base sm:text-lg font-semibold mb-2">Mais de 1.68TB de HQs e Mangás</p>
                  <p className="text-sm sm:text-base text-muted-foreground">
                    Infraestrutura própria garantindo velocidade e disponibilidade 24/7. Seus arquivos sempre
                    acessíveis, sem risco de links quebrados.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-secondary/10 border-secondary card-hover glass glow-secondary slide-in-right">
                <CardHeader>
                  <CardTitle className="text-secondary flex items-center gap-2 text-lg sm:text-xl">
                    <Lock className="w-5 sm:w-6 h-5 sm:h-6 icon-rotate" />
                    Pacote +18 Exclusivo do Brasil
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-base sm:text-lg font-semibold mb-2">Conteúdo adulto premium 🔞</p>
                  <p className="text-sm sm:text-base text-muted-foreground">
                    Coleção exclusiva que você não encontra em lugar nenhum. Conteúdo curado e organizado para
                    colecionadores exigentes.
                  </p>
                </CardContent>
              </Card>
            </div>
            <div className="text-center mt-8">
              <Badge className="bg-amber-500 text-primary-foreground text-xs sm:text-base md:text-lg px-3 sm:px-4 md:px-6 py-2 sm:py-2 max-w-xs sm:max-w-none mx-auto block sm:inline-block glow-primary pulse-glow">
                <span className="text-center leading-tight">
                  <span className="hidden sm:inline">Conteúdo exclusivo, premium e organizado</span>
                  <span className="sm:hidden">Exclusivo e Premium</span>
                </span>
              </Badge>
            </div>
          </div>
        </section>

        {/* BLOCO 11 - FAQ */}
        <section id="faq" className="py-8 sm:py-12 md:py-16 px-3 sm:px-4">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-6 sm:mb-8 md:mb-12 px-2 sm:px-0">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 fade-in">Perguntas Frequentes ❓</h2>
            </div>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="acesso" className="bg-card border-border rounded-lg px-4 sm:px-6 card-hover glass slide-in-left">
                <AccordionTrigger className="text-left text-sm sm:text-base">
                  Como funciona o acesso após a compra?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm sm:text-base">
                  Após a confirmação do pagamento, você recebe imediatamente por email o link do Google Drive com toda a
                  coleção organizada. O acesso é vitalício e você pode baixar quantas vezes quiser.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="garantia" className="bg-card border-border rounded-lg px-4 sm:px-6 card-hover glass fade-in">
                <AccordionTrigger className="text-left text-sm sm:text-base">
                  Existe garantia de satisfação?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm sm:text-base">
                  Sim! Oferecemos 7 dias de garantia incondicional. Se não ficar satisfeito, devolvemos 100% do seu
                  dinheiro sem perguntas.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="pagamento" className="bg-card border-border rounded-lg px-4 sm:px-6 card-hover glass fade-in">
                <AccordionTrigger className="text-left text-sm sm:text-base">
                  Quais formas de pagamento aceitas?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm sm:text-base">
                  Aceitamos cartão de débito e PIX. O pagamento é processado de forma segura
                  através do nosso Checkout.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="suporte" className="bg-card border-border rounded-lg px-4 sm:px-6 card-hover glass slide-in-right">
                <AccordionTrigger className="text-left text-sm sm:text-base">Como funciona o suporte?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm sm:text-base">
                  Temos uma equipe dedicada disponível 24/7 via WhatsApp e email. Clientes do plano completo têm suporte
                  prioritário com resposta em até 1 hora.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* BLOCO 12 - RODAPÉ */}
        <footer className="py-6 sm:py-8 md:py-12 px-3 sm:px-4 bg-card border-t border-border glass">
          <div className="container mx-auto max-w-6xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-4 sm:mb-6 md:mb-8">
              <div>
                <h3 className="font-semibold mb-4 text-base sm:text-lg">Suporte</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                  <li>📧 suporte@colecaodigital.com</li>
                  <li>🕐 Atendimento 24/7</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4 text-base sm:text-lg">Informações Legais</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Política de Privacidade
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Termos de Uso
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Política de Reembolso
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4 text-base sm:text-lg">Empresa</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                  <li>Coleção Digital Premium LTDA</li>
                  <li>São Paulo - SP, Brasil</li>
                </ul>
              </div>
            </div>
            <div className="text-center pt-6 sm:pt-8 border-t border-border">
              <p className="text-xs sm:text-sm text-muted-foreground">
                © 2022 Coleção Digital Premium. Todos os direitos reservados.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
