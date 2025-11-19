# ONG Conecta — Plataforma Web (Experiência Prática IV)

Este repositório contém a **entrega final** da Experiência Prática, consolidando:

- HTML5 semântico
- Boas práticas de acessibilidade (WCAG 2.1 Nível AA)
- Máscaras e validação de formulário
- GitFlow e versionamento semântico
- Otimização para produção (minificação)
- Deploy em ambiente de produção (GitHub Pages)

---

## 📌 Tecnologias utilizadas

- **HTML5** (estrutura semântica)
- **CSS3** (layout responsivo, mobile-first)
- **JavaScript Vanilla** (máscaras, validação e troca de tema)
- **Git + GitHub** (controle de versão e releases)
- **GitHub Pages** (deploy)
- **SVG** para imagens otimizadas

---

## 📂 Estrutura do projeto

```text
/
│── index.html
│── projetos.html
│── cadastro.html
│── style.css        # Estilos legíveis (desenvolvimento)
│── style.min.css    # Estilos minificados (produção)
│── script.js        # Código JS legível
│── script.min.js    # JS minificado
│── assets/          # Imagens SVG
│── README.md
```

---

## ♿ Acessibilidade (WCAG 2.1 — Nível AA)

Principais recursos de acessibilidade implementados:

- Navegação por teclado em todos os componentes interativos
- Link **“Pular para conteúdo”** em todas as páginas
- Estrutura semântica com `header`, `nav`, `main`, `section`, `article`, `footer`
- Hierarquia de títulos correta (`h1`–`h3`)
- Contraste adequado de textos e botões
- Campos de formulário com:
  - `label` associado
  - `required`, `type`, `pattern`, `maxlength`
  - `aria-describedby` para instruções adicionais
- Uso de atributos ARIA (`aria-label`, `aria-current`) para melhorar a experiência com leitores de tela

### 🎨 Temas acessíveis

Foi implementado um sistema de temas:

- **Tema claro (padrão)**
- **Tema escuro**
- **Tema de alto contraste**

O usuário pode alternar entre os temas por meio de um botão no cabeçalho.  
O tema escolhido é persistido com `localStorage`, respeitando a preferência do usuário.

---

## 🧾 Formulário e validação

A página `cadastro.html` contém um formulário completo com:

- Nome completo
- E-mail
- CPF
- Telefone
- Data de nascimento
- Estado, cidade, endereço e CEP
- Área de interesse e forma de participação
- Campo de mensagem

Funcionalidades:

- Validação nativa do navegador (via `required`, `type` e `pattern`)
- Máscaras de entrada implementadas em **JavaScript Vanilla** para:
  - CPF
  - Telefone
  - CEP
- Mensagens de validação amigáveis, reforçando a validação nativa

---

## 🚀 Otimização para produção

Foram realizadas as seguintes otimizações:

- Criação de arquivos **minificados**:
  - `style.min.css`
  - `script.min.js`
- HTML atualizado para referenciar as versões minificadas:
  - `<link rel="stylesheet" href="style.min.css">`
  - `<script src="script.min.js" defer></script>`
- Uso de **SVG** para imagens, reduzindo tamanho e aumentando qualidade em diferentes resoluções

---

## 🔄 Git, GitHub e GitFlow

O desenvolvimento do projeto utilizou:

### Branches sugeridas

- `main` — versão estável (produção)
- `develop` — desenvolvimento
- `feature/acessibilidade`
- `feature/otimizacao`
- `feature/formulario`

### Convenção de commits semânticos

Exemplos de mensagens utilizadas:

- `feat: adicionar máscaras de CPF, telefone e CEP`
- `feat: implementar temas claro, escuro e alto contraste`
- `fix: ajustar contraste de botões no modo escuro`
- `docs: atualizar README com instruções de deploy`
- `chore: gerar arquivos minificados de CSS e JS`

---

## 📎 Páginas do projeto

- `index.html` — Página inicial, missão, visão, valores e contato da ONG.
- `projetos.html` — Projetos em andamento, voluntariado e doações.
- `cadastro.html` — Formulário completo para voluntários, doadores e interessados.

---

Projeto desenvolvido para fins educacionais, simulando uma plataforma de apoio e transparência para ONGs.
