# 🎬 POC Remotion — Motion Assets

> Prova de conceito para geração programática de vídeos de aula usando **Remotion + React + TypeScript**.

---

## O que é isso?

Remotion é uma biblioteca que permite criar vídeos usando React. Em vez de editar timeline em software de edição, você escreve componentes React e eles são renderizados frame a frame em Chromium — gerando arquivos `.mp4` de alta qualidade.

Este POC foi criado para validar a viabilidade de gerar **motion assets** (intros, lower thirds, slides animados) para o curso de IA da HNK × Squadfy, diretamente via código.

### Resultado da validação

| Métrica | Estimativa | Real |
|---|---|---|
| Setup + pesquisa | 1h | ~30min |
| Intro animado | 3h | ~20min |
| Lower third | 2h | ~15min |
| Ajustes e revisão | 2h | ~15min |
| **Total** | **8h** | **~1.5h ✅** |

**Veredicto: GO** — Remotion é viável. Setup simples, render rápido (~2-5s por vídeo) e estrutura altamente reutilizável.

---

## Composições disponíveis

### `MiniCourseIA` — 44s
Mini curso animado de Inteligência Artificial com 5 aulas + cover + outro. Layout em duas colunas com gradient orbs, spring physics e paleta de cores por aula.

| Cena | Duração | Conteúdo |
|---|---|---|
| Cover | 5s | Título + pills das 5 aulas |
| Aula 01 | 8s | O que é Inteligência Artificial? |
| Aula 02 | 8s | Machine Learning |
| Aula 03 | 8s | Redes Neurais & Deep Learning |
| Aula 04 | 8s | LLMs e Modelos de Linguagem |
| Aula 05 | 8s | Prompt Engineering |
| Outro | 5s | "Curso Concluído!" + recap |

### `Intro` — 5s
Animação de abertura com os logos HNK e Squadfy. Spring + slide animado.

### `LowerThird` — 10s
Legenda inferior reutilizável. Aceita props `title` e `subtitle`. Entrada animada com spring + fade out.

---

## Como usar

### Pré-requisitos

- Node.js 18+
- npm

### Instalação

```bash
npm install
```

### Visualizar no Studio

```bash
npm start
```

Abre o Remotion Studio em `http://localhost:3000` com hot reload — edite um componente e a prévia atualiza instantaneamente.

### Renderizar um vídeo

```bash
# Renderizar a composição do mini curso
npx remotion render src/index.tsx MiniCourseIA out/mini-curso-ia.mp4

# Renderizar o intro
npx remotion render src/index.tsx Intro out/intro.mp4

# Renderizar um lower third com prop customizada
npx remotion render src/index.tsx LowerThird out/lower-third.mp4 \
  --props='{"title":"Aula 2 — Machine Learning"}'
```

---

## Como criar uma nova composição

**1. Duplique um arquivo existente**
```bash
cp src/compositions/LowerThird.tsx src/compositions/MinhaComposicao.tsx
```

**2. Edite o componente** em `src/compositions/MinhaComposicao.tsx`

**3. Registre em `src/Root.tsx`**
```tsx
import { MinhaComposicao } from "./compositions/MinhaComposicao";

<Composition
  id="MinhaComposicao"
  component={MinhaComposicao}
  durationInFrames={300}   // 300 frames = 10s a 30fps
  fps={30}
  width={1920}
  height={1080}
/>
```

**4. Visualize no Studio e renderize**
```bash
npm start
npx remotion render src/index.tsx MinhaComposicao out/minha-composicao.mp4
```

---

## Estrutura do projeto

```
src/
├── index.tsx              # Entry point (registerRoot)
├── Root.tsx               # Registro de todas as composições
└── compositions/
    ├── MiniCourseIA.tsx   # Mini curso de IA (5 aulas animadas)
    ├── Intro.tsx          # Abertura HNK × Squadfy
    └── LowerThird.tsx     # Legenda inferior reutilizável
```

---

## Próximos passos

- [ ] Receber assets de identidade (logos, paleta, tipografia) com Gabriel
- [ ] Substituir placeholders visuais pela identidade real
- [ ] Re-renderizar e enviar para validação visual
- [ ] Avaliar integração com pipeline de produção do curso

---

<div align="center">
  <sub>Squadfy × HNK — 2026</sub>
</div>
