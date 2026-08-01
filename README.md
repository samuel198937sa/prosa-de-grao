# Prosa de Grão — Landing Page

Landing page de uma cafeteria fictícia, com visual escuro e sofisticado (tons de bronze e verde), totalmente responsiva e com pequenas interações em JavaScript.

## 🖼️ Preview

Seções da página:

- **Início (Hero)** — chamada principal com ilustração de vapor em SVG.
- **Sobre** — história e diferenciais da cafeteria.
- **Processo** — as 4 etapas da produção do café (colheita → torra → moagem → preparo).
- **Menu** — cardápio com preços, ícones e botão de "Adicionar".
- **Avaliações** — depoimentos de clientes com estrelas.
- **Endereço** — mapa incorporado (Google Maps) e informações de contato.
- **Rodapé** — links de redes sociais e créditos.

## 📁 Estrutura do projeto

```
├── index.html      → estrutura e conteúdo da página
├── estilo.css       → estilos, tema de cores e responsividade
├── script.js         → interações (menu mobile, busca, carrinho, scroll)
├── favicon.svg        → favicon vetorial (usado por navegadores modernos)
├── favicon.ico          → favicon em formato .ico (fallback, 16/32/48 px)
├── apple-touch-icon.png   → ícone para tela de início em iOS
└── README.md
```

## ✨ Funcionalidades em JavaScript

- **Menu mobile inteligente**: o menu hambúrguer fecha automaticamente ao clicar em um link.
- **Link ativo na navegação**: o item do menu correspondente à seção visível é destacado durante a rolagem.
- **Busca no cardápio**: clicar no ícone de lupa abre um campo de busca que filtra os itens do menu em tempo real por nome ou descrição.
- **Carrinho simples**: clicar em "Adicionar" incrementa o contador exibido no ícone do carrinho.

## 🎨 Paleta de cores

| Nome           | Cor                                   |
|----------------|----------------------------------------|
| `--bg`         | `#0c0a08` (fundo principal)            |
| `--surface`    | `#17130f` (cartões e blocos)           |
| `--brass`      | `#c9a15c` (destaque bronze)            |
| `--brass-light`| `#e3c284` (destaque bronze claro)      |
| `--green`      | `#33513f` (verde café)                 |
| `--text`       | `#f3ede2` (texto principal)            |
| `--muted`      | `#b6a892` (texto secundário)           |

As cores estão centralizadas em variáveis CSS (`:root`) no topo do `estilo.css`, facilitando a customização do tema.

## 🔤 Tipografia

- **Fraunces** (serifada) — títulos e destaques.
- **Inter** — texto corrido.
- **JetBrains Mono** — rótulos, preços e elementos de destaque técnico.

Fontes carregadas via Google Fonts.

## 🛠️ Customização rápida

- **Trocar o mapa**: substitua o `src` do `<iframe>` na seção `#address` pelo link "Incorporar mapa" do Google Maps do seu endereço.
- **Editar o cardápio**: duplique um bloco `.box` dentro da seção `#menu` e ajuste nome, descrição e preço.
- **Alterar cores**: edite as variáveis dentro de `:root` no início do `estilo.css`.

## 📝 Créditos

- Ícones: [Icons8](https://icons8.com)
- Fontes: [Google Fonts](https://fonts.google.com)
- Mapa: Google Maps Embed

## 📄 Licença

Projeto de demonstração livre para estudo e customização.
