# Atividades Sem Tela — website

Site público estático do projeto Atividades Sem Tela, alojado no GitHub Pages.

- Site: https://atividadessemtela.com.br
- Amostra grátis: livros em PDF ligados na página (Google Drive).
- Contacto: https://www.facebook.com/atividadessemtela

Sem formulários, sem login, sem base de dados e sem venda nesta página.
Estatísticas de visita anónimas e sem cookies com Umami (detalhes em
`privacidade.html`); o tracker é uma cópia local fixa em `assets/umami.js`
(Umami é open source sob licença MIT; origem e hash no cabeçalho do ficheiro).

Segurança: CSP restritiva via meta (sem `unsafe-inline`), CSS/JS externos em
`assets/`. Cabeçalhos HTTP (HSTS, anti-frame, etc.) não são configuráveis no
GitHub Pages — exigiriam um CDN/proxy à frente, ainda não adotado.
Contacto de segurança: ver `.well-known/security.txt`.
