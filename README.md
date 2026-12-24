# Loja Cardoso

Site de vitrine da Loja Cardoso, feito com Jekyll e publicado no GitHub Pages.

- Produtos: um ficheiro por produto em `_produtos/` (nome, preço em CVE, categoria, fotos, descrição).
- Fotos: `assets/produtos/`.
- Contactos e nome da loja: `_data/loja.yml`.
- Painel para editar sem código: Pages CMS (https://app.pagescms.org), configurado em `.pages.yml`.

Produtos com "Mostrar na loja" desligado não aparecem no catálogo, mas a página continua a abrir por link.

Quando o domínio lojacardoso.cv apontar para aqui, mudar em `_config.yml`: `baseurl: ""` e `url: "https://lojacardoso.cv"`.
