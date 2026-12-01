# Azevedo & Martins Advocacia — Landing Page

> ⚠️ **Projeto demonstrativo de portfólio.** O escritório, os profissionais, os números de OAB, os números do escritório e os dados de contato (endereço, telefone, e-mail e WhatsApp) são **fictícios**. Este site não oferece serviços jurídicos reais.

Landing page institucional para um escritório de advocacia fictício, feita com HTML, CSS e JavaScript puros, sem frameworks.

## Seções

1. **Header**: logotipo, menu com link ativo por seção e botão de contato (menu hambúrguer no mobile)
2. **Hero**: frase institucional, chamadas para contato e contadores animados
3. **O Escritório**: apresentação, missão, visão e valores
4. **Áreas de atuação**: Cível, Trabalhista, Empresarial e Família
5. **Diferenciais e metodologia**: quatro diferenciais e uma linha do tempo do atendimento
6. **Equipe**: quatro profissionais fictícios
7. **Perguntas frequentes**: acordeão acessível
8. **Contato**: WhatsApp e formulário com validação e máscara de telefone
9. **Rodapé institucional**: com aviso de projeto demonstrativo

## Identidade visual

| Cor | Hex |
|---|---|
| Azul-marinho | `#101D32` |
| Dourado | `#B99A62` |
| Branco | `#FFFFFF` |
| Cinza-claro | `#F4F5F7` |

**Tipografia:** [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) nos títulos e [Manrope](https://fonts.google.com/specimen/Manrope) no texto.

## Tecnologias

- **HTML5** semântico (`header`, `nav`, `main`, `section`, `article`, `footer`)
- **CSS3**: variáveis, Grid, Flexbox, `clamp()` e animações
- **JavaScript** (ES6+): `IntersectionObserver`, validação de formulário e manipulação do DOM
- **Layout responsivo**: mobile first, com breakpoints em 1100px, 960px e 640px
- **Git e GitHub**: versionamento e publicação via GitHub Pages

## Recursos

- Menu mobile com fechamento por `Esc` e ao clicar em um link
- Destaque automático do item de menu da seção visível
- Animações de entrada ao rolar a página, que respeitam `prefers-reduced-motion`
- Contadores animados no hero
- FAQ com `aria-expanded` e `aria-controls`
- Formulário com validação em tempo real, máscara de telefone e consentimento LGPD (**não envia dados**)
- Botão flutuante de WhatsApp
- Link "Pular para o conteúdo" e foco visível para navegação por teclado

## Estrutura

```
azevedo-martins-advocacia/
├── index.html
├── README.md
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── img/logo.svg
```

## Como executar

Não precisa de instalação. Abra o `index.html` no navegador, ou use um servidor local:

```bash
# com a extensão Live Server do VS Code, ou:
npx serve .
```

## Publicar no GitHub Pages

```bash
git remote add origin https://github.com/SEU-USUARIO/azevedo-martins-advocacia.git
git push -u origin main
```

Depois, no GitHub: **Settings → Pages → Branch: `main` / root → Save**.

## Licença

Projeto livre para fins de estudo e portfólio.
