# Regis Rodrigues — Corretor de Imóveis (Prévia Conceitual de Redesign)

> **Aviso importante:** Este projeto é uma **demonstração independente de redesign** criada para apresentação comercial e **não é o site oficial** de Regis Rodrigues. Todas as informações, fotos, categorias, registros e canais de contato foram extraídos exclusivamente da página pública atual (`https://corretorregis.wixsite.com/imoveis`), sem criação de imóveis, depoimentos ou contatos fictícios.

---

## Principais melhorias em relação à página atual no Wix

1. **Remoção de ruído e anúncios de plataforma**
   - Elimina o banner promocional do Wix no topo, o rodapé padrão não editado (`© 2023 por Nome do Site`) e links sociais genéricos da plataforma Wix.
   - Substitui o topo por uma identificação transparente de prévia conceitual e um cabeçalho fixo com navegação clara.
2. **Caminho direto até o contato**
   - Em vez de redirecionar imediatamente o visitante para fora do site já na primeira dobra, o foco passa a ser a conversão direta via **WhatsApp `(11) 96465-4547`**, **telefone Vivo `(11) 94167-9418`**, **e-mail `corretorregis@bol.com.br`** e formulário acessível.
   - Os 5 portais/redes reais (`Viva Real`, `OLX Loja BP`, `OLX Loja CF`, `Facebook` e `YouTube`) continuam acessíveis em uma seção organizada e dedicada.
3. **Apresentação mais forte do corretor e das frentes de atuação**
   - Destaca as 3 frentes reais (`Campo (lotes)`, `Apartamentos` e `Bragança e Região`) com as fotos reais otimizadas da página original e atalhos que já preenchem o assunto no contato ou abrem o WhatsApp com mensagem contextualizada.
   - Organiza a trajetória real de Regis Rodrigues (Engenharia de Petróleo e Gás, retorno a Bragança Paulista, experiência na Coelho da Fonseca, rede de parceiros na região e `CRECI 157.457`) em leitura escaneável.
4. **Responsividade (Web e Mobile), Acessibilidade e Desempenho**
   - HTML5 semântico, CSS3 mobile-first e JavaScript vanilla mínimo (sem dependências externas de build).
   - Contraste alto (WCAG AA/AAA), link de salto para conteúdo principal, navegação por teclado com `:focus-visible`, rótulos reais em todos os campos de formulário e suporte a `prefers-reduced-motion`.
   - Imagens locais otimizadas (redução de ~2,17 MB originais para ~420 KB totais), com `width`/`height` explícitos para evitar deslocamento de layout (CLS) e `loading="lazy"` abaixo da dobra.

---

## Estrutura de pastas

```text
Imoveis - Project/
└── regis-rodrigues/
    ├── index.html
    ├── 404.html
    ├── netlify.toml
    ├── robots.txt
    ├── .gitignore
    ├── README.md
    └── assets/
        ├── css/
        │   └── styles.css
        ├── js/
        │   └── main.js
        └── images/
            ├── favicon.svg
            ├── hero-lago-braganca.jpg
            ├── categoria-campo-lotes.jpg
            ├── categoria-apartamentos.jpg
            └── categoria-braganca-regiao.jpg
```

---

## Como publicar no GitHub e no Netlify

### Opção A — Publicando apenas a pasta `regis-rodrigues` como repositório próprio

1. Inicialize o Git dentro de `regis-rodrigues`:
   ```bash
   git init
   git add .
   git commit -m "Versao inicial da previa conceitual - Regis Rodrigues"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/regis-rodrigues.git
   git push -u origin main
   ```
2. No [Netlify](https://app.netlify.com/):
   - Clique em **Add new project → Import an existing project → GitHub**.
   - Selecione o repositório `regis-rodrigues`.
   - O arquivo `netlify.toml` já define `publish = "."` e os cabeçalhos HTTP de segurança e cache automaticamente (não há comando de build).

### Opção B — Subindo a pasta mãe `Imoveis - Project` (vários clientes no mesmo repositório)

1. Suba o repositório contendo as subpastas dos projetos (incluindo `regis-rodrigues/`).
2. Ao importar no Netlify, configure nas opções de build:
   - **Base directory** (ou **Package directory**): `regis-rodrigues`
   - **Build command**: *(deixe em branco)*
   - **Publish directory**: `.` (ou `regis-rodrigues`, se mantiver o Base directory na raiz).

---

## Checklist para transformar em site oficial (após aprovação do cliente)

- [ ] Remover a faixa `.demo-bar` no topo e o bloco `.footer-disclaimer` no rodapé do `index.html`.
- [ ] Remover `noindex, nofollow` de `index.html`, `netlify.toml` (`X-Robots-Tag`) e atualizar `robots.txt` para `Allow: /`.
- [ ] Atualizar o `<title>` e meta tags Open Graph removendo "(Prévia Demonstrativa)" e adicionando o domínio definitivo.
- [ ] Ativar o envio nativo pelo **Netlify Forms** (o formulário já inclui `data-netlify="true"` e campo honeypot `bot-field`) ajustando o `submit` em `assets/js/main.js`.
- [ ] Opcional: incluir foto profissional real do corretor e eventuais imóveis específicos fornecidos por Regis Rodrigues.
