# Portfólio de Kaique Caitano

[![Kaique Caitano, desenvolvedor backend](images/og-image.png)](https://kaiquecaitanodev.vercel.app)

Meu portfólio como desenvolvedor backend, em português e inglês: projetos com a arquitetura explicada, stack, artigo publicado e trajetória.

**Site:** https://kaiquecaitanodev.vercel.app

*English: my backend developer portfolio, available in Portuguese and English. Use the PT/EN button at the top of the site to switch languages.*

## Como foi feito

- **HTML e JavaScript puros**, sem framework, com módulos nativos do navegador.
- **Tailwind CSS compilado.** O CSS pronto fica no repositório, então o site não precisa de build para ser publicado.
- **Conteúdo separado do visual.** Cada texto tem PT e EN lado a lado, e um script avisa se faltar uma tradução.
- **Terminal simulado no topo**, com comandos, histórico, missões e XP. Os `cat` usam os mesmos dados dos projetos.
- **Idioma e tema lembrados.** Na primeira visita, o idioma segue o do navegador.
- **Uso por teclado**, textos alternativos e respeito à opção de reduzir animações.

## Estrutura

```text
content/      textos, projetos, seções e dados de contato
js/           idioma (i18n.js), terminal (terminal.js) e montagem da página (main.js)
styles/       input.css (para editar) e site.css (gerado)
scripts/      verificação do conteúdo e modelo da imagem de prévia
images/       ícones e imagem de prévia
index.html    estrutura da página
```

## Rodar no computador

É preciso ter o Node.js instalado.

```bash
git clone https://github.com/kaique12santos/portifolio.git
cd portifolio
npm install
```

Depois, abra a pasta com um servidor local, como a extensão **Live Server** do VS Code. Abrir o `index.html` com dois cliques não funciona, porque o navegador bloqueia os módulos.

## Atualizar

| Para mudar | Edite | Depois rode |
|---|---|---|
| Textos | `content/texts.js` | `npm run check` |
| Projetos | `content/projects.js` | `npm run check` |
| Números, stack, trajetória e cursos | `content/sections.js` | `npm run check` |
| Comandos e missões do terminal | `content/shell.js` | `npm run check` |
| Contato e currículo | `content/profile.js` | |
| Visual | `index.html`, `js/` ou `styles/input.css` | `npm run css` |

Durante mudanças no visual, `npm run css:watch` atualiza o CSS a cada alteração.

## Versão anterior

A primeira versão tinha dois modos, RPG de fantasia e profissional. Ela está guardada na tag [`v1.0-rpg`](https://github.com/kaique12santos/portifolio/tree/v1.0-rpg).

## Contato

- LinkedIn: https://www.linkedin.com/in/kaiquecaitanodev
- E-mail: kaiquecaitano334@gmail.com
