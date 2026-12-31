# Cachaça Celeiro Velho — Landing Page

Landing page animada em português (pt-BR) para a **Cachaça Celeiro Velho**, cachaçaria artesanal do Sítio Nossa Senhora do Rosário, em Piacatu-SP ([`@celeiro_velho`](https://www.instagram.com/celeiro_velho/)).

## Como rodar

```bash
npm install
npm run dev      # ambiente de desenvolvimento em http://localhost:5173
npm run build    # checagem TypeScript (tsc --noEmit) + build de produção em dist/
npm run preview  # pré-visualização do build de produção
```

Para regenerar as imagens otimizadas de `public/images/` a partir de `logotipo.jpg`, `cachaças.png` e das fotos em `source-assets/` (requer `sharp`):

```bash
npm run images
```

## Stack

- **Vite + React 19 + TypeScript**
- **`motion` (`motion/react`)**: animações de entrada, microinterações, parallax suave, `AnimatePresence` e suporte a `useReducedMotion`.
- **`lucide-react`**: ícones de interface (o ícone do Instagram é um SVG próprio em `src/components/Illustrations.tsx`, pois a versão atual do `lucide-react` removeu marcas).
- **`sharp`** (script opcional `npm run images`): tratamento do logotipo e compressão WebP.
- Tipografia: **Fraunces** (títulos), **DM Sans** (texto) e **Caveat** (notas manuscritas) via Google Fonts.

## Estrutura

- `src/data/content.ts` — perfis sensoriais dos 5 sabores (Tradicional, Canelinha, Cabreúva, Umburana e Jequitibá), fotos oficiais, legendas/citações públicas do Instagram, perguntas frequentes e links (`INSTAGRAM_PROFILE` e `INSTAGRAM_DM`).
- `src/components/` — seções da página, ilustrações SVG autorais (`BottleArt.tsx` usa o logotipo real no rótulo ilustrado), modais acessíveis (`Modals.tsx`) e cabeçalho (`Header.tsx`).
- `src/styles/` — CSS modular importado por `src/index.css` (`base`, `header-hero`, `flavors`, `origin-process`, `trio`, `gallery-faq`, `footer-modals`, `responsive`).

## Pedidos e dados reais

- **Sem backend e sem pagamento no site:** o visitante monta um trio de 3 garrafas de 500 ml (ou usa uma sugestão pronta), e o site monta uma mensagem pronta, copia para a área de transferência e abre o direct do Instagram (`https://ig.me/m/celeiro_velho`). Valores, disponibilidade de lote e entrega são combinados diretamente com a marca.
- **Conteúdo fiel às fontes públicas:** não foram inventados preços, telefone/WhatsApp, teor alcoólico numérico, tempo de envelhecimento, prêmios ou números de produção.
- **Responsabilidade:** avisos "Venda proibida para menores de 18 anos" e "Beba com moderação. Não dirija." no rodapé. Sem age gate bloqueante.
