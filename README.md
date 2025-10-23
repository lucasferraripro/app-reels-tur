# TravelReels - SaaS para Agências de Viagem

Uma plataforma SaaS completa que permite agências de viagem criarem Reels profissionais em minutos, com templates do Canva, scripts persuasivos e voz IA.

## 🚀 Funcionalidades Principais

### 📱 Experiência Mobile-First
- Interface responsiva otimizada para dispositivos móveis
- Design moderno com cores da marca: azul (#2F95FF), coral (#FF6B6B), areia (#F4EBD9)
- Navegação intuitiva e fluida

### 🎬 Catálogo de Templates
- **+150 templates do Canva** organizados por categoria
- **Templates gratuitos**: 3 liberados para teste
- **Templates premium**: acesso completo com assinatura
- Filtros por destino, tema e duração
- Links diretos para edição no Canva

### ✍️ Gerador de Scripts IA
- Scripts personalizados baseados em destino, público e tom
- Estrutura persuasiva: gancho + descrição + CTA
- Legendas prontas para redes sociais
- Títulos otimizados para engajamento

### 🎙️ Gerador de Voz IA (TTS)
- Conversão de texto em áudio profissional
- Vozes naturais femininas e masculinas
- Download direto em MP3
- Integração com templates do Canva

### 📊 Quiz de Vendas Inteligente
- 5 perguntas estratégicas sobre o negócio
- Recomendações personalizadas de plano
- Análise do perfil da agência
- Sugestões de estratégias de crescimento

### 💳 Sistema de Assinatura
- **Plano Gratuito**: 7 dias + 3 templates + 3 áudios
- **Plano Pro**: R$29/mês - acesso ilimitado
- Pagamento via cartão ou PIX
- Cancelamento a qualquer momento

## 🛠️ Tecnologias Utilizadas

- **Frontend**: Next.js 15 + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 (mobile-first)
- **Icons**: Lucide React
- **Fonts**: Inter (principal) + Geist Sans/Mono
- **Componentes**: Radix UI (acessibilidade)

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── page.tsx          # Aplicação principal (SPA)
│   ├── layout.tsx        # Layout raiz
│   ├── globals.css       # Estilos globais
│   └── icon.svg          # Ícone do app
├── lib/
│   ├── types.ts          # Interfaces TypeScript
│   ├── data.ts           # Dados simulados (templates, scripts)
│   └── utils.ts          # Funções utilitárias (TTS, pagamento)
```

## 🎨 Design System

### Cores Principais
- **Azul**: `#2F95FF` - Botões primários, links
- **Coral**: `#FF6B6B` - CTAs, destaques
- **Areia**: `#F4EBD9` - Elementos secundários
- **Cinza**: `#F6F7FB` - Backgrounds

### Tipografia
- **Títulos**: font-bold, tamanhos responsivos
- **Corpo**: font-medium, Inter
- **Interface**: font-inter (padrão)

### Componentes
- **Cards**: rounded-2xl, shadow-lg, hover:shadow-2xl
- **Botões**: gradientes, hover:scale-105, rounded-xl
- **Inputs**: border focus:ring-2, rounded-xl

## 📱 Fluxo do Usuário

1. **Landing Page** → Apresenta benefícios e CTA "Teste Grátis"
2. **Cadastro/Login** → Autenticação simples por email
3. **Dashboard** → Catálogo com filtros e ações rápidas
4. **Template** → Visualização, edição Canva, geração de script/áudio
5. **Gerador** → Criação de scripts personalizados
6. **Quiz** → Descoberta do plano ideal
7. **Pagamento** → Assinatura Pro R$29/mês
8. **Perfil** → Gerenciamento da conta

## 🔧 Funcionalidades Técnicas

### Simulação de APIs
- **TTS**: Simula geração de áudio com delay realista
- **Pagamento**: Mock do processo de cobrança
- **Autenticação**: Sistema simplificado para demo

### Responsividade
- **Mobile**: Layout em coluna, menu hambúrguer
- **Tablet**: Grid 2 colunas, navegação expandida  
- **Desktop**: Grid 3 colunas, sidebar fixa

### Performance
- **Lazy Loading**: Imagens otimizadas
- **Caching**: Estados persistidos
- **Animations**: Transições suaves com Tailwind

## 📊 Modelo de Negócio

### Freemium
- **Gratuito**: 7 dias + 3 templates + 3 áudios
- **Limitações**: Acesso restrito a conteúdo premium

### Assinatura Pro (R$29/mês)
- ✅ +150 templates premium
- ✅ Scripts ilimitados
- ✅ Voz IA ilimitada
- ✅ Suporte prioritário
- ✅ Novos templates semanais

### Upsells Futuros
- Packs temáticos (Nordeste, Europa, Luxo)
- Consultoria personalizada
- White-label para grandes agências

## 🚀 Como Executar

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build
```

## 📈 Métricas de Sucesso

- **Conversão**: Taxa de upgrade gratuito → Pro
- **Engajamento**: Templates utilizados por usuário
- **Retenção**: Renovação mensal da assinatura
- **Satisfação**: NPS e feedback dos usuários

## 🎯 Próximos Passos

1. **Integração Real**: APIs de TTS (ElevenLabs, Google)
2. **Pagamentos**: Stripe/PagSeguro para cobrança
3. **Analytics**: Tracking de eventos e conversões
4. **Admin Panel**: Gestão de templates e usuários
5. **Mobile App**: React Native/Expo para iOS/Android

---

**TravelReels** - Transformando agências de viagem em máquinas de conteúdo viral! 🌍✈️