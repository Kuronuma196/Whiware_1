# Proposta de Redesign UI/UX — GarageSnaps

## 1) Direção criativa

Objetivo: transformar o wireframe em uma landing page premium, confiável e altamente conversiva, sem adicionar novas funcionalidades (apenas refinamento visual e de experiência).

**Conceito visual:**
- Minimalista com contraste forte.
- Sensação de produto “high-end” para casa/imóveis.
- Mistura de fundo claro com blocos escuros para destacar CTAs.
- Uso de imagens reais de garagens organizadas e acabamento profissional.

---

## 2) Paleta de cores (acessível e moderna)

### Cores principais
- **Brand / Primária:** `#111111` (Preto premium)
- **Brand / Secundária:** `#FFFFFF` (Branco)
- **Acento:** `#2563EB` (Azul confiança)
- **Acento hover:** `#1D4ED8`
- **Sucesso/Confirmação:** `#16A34A`

### Neutros de suporte
- **Background:** `#F8FAFC`
- **Surface:** `#FFFFFF`
- **Surface-alt:** `#F1F5F9`
- **Border:** `#E2E8F0`
- **Texto principal:** `#0F172A`
- **Texto secundário:** `#475569`
- **Texto sutil:** `#94A3B8`

### Gradiente opcional (hero)
- `linear-gradient(135deg, #111111 0%, #1F2937 50%, #2563EB 100%)`

---

## 3) Tipografia

Sugestão:
- **Títulos:** `Poppins` (600/700)
- **Corpo:** `Inter` (400/500)

Escala:
- H1: 56/64, semibold
- H2: 40/48, semibold
- H3: 28/36, semibold
- Body-lg: 18/30
- Body: 16/26
- Caption: 14/22

---

## 4) Estrutura visual por seção

## Header
- Fundo branco com sombra leve (`0 4px 20px rgba(15,23,42,.06)`).
- Logo à esquerda com área de respiro maior.
- Menu simples no centro.
- CTA principal (preto) + CTA secundário (outline).

## Hero
- Layout 2 colunas (texto + imagem real).
- Headline com quebra clara e foco no benefício.
- Subheadline curta e objetiva.
- CTA primário grande.
- Card flutuante com trust signals (5 estrelas + número de projetos).

**Imagem sugerida:** garagem moderna com iluminação quente e piso epóxi, composição limpa.

## Faixa de benefícios rápidos (ícones)
- 4 ícones circulares com microcopy.
- Fundo `Surface-alt` para separar visualmente do hero.

## “Choose Your Path” (cards comparativos)
- Cards com canto 16px, borda suave e sombra sutil.
- Card recomendado com destaque em badge azul “Most Popular”.
- Lista com ícones de check verdes.
- CTA de cada card com largura total.

## “What You Get”
- 3 cards horizontais com ilustração/ícone minimalista.
- Títulos curtos e descrições de até 2 linhas.

## “See It In Action” (galeria)
- Grid 3x2 com imagens reais (before/after alternadas).
- Hover com zoom leve (1.03) + overlay escuro + label.

## “Optional QR”
- Cards simples com ícones lineares.
- Fundo branco e espaçamento generoso.

## “Holiday Best Sellers”
- Cards de produto com:
  - selo (“Best Value”, “Top Seller”)
  - foto real recortada
  - preço com tipografia forte
  - botão preto (principal)

## Bloco escuro “Realtor Beta Program”
- Fundo escuro com gradiente radial discreto.
- Conteúdo centralizado.
- Checklist em coluna com ícones de confirmação.
- Botão branco para alto contraste.

## “How It Works”
- Timeline 3 passos com círculos numerados.
- Linha de conexão entre etapas no desktop.

## Depoimentos
- Cards com avatar real, nome, rating e comentário curto.
- Garantir contraste e espaço interno.

## FAQ
- Accordion com área clicável ampla.
- Estado aberto com fundo `Surface-alt`.

## CTA final + Footer
- CTA final em bloco escuro.
- Footer com colunas claras, ícones sociais e links institucionais.

---

## 5) Direção de imagens

Use um banco consistente (mesma temperatura de cor e estilo). Priorizar:
- Garagens organizadas, residências de padrão médio-alto.
- Antes/depois reais com enquadramento semelhante.
- Pessoas discretas (quando houver), foco no ambiente.
- Luz natural + reforço de iluminação artificial quente.

Proporção recomendada:
- Hero: 4:3
- Cards produto: 1:1
- Galeria: 16:10
- Depoimentos (avatar): 1:1

---

## 6) Design tokens (pronto para implementação)

```css
:root {
  --color-primary: #111111;
  --color-secondary: #FFFFFF;
  --color-accent: #2563EB;
  --color-accent-hover: #1D4ED8;
  --color-success: #16A34A;

  --color-bg: #F8FAFC;
  --color-surface: #FFFFFF;
  --color-surface-alt: #F1F5F9;
  --color-border: #E2E8F0;
  --color-text: #0F172A;
  --color-text-muted: #475569;
  --color-text-subtle: #94A3B8;

  --radius-sm: 10px;
  --radius-md: 16px;
  --radius-lg: 24px;

  --shadow-sm: 0 2px 10px rgba(15, 23, 42, 0.06);
  --shadow-md: 0 8px 30px rgba(15, 23, 42, 0.10);

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 48px;
  --space-8: 64px;
}
```

---

## 7) Microinterações (sem alterar funcionalidades)

- Hover em botões: transição 180ms + leve elevação.
- Hover em cards: sombra média e borda com `accent` em 20% de opacidade.
- Scroll reveal suave (fade + translateY 12px, 240ms).
- Focus visível em todos os elementos interativos (`outline: 2px solid #2563EB`).

---

## 8) Checklist de qualidade UI/UX

- Contraste AA em todos os textos.
- Hierarquia tipográfica consistente.
- Espaçamento baseado em escala (8pt).
- Componentes com estados (default/hover/focus/disabled).
- Consistência de raio, sombra e borda.
- Arquivo organizado por seções + componentes reutilizáveis.

---

## 9) Entregável recomendado no Figma

Páginas:
1. `00_Foundations` (cores, tipografia, grid, spacing)
2. `01_Components` (botões, cards, accordion, navbar)
3. `02_LandingPage_HighFidelity` (versões desktop e mobile)
4. `03_Assets_Images` (imagens selecionadas e observações)

Com isso, o wireframe evolui para uma UI profissional, coerente com branding premium e pronta para handoff ao desenvolvimento.
