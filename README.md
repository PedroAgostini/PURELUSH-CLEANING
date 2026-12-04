<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="brand/logo-white.svg" />
  <img src="brand/logo-black.svg" alt="Pure Lush Cleaning Co." width="170" />
</picture>

### Site institucional e landing page da Pure Lush Cleaning Co.

Limpeza residencial premium em Greater Philadelphia e South Jersey, com o cuidado de um hotel fino.

[**purelush.escolats.com.br**](https://purelush.escolats.com.br) &nbsp;·&nbsp; [**Landing page**](https://purelush.escolats.com.br/lp) &nbsp;·&nbsp; [**Cartão de visitas**](https://purelush.escolats.com.br/redirect)

![HTML5](https://img.shields.io/badge/HTML5-estático-191919?style=flat-square&logo=html5&logoColor=be9b56)
![CSS3](https://img.shields.io/badge/CSS3-191919?style=flat-square&logo=css&logoColor=be9b56)
![JavaScript](https://img.shields.io/badge/JavaScript-191919?style=flat-square&logo=javascript&logoColor=be9b56)
![Hostinger](https://img.shields.io/badge/Hostinger-Premium-191919?style=flat-square&logo=hostinger&logoColor=be9b56)
![Sem build](https://img.shields.io/badge/build-nenhum-be9b56?style=flat-square)

</div>

<br />

<p align="center">
  <img src=".github/assets/site.jpg" alt="Página inicial do site da Pure Lush" width="100%" />
</p>

<table>
  <tr>
    <td width="68%"><img src=".github/assets/lp.jpg" alt="Landing page em /lp" /></td>
    <td width="32%"><img src=".github/assets/card.jpg" alt="Cartão de visitas digital em /redirect" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Landing page (<code>/lp</code>)</sub></td>
    <td align="center"><sub>Cartão de visitas (<code>/redirect</code>)</sub></td>
  </tr>
</table>

---

## Sobre

Este repositório é o **site pronto**, em arquivos estáticos (HTML, CSS, JavaScript e imagens). Não há etapa de build nem Node.js: o conteúdo desta pasta é exatamente o que vai para o `public_html` da Hostinger.

| | |
| --- | --- |
| **Cliente** | Pure Lush Cleaning Co LLC |
| **Domínio** | `purelush.escolats.com.br` |
| **Hospedagem** | Hostinger Premium (Apache/LiteSpeed com `.htaccess`) |
| **Idioma do site** | Inglês (EUA) |

## Páginas

| URL | Arquivo | No Google |
| --- | --- | :---: |
| `/` | `index.html` | ✅ |
| `/privacy-policy` | `privacy-policy.html` | ✅ |
| `/terms-of-use` | `terms-of-use.html` | ✅ |
| `/lp` | `lp/index.html` | ❌ noindex (tráfego pago) |
| `/house-cleaning` | `house-cleaning/index.html` | ✅ (tráfego pago, Google Search) |
| `/thanks` | `thanks.html` | ❌ noindex (agradecimento de todos os formulários) |
| `/redirect` | `redirect.html` | ❌ noindex (cartão de visitas) |
| `/clean-cache` | `clean-cache.html` | ❌ noindex (limpa o cache do visitante) |
| qualquer endereço inexistente | `404.html` | ❌ |

> As URLs não terminam em `.html` nem em barra. O `.htaccess` serve `privacy-policy.html` em `/privacy-policy` e redireciona quem digitar a versão com `.html`.

## Estrutura

```text
.
├── index.html               página inicial
├── privacy-policy.html      política de privacidade
├── terms-of-use.html        termos de uso
├── redirect.html            cartão de visitas digital
├── clean-cache.html         limpa o cache do navegador e volta para a home
├── 404.html                 página de erro
├── lp/                      landing page de anúncios (app compilado)
├── house-cleaning/          landing page residencial (HTML, CSS e JS editáveis)
├── thanks.html              agradecimento único de todos os formulários
├── lead-config.js           webhook e GTM de todos os formulários
├── _astro/                  CSS, JS e imagens otimizadas (AVIF e WebP)
├── brand/                   logos e ícones da marca
├── .htaccess                URLs limpas, HTTPS, cache, segurança e antispam
├── robots.txt · sitemap.xml · llms.txt · humans.txt
├── site.webmanifest · favicon.ico · favicon.svg · icon-*.png
└── pure-lush.vcf            contato para salvar no celular
```

## Publicar na Hostinger

1. No hPanel, abra **Arquivos › Gerenciador de arquivos** e entre no `public_html` do subdomínio.
2. Ative o **SSL** do subdomínio antes de subir. O `.htaccess` força HTTPS por um ano.
3. Envie **todo o conteúdo desta pasta**, incluindo o `.htaccess` (arquivo oculto). Não envie `.git` nem `.github`.
4. Teste no navegador:
   - `/privacy-policy.html` deve redirecionar para `/privacy-policy`
   - `/lp/` deve redirecionar para `/lp`
   - um endereço inventado deve mostrar a página 404
5. Cadastre `https://purelush.escolats.com.br/sitemap.xml` no Google Search Console.

> Depois de uma atualização, mande o link `/clean-cache` para quem não estiver vendo a versão nova. Ele limpa o cache do navegador e volta para a home.

## O que o `.htaccess` faz

- **URLs limpas:** sem `.html`, sem `index` e sem barra no final.
- **HTTPS e domínio canônico:** força `https://` e remove o `www`.
- **Performance:** compressão e cache longo para CSS, JS e imagens. O HTML sempre busca a versão nova.
- **Segurança:** HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options` e uma CSP básica.
- **Antispam:** bloqueia robôs agressivos e scanners, spam de referência, tentativas de injeção na URL e caminhos de WordPress e PHP, que este site não usa.
- **Privacidade:** arquivos ocultos e `.md` não são servidos.

## SEO e descoberta

- Dados estruturados `LocalBusiness`, `WebSite`, `WebPage` e `FAQPage` (JSON-LD).
- `sitemap.xml` com as três páginas públicas.
- `robots.txt` apontando para o sitemap.
- `llms.txt` com o resumo do negócio para assistentes de IA.
- Open Graph e Twitter Card com `og.jpg` (1200×630).
- Favicons, ícones de app e `site.webmanifest`.

## Formulários de orçamento

Os formulários da home, do `/lp` e do `/house-cleaning` enviam o lead em JSON para um webhook (Zapier, Make, n8n ou CRM). **A URL do webhook e o ID do GTM ficam em um só lugar: `lead-config.js`**, na raiz. Enquanto o webhook estiver vazio, os formulários ficam em modo de teste e não enviam nada.

Depois de um envio bem-sucedido, todos os formulários levam para `/thanks`, que dispara o evento `generate_lead` uma única vez por lead (com `lead_id`, sem dados pessoais). Quem abre `/thanks` direto volta para a home. O `lead-config.js` também guarda UTMs e GCLID da visita e os envia junto com o lead.

Proteções antispam dos formulários:
- campo oculto (honeypot);
- envio em menos de 4 segundos é descartado;
- links no campo de nome são descartados.

## Editar o site

- **Textos e links da home e das páginas legais:** edite os arquivos `.html`. O HTML está minificado (cada página em uma linha), então use a busca do editor para achar o trecho.
- **Estilos e scripts:** ficam em `_astro/` com nomes gerados. Prefira não editar.
- **Landing page:** o conteúdo está compilado em `lp/assets/`. Para mudanças nela, use o código-fonte original, guardado fora deste repositório.

## Créditos

- **Fotos:** imagens geradas para o projeto. Substitua pelas fotos reais do cliente quando chegarem.
- **Mapa:** © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
- **Fontes:** Hanken Grotesk no site e Figtree na landing page (SIL Open Font License).

<br />

<div align="center">
<sub>© 2026 Pure Lush Cleaning Co LLC. Todos os direitos reservados. Marca, textos e imagens não podem ser reutilizados sem autorização.</sub>
</div>
