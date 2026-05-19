# Creative Brief — Quiz Comunicação de Elite (Hélia)
> Documento único para geração de imagens no ChatGPT Image, identidade visual, design system e tom de voz.
> Copie e cole este arquivo inteiro no ChatGPT antes de pedir cada imagem.

---

## 1. CONTEXTO DO PROJETO

### O que é
Funil de quiz diagnóstico digital para a fonoaudióloga e mentora de comunicação **Hélia**. O usuário responde 16–19 perguntas baseadas no framework SPIN (Situação → Problema → Implicação → Need-Payoff) e recebe um diagnóstico personalizado do seu "perfil de comunicador", seguido de uma página de vendas para o programa **Posicionamento de Elite**.

### Quem é Hélia
- Fonoaudióloga (CRFa) e mentora de comunicação corporativa
- Especialidade: transformar voz, postura e presença de **líderes, professores e especialistas** em ferramentas de autoridade real
- Metodologia exclusiva que cruza fonoaudiologia, visagismo e psicologia arquetípica
- Tom: sofisticado, empático, direto — como uma mentora sênior que te diz verdades que outros evitam
- Não é coach motivacional. É técnica e estratégica.

### Público-alvo
- Profissionais brasileiros entre **30 e 52 anos**
- Líderes corporativos, especialistas (advogados, médicos, consultores), professores universitários, profissionais em transição de carreira
- Já têm competência técnica, mas sentem que sua **imagem não reflete seu currículo**
- Dor central: "Sou bom no que faço, mas ninguém percebe da forma que deveria"
- Ambição: ser reconhecido como referência, cobrar mais, liderar com autoridade

### Os 4 Perfis de Diagnóstico
| ID | Nome | Dor central |
|----|------|-------------|
| `comunicador_invisivel` | O Comunicador Invisível | Conteúdo excelente, entrega sem autoridade — passa despercebido |
| `tecnico_ninguem_ouve` | O Técnico Que Ninguém Ouve | Presença vocal fraca, voz não acompanha a senioridade técnica |
| `voz_desgasta` | A Voz Que Desgasta | Desgaste físico vocal — urgência técnica e de saúde |
| `lider_formacao` | O Líder Em Formação | Alto potencial, método faltante para traduzir em autoridade |

---

## 2. IDENTIDADE VISUAL

### Paleta de Cores

| Token | Hex | Uso |
|-------|-----|-----|
| **Primary** | `#3b1a52` | Roxo/ameixa profundo — cor dominante. Headlines, botões principais, UI |
| **Secondary** | `#c69c6d` | Dourado âmbar quente — cor de acento. CTAs, destaques, progresso |
| **Surface** | `#f9f6fa` | Lavanda quase branco — fundo de páginas |
| **Surface Container** | `#f5f0f7` | Lavanda levemente mais saturado — fundo de cards |
| **Surface Container High** | `#efe9f1` | Lavanda visível — cards elevados |
| **On Surface** | `#3b1a52` | Texto principal (mesmo roxo, garante harmonia) |
| **On Surface Variant** | `rgba(59,26,82,0.7)` | Texto secundário, legendas |

**Gradiente de marca:** `linear-gradient(160deg, #120620 0%, #2d1248 40%, #4a1d6e 75%, #5f2580 100%)`
Usado nas telas de transição SPIN — roxo muito escuro quase preto para violeta profundo.

### Personalidade Visual
- **Sofisticado sem ser frio.** Pensa em editorial de moda de negócios + consultório de alto padrão.
- **Feminino sem ser delicado.** Autoridade, não gentileza. Poder, não fragilidade.
- **Premium sem ostentação.** Sem dourado berrante ou excesso de brilhos. O dourado `#c69c6d` é amadeirado, envelhecido, não metálico.
- **Psicológico.** As imagens devem evocar introspecção, revelação, transformação — não celebração superficial.

### Tipografia
| Família | Uso | Característica |
|---------|-----|----------------|
| **Playfair Display** | Headlines, citações, nomes | Serifada clássica, editorial, elegante |
| **Inter** | UI, labels, legendas, botões | Humanista moderna, limpeza máxima |

**Pesos usados:** Playfair 400 (italic para citações), 600 (títulos), 700 (bold destaques). Inter 400, 500, 600, 700.

### Elementos Gráficos Recorrentes
- Linhas ornamentais finas (1px, cor primária ou secundária)
- Coroa minimalista como ícone da logo
- Bordas arredondadas generosas (`border-radius: 16–24px`)
- Sombras suaves (`shadow-primary/10`, `shadow-secondary/15`)
- Gradientes sempre verticais de baixo para cima nos cards de foto (escurece a base para o texto sobreposto ser legível)

---

## 3. DESIGN SYSTEM (Componentes do Quiz)

### Cards de Foto (onde as imagens serão usadas)
- **Proporção:** 3:4 (retrato/portrait) — aproximadamente `185 × 246px` na tela
- **Overlay:** gradiente `from-black/70 via-black/20 to-transparent` do fundo para cima, cobrindo a metade inferior
- **Texto sobreposto:** label em branco, `font-headline`, `text-[13px]` bold + subtext `text-white/80` em `text-[10px]`
- **Borda ao redor:** `border-2 border-outline-variant` (roxo 8% opacidade), espessura 2px, rounded-2xl
- **Estado selecionado:** borda `border-secondary` (dourado), overlay azul-roxo `from-primary/90 via-primary/40`

### Implicação para as fotos
As imagens precisam funcionar com **texto legível sobre a parte inferior**. Portanto:
- O sujeito principal deve estar na **metade superior** da imagem
- A **metade inferior** pode ser mais escura/desfocada naturalmente — o overlay fará o resto
- Fundos simples ou com bokeh funcionam melhor que ambientes muito detalhados na parte de baixo

---

## 4. TOM DE VOZ

### Como Hélia fala
- **Direta e precisa.** Ela não fica "em torno do assunto". Vai direto ao ponto doloroso.
- **Empática mas sem paternalismos.** Ela entende a dor, mas não fica consolando — oferece diagnóstico e solução.
- **Técnica com acessibilidade.** Usa termos de fonoaudiologia mas sempre explica no contexto.
- **Provocadora (do bom jeito).** Faz o usuário se reconhecer e sentir urgência — não por medo, mas por clareza.

### Vocabulário de marca
**Usa:** autoridade, presença, posicionamento, arquétipo, elite, imagem, voz, diagnóstico, transformação, respeito, reconhecimento, currículo, entrega, ruído, custo, investimento.

**Evita:** motivação, sonho, energia, vibração, missão de vida, propósito (termos de coaching genérico), empoderamento no sentido vazio.

### Frases-chave do projeto
- *"Sua comunicação transmite a sua real competência ou te faz parecer 'júnior'?"*
- *"Todo ruído tem um preço."*
- *"O problema não é o que você sabe — é o que as pessoas percebem."*
- *"Posicionamento de Elite não se improvisa. Tem método."*

---

## 5. GUIA DE IMAGENS

### Estilo Fotográfico Geral (Base para todos os prompts)

Aplique este bloco base em **todas as imagens**:

```
Style: cinematic editorial photography, Brazilian professional context, 
dramatic chiaroscuro lighting, warm amber and deep purple tones, 
shallow depth of field with creamy bokeh, 4K ultra-sharp subject, 
no text, no watermarks, aspect ratio 3:4 portrait orientation,
premium look, psychological depth, not generic stock photo
```

### Paleta Fotográfica
- **Tons quentes:** âmbar, dourado suave, caramelo — vindos de luz natural filtrada ou luminárias elegantes
- **Tons frios:** roxo profundo, violeta, ameixa — em sombras, fundos, ambientes
- **Contraste:** alto o suficiente para drama, mas não agressivo
- **Saturação:** moderada — cores ricas mas não artificiais

### Ambiente Típico
Escritórios executivos de alto padrão, bibliotecas com livros encadernados, salas de reunião com vidro e madeira escura, palcos com iluminação dramática, estúdios com ring light, ambientes corporativos brasileiros contemporâneos.

---

## 6. IMAGENS PARA CRIAR — Prompts Completos

> **Instrução para o ChatGPT Image:** Para cada seção abaixo, gere a imagem usando o prompt fornecido. Salve com o nome de arquivo indicado em `public/quiz-images/`.

---

### BLOCO A — Papéis Profissionais (4 imagens)

---

#### A1 · `role-lideranca.jpg`
**Card:** "Liderança / Gestão"
**Contexto:** Aparece no card da pergunta "Qual é o seu papel profissional?"

**Prompt:**
```
Cinematic editorial photography of a confident Brazilian professional in their 40s 
leading a high-stakes boardroom meeting. Seen from a low angle, commanding presence, 
wearing tailored dark suit. Conference room with floor-to-ceiling windows, city skyline 
blurred in the background. Dramatic side lighting with warm amber tones from left, 
deep purple-blue shadows. The person is standing while others are seated around the table. 
Sharp focus on the leader's face and posture, bokeh on the background. 
4K, premium corporate aesthetic, no text, portrait 3:4 ratio.
```

---

#### A2 · `role-aulas.jpg`
**Card:** "Aulas / Palestras"
**Contexto:** Para professores, palestrantes, treinadores

**Prompt:**
```
Cinematic editorial photography of a charismatic Brazilian educator/speaker in their late 30s 
on stage or at the front of a university lecture hall. Dynamic gesture with one hand raised, 
engaged expression, mid-motion. Dramatic spotlight from above creating warm golden light on 
the speaker's face and shoulders, audience silhouettes barely visible in dark background. 
Deep purple-to-black background. High contrast, theatrical lighting. 
Professional attire, confident and passionate body language. 
4K, no text, portrait 3:4 ratio.
```

---

#### A3 · `role-especialista.jpg`
**Card:** "Especialista / Profissional Liberal"
**Contexto:** Para advogados, médicos, consultores, alta classe profissional

**Prompt:**
```
Cinematic editorial photography of a sophisticated Brazilian professional specialist 
(lawyer or consultant aesthetic) in their 40s in a refined private office. 
Surrounded by leather-bound books, dark wood shelves, warm desk lamp casting amber glow. 
Sitting slightly forward, hands clasped, intelligent eyes looking directly at camera 
with composed authority. Background beautifully defocused (bokeh). 
Deep plum and amber color palette. Expensive watch visible subtly. 
4K, no text, portrait 3:4 ratio.
```

---

#### A4 · `role-carreira.jpg`
**Card:** "Carreira em Crescimento"
**Contexto:** Para profissionais buscando promoção, transição ou recolocação

**Prompt:**
```
Cinematic editorial photography of a sharp Brazilian professional in their early 30s 
walking with purpose through a modern corporate lobby or city street. 
Slight motion blur on background suggesting momentum and ambition. 
Modern glass-and-steel architecture. Professional business casual attire. 
Warm golden-hour light hitting from the side, cool blue shadows from windows. 
Confident forward-moving posture, looking ahead not at camera. 
Aspirational, dynamic energy. 4K, no text, portrait 3:4 ratio.
```

---

### BLOCO B — Rótulos de Imagem (4 imagens)

---

#### B1 · `label-invisivel.jpg`
**Card:** "O(a) Invisível"
**Contexto:** Profissional tecnicamente excelente que passa despercebido

**Prompt:**
```
Cinematic editorial photography of a group professional meeting scene. 
In the foreground, slightly out of focus or in shadow, a Brazilian professional 
in their 30s-40s sits or stands quietly. In the background, sharp and well-lit, 
colleagues are engaged in energetic conversation, one of them getting credit or attention. 
The main subject's expression shows quiet competence mixed with resignation. 
Deep purple and blue tones, moody atmospheric lighting. 
Metaphor of invisibility — present but unseen. 4K, no text, portrait 3:4 ratio.
```

---

#### B2 · `label-bonzinho.jpg`
**Card:** "O(a) Bonzinho(a)"
**Contexto:** Empático e acessível, mas sem autoridade ou respeito

**Prompt:**
```
Cinematic editorial photography of a Brazilian professional in their 30s-40s 
with an overly accommodating, slightly passive expression — smiling warmly 
but body language slightly closed, shoulders slightly rounded. 
In a meeting or office setting, surrounded by colleagues who seem not to take 
them fully seriously. Soft, approachable lighting — less dramatic than power poses, 
more diffused and warm. The image should feel "nice but not quite respected." 
Amber-warm tones, comfortable but not commanding environment. 
4K, no text, portrait 3:4 ratio.
```

---

#### B3 · `label-agressivo.jpg`
**Card:** "O(a) Agressivo(a)"
**Contexto:** Transmite dureza excessiva, parece inacessível ou arrogante

**Prompt:**
```
Cinematic editorial photography of a Brazilian professional in a tense professional 
interaction. The main subject leans slightly forward across a table, intense direct 
eye contact, jaw set, body language creating distance. Another person in background 
slightly leans back defensively. Harsh dramatic side lighting, hard shadows, 
cooler color temperature with deep contrast. The energy is professional but uncomfortable — 
too much force, not enough connection. Dark corporate environment. 
4K, no text, portrait 3:4 ratio.
```

---

#### B4 · `label-fraude.jpg`
**Card:** "A Fraude"
**Contexto:** Síndrome do impostor — transmite insegurança, parece estar fingindo

**Prompt:**
```
Cinematic editorial photography of a Brazilian professional in their 30s-40s 
standing in a corridor or before an important door, seen in a reflective glass surface 
or mirror — the reflection slightly different from reality, suggesting inner doubt. 
Expression: composed on the outside, uncertain in the eyes. Adjusting collar or jacket 
as if preparing for a performance they feel unequal to. Dramatic moody lighting, 
deep purple and shadow-heavy atmosphere. Psychological depth, introspective tension. 
4K, no text, portrait 3:4 ratio.
```

---

### BLOCO C — Custos e Perdas (4 imagens)

---

#### C1 · `perda-oportunidade.jpg`
**Card:** "Oportunidades Perdidas"
**Contexto:** Pessoas menos qualificadas ganhando destaque, promoções ou clientes

**Prompt:**
```
Cinematic editorial photography: an empty chair at a prestigious conference table 
or executive desk, lit dramatically with warm golden light. In the blurred background, 
colleagues are celebrating — champagne, handshakes, promotions — while the chair 
(symbolizing the viewer) is vacant. The scene implies someone missed the moment. 
Deep purple walls or window reflections, luxurious corporate setting. 
Melancholic but not melodramatic tone. 4K, no text, portrait 3:4 ratio.
```

---

#### C2 · `perda-financeira.jpg`
**Card:** "Estagnação Financeira"
**Contexto:** Vergonha de cobrar mais caro — ganha menos do que merece

**Prompt:**
```
Cinematic editorial photography: close-up of elegant hands, possibly holding 
a luxury business card or pen above a desk, but hesitating — frozen mid-motion. 
Background: blurred price sheet or contract visible. Expression of internal conflict 
if face is included. The metaphor is hesitation at the moment of claiming full value. 
Warm amber desk lamp lighting, dark sophisticated background. 
No obvious "money" clichés — subtle, psychological, premium aesthetic. 
4K, no text, portrait 3:4 ratio.
```

---

#### C3 · `perda-retrabalho.jpg`
**Card:** "Retrabalho e Estresse"
**Contexto:** Ninguém entende de primeira — ruídos na equipe e desgaste diário

**Prompt:**
```
Cinematic editorial photography of a Brazilian professional at a cluttered executive desk, 
late at night or in dim lighting. Multiple monitors or papers with the same content 
reworked. Posture shows exhaustion — leaning on hand or rubbing temples. 
The environment is orderly-professional but the energy is draining. 
Warm amber monitor glow contrasting with cool blue ambient. 
Atmosphere of competent-but-exhausted. 4K, no text, portrait 3:4 ratio.
```

---

#### C4 · `perda-saude.jpg`
**Card:** "Risco de Saúde Vocal"
**Contexto:** Desgaste da voz ameaçando a capacidade de trabalhar

**Prompt:**
```
Cinematic editorial photography: a Brazilian professional speaker or educator, 
hand gently touching their throat, expression showing discomfort or strain. 
The setting suggests they just finished speaking — near a microphone stand, 
glass of water on the podium, audience chairs visible and empty behind them. 
Warm dramatic single spotlight from above, theatrical and melancholic atmosphere. 
The image communicates vocal fragility as a professional vulnerability. 
Deep purple and amber tones. 4K, no text, portrait 3:4 ratio.
```

---

### BLOCO D — Arquétipos de Elite (4 imagens)

---

#### D1 · `arquetipo-comando.jpg`
**Card:** "Presença de Comando"
**Contexto:** Entra na sala e transmite respeito imediato — voz grave, postura inabalável

**Prompt:**
```
Cinematic editorial photography of a commanding Brazilian professional in their 40s-50s 
entering a high-level boardroom. Seen from inside the room looking toward the entrance — 
the figure is backlit dramatically, silhouette powerful, people at the table turning 
to look in response. Military-executive posture: chest open, chin level, absolute stillness. 
Dramatic backlighting creates a halo effect. Deep contrast, purple-black shadows, 
gold rim light outlining the subject. The image radiates quiet authority. 
4K, no text, portrait 3:4 ratio.
```

---

#### D2 · `arquetipo-inspirador.jpg`
**Card:** "O(a) Inspirador(a)"
**Contexto:** Fala hipnótica que cativa e engaja qualquer plateia

**Prompt:**
```
Cinematic editorial photography of a Brazilian speaker mid-performance on a stage, 
theatrical spotlight from above bathing them in warm golden light. Both arms slightly 
extended, expression transcendent and passionate — face showing genuine conviction. 
Dark auditorium background with faint audience silhouettes turned upward toward the speaker. 
The image feels like a concert or TED-style talk. Deep purple-to-black background, 
single warm amber spotlight. Inspirational, magnetic, almost sacred energy. 
4K, no text, portrait 3:4 ratio.
```

---

#### D3 · `arquetipo-digital.jpg`
**Card:** "Autoridade Digital"
**Contexto:** Naturalidade para gravar, autenticidade que atrai clientes premium

**Prompt:**
```
Cinematic editorial photography of a stylish Brazilian content creator or digital expert 
in their 30s-40s in a beautifully designed home studio or editorial space. 
Ring light creates warm catchlights in eyes, professional microphone or camera setup visible. 
The subject looks natural and confident directly at camera — not performing, just being. 
Modern, curated background: bookshelves, plants, warm tones. 
The energy is authentic authority — "this person knows exactly what they're doing." 
Warm amber and plum tones. 4K, no text, portrait 3:4 ratio.
```

---

#### D4 · `arquetipo-sabio.jpg`
**Card:** "O(a) Sábio(a) Acessível"
**Contexto:** Imagem sofisticada que ancora alto valor sem parecer arrogante

**Prompt:**
```
Cinematic editorial photography of a distinguished Brazilian intellectual in their 40s-50s 
in a refined private library or executive study. Warm leather armchair, walls of 
leather-bound books slightly defocused behind. The subject is relaxed but composed — 
perhaps looking slightly off-camera thoughtfully, or directly at camera with quiet warmth. 
Expression: intelligent, generous, deeply knowledgeable. The energy is "I know things 
that can change your life, and I'll share them openly." 
Warm amber desk lamp glow, plum-shadow walls. Distinguished, sophisticated, warm authority. 
4K, no text, portrait 3:4 ratio.
```

---

## 7. ESPECIFICAÇÕES TÉCNICAS DAS IMAGENS

### Formato e Resolução
| Parâmetro | Valor |
|-----------|-------|
| Proporção | **3:4** (retrato/portrait) |
| Resolução mínima | **1080 × 1440px** |
| Formato de saída | **JPG** (qualidade 90%) |
| Nomeação | conforme indicado em cada prompt |

### Onde salvar
```
Quiz Comunicação De Elite/
└── public/
    └── quiz-images/
        ├── role-lideranca.jpg
        ├── role-aulas.jpg
        ├── role-especialista.jpg
        ├── role-carreira.jpg
        ├── label-invisivel.jpg
        ├── label-bonzinho.jpg
        ├── label-agressivo.jpg
        ├── label-fraude.jpg
        ├── perda-oportunidade.jpg
        ├── perda-financeira.jpg
        ├── perda-retrabalho.jpg
        ├── perda-saude.jpg
        ├── arquetipo-comando.jpg
        ├── arquetipo-inspirador.jpg
        ├── arquetipo-digital.jpg
        └── arquetipo-sabio.jpg
```

### Como usar no ChatGPT Image
1. Abra uma nova conversa no ChatGPT com acesso à geração de imagens (GPT-4o ou DALL-E 3)
2. Cole este documento completo como primeira mensagem: *"Este é o brief criativo do meu projeto. Use-o como referência para todas as imagens que vou pedir."*
3. Para cada imagem, envie apenas: *"Gere a imagem [NOME] usando o prompt da seção [CÓDIGO]."* — ex: *"Gere role-lideranca.jpg usando o prompt da seção A1."*
4. Se o resultado não corresponder ao estilo, reforce: *"Mantenha o estilo editorial cinematic com paleta roxo-âmbar e proporção 3:4 portrait."*
5. Baixe cada imagem e salve com o nome exato indicado em `public/quiz-images/`

### Checklist de qualidade por imagem
- [ ] Proporção 3:4 (retrato)
- [ ] Metade inferior mais escura/desfocada (para o overlay de texto)
- [ ] Sem texto ou marcas d'água
- [ ] Paleta coerente (roxo-âmbar, não cores genéricas)
- [ ] Sujeito claramente legível mesmo em miniatura 185×246px
- [ ] Não parece foto de banco de imagens genérica
- [ ] Transmite o conceito emocional do card

---

## 8. CONSISTÊNCIA ENTRE IMAGENS

Para garantir coesão visual em todos os 16 cards, solicite ao ChatGPT que mantenha:

**Fio condutor visual:**
- Mesma temperatura de cor quente (âmbar dourado) nas luzes principais
- Sombras sempre em roxo/violeta (nunca cinza puro ou azul frio genérico)
- Bokeh consistente nos fundos — nunca fundos completamente nítidos
- Profissionais brasileiros — fisionomia, estética e ambientes reconhecíveis para o público brasileiro
- Expressões psicológicas ricas — nunca sorriso de stock photo

**Prompt de consistência** (adicione ao final de qualquer prompt que desvie do padrão):
```
Maintain visual consistency with previous images: same warm amber key light, 
deep plum/purple shadow palette, cinematic bokeh background, Brazilian professional 
subjects, editorial photography aesthetic, portrait 3:4 ratio.
```

---

*Documento gerado para o projeto Quiz Comunicação de Elite — Hélia | v1.0*
