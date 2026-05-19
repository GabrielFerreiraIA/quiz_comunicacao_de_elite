# Framework de Telas de Transição — Quiz Comunicação de Elite

## O que são e qual a função das Telas de Transição?

Uma tela de transição é um **slide no meio do quiz que não tem pergunta**. Ela apenas apresenta uma informação e um botão de "Continuar ➤".

### 4 Funções Psicológicas

| # | Função | O que acontece |
|---|--------|----------------|
| 1 | **Pacing (Ritmo)** | Dá um respiro para o cérebro após uma sequência de perguntas difíceis |
| 2 | **Micro-compromisso** | Fazer a pessoa clicar em "Continuar" sem ter que pensar constrói o hábito de clicar — o que facilita o clique no botão de compra lá no final |
| 3 | **Plantio do Mecanismo (Inception)** | Ensina ao usuário o "porquê" ele tem o problema, preparando o terreno para a solução da Hélia |
| 4 | **Validação (Rapport)** | Faz a pessoa sentir: "Uau, eles realmente me entendem" |

---

## Framework: Quando usar e Como usar no SPIN

Para um quiz de 15 a 16 perguntas, o ideal é usar de **3 a 4 telas de transição**.  
Mais do que isso irrita o usuário; menos do que isso deixa o quiz monótono.

---

### Transição 1 — "Validação Empática"
**Onde entra:** Logo após o Bloco S — Situação (após o lead dizer onde dói)  
**Objetivo:** Fazer o lead sentir que não é o único sofrendo com isso, tirando a culpa dos ombros dele  
**Variant:** `validation`

**Estrutura da Tela:**
```
👤 (Ícone minimalista de duas pessoas conversando)

Você não está sozinho(a) nessa.

[BOX DE ESTATÍSTICA]
78%
dos profissionais seniores sentem que a sua imagem e voz
não refletem o seu verdadeiro nível de competência.

O mercado chama isso de "A Maldição do Especialista".
Vamos descobrir o quão fundo isso está afetando você.

[Botão: Continuar ➤]
```

---

### Transição 2 — "Inimigo Oculto / Você Sabia?"
**Onde entra:** Logo após o Bloco P — Problema (após ele confessar os sintomas)  
**Objetivo:** Introduzir a fonoaudiologia/arquétipos de forma científica, sem parecer aula chata  
**Variant:** `insight`

**Estrutura da Tela:**
```
[BADGE: "Você Sabia?"]

🧠 O Efeito dos 3 Segundos

Estudos de neurociência comprovam que o cérebro humano decide
se você é uma Autoridade ou um "Júnior" nos primeiros 3 segundos
de interação — muito antes de você demonstrar sua capacidade técnica.

Essa decisão é baseada 100% no seu Tom de Voz e na
Frequência do seu Arquétipo Visual.

[Botão: Continuar ➤]
```

---

### Transição 3 — "Lógica e Esperança" com Gráfico Animado
**Onde entra:** Logo após o Bloco I — Implicação (o bloco mais pesado — perdas e esgotamento)  
**Objetivo:** Tirar ele do "fundo do poço" emocional e mostrar visualmente que o problema tem solução clara e métrica  
**Variant:** `chart`

**Estrutura da Tela:**
```
📈 Trabalhe sua presença, não apenas seu currículo.

[GRÁFICO ANIMADO]
Linha branca (quase plana):  "Esforço Técnico"
Linha dourada (sobe forte):  "Percepção de Valor"
Eixo X:  Mês 1 → Mês 2 → Mês 3

Focar apenas em entregar um bom trabalho gera esgotamento e
estagnação. Quando você alinha sua Voz e Arquétipo, a sua
"Percepção de Valor" dispara, atraindo oportunidades sem que
você precise forçar a barra.

[Botão: Entendi ➤]
```

---

## Regras de Design para Telas de Transição

- **Fundo:** Gradiente roxo escuro exclusivo — diferencia completamente das perguntas
- **Sem progress bar:** Não mostrar contador de perguntas durante a transição
- **Sem padding superior:** Ocupa 100% da tela
- **Animações escalonadas:** Cada elemento entra com delay crescente (0.1s, 0.2s, 0.3s...)
- **Botão estilo glassmorphism:** Bordas brancas translúcidas, fundo semi-transparente
- **Textos em branco:** Headline branco, corpo branco/70%, labels branco/40%
