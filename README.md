<p align="center">
  <a href="https://tools.tavardt.com/br/verificador-meta-tags/">
    <img src="https://ag.tavardt.com/img/tavardt-banner.png" alt="TAVARDT" width="1024" />
  </a>
</p>

# SEO Guard Action: Prevenção de Regressões de SEO em CI/CD

[![Technical Audit](https://img.shields.io/badge/TAVARDT-Diagn%C3%B3stico%20T%C3%A9cnico-5b3cf5.svg)](https://tools.tavardt.com/br/verificador-meta-tags/)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933.svg)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

***

Auditor estático de HTML pronto para produção e guardião automatizado de SEO em pipelines CI/CD desenvolvido pela **TAVARDT Brasil**, projetado para proteger builds web (Next.js SSG, Astro, Hugo, Gatsby, Nuxt, Vite) contra perda silenciosa de tráfego orgânico.

Para evitar desindexação catastrófica no Google, integre esta Action diretamente ao workflow de deploy antes da publicação dos artefatos. A verificação automatizada bloqueia vazamentos de `noindex` de homologação, canonicals quebrados e metadados ausentes.

***

## Capacidades Centrais e Arquitetura Defensiva

* **Defesa contra Noindex Acidental**: Interrompe o deploy imediatamente se `<meta name="robots" content="noindex">` vazar para o HTML de produção.
* **Integridade da Tag Canonical**: Verifica a presença e o atributo `href` válido em `<link rel="canonical">` em todas as páginas exportadas.
* **Limites de Title e Meta Description**: Valida faixas recomendadas (10 a 70 caracteres para `<title>`, 40 a 165 para descrições) e bloqueia tags vazias.
* **Validação OpenGraph e Redes Sociais**: Audita `og:title` e `og:image` para garantir pré-visualizações corretas no LinkedIn, WhatsApp e X.
* **Acessibilidade de Imagens e Schema.org**: Sinaliza elementos `<img>` sem atributo `alt` e valida a sintaxe JSON de dados estruturados (`application/ld+json`).

***

## Vetores de Risco e Impacto Operacional

Publicar builds estáticos sem barreiras automatizadas de SEO expõe empresas a quedas bruscas de ranqueamento e falhas em compartilhamentos sociais. O SEO Guard mitiga quatro riscos críticos:

* **Vazamento de Noindex de Homologação**: Diretivas de staging enviadas para produção removem o site inteiro do Google e do Bing silenciosamente.
* **Canonical Ausente ou Quebrado**: Indexação duplicada e diluição de autoridade orgânica entre URLs com e sem barra final.
* **Perda de Metadados em Refatorações**: Atualizações de layout que removem `<title>` ou `<meta name="description">`, derrubando o CTR na busca.
* **Dados Estruturados JSON-LD Inválidos**: Erros de sintaxe em blocos Schema.org que invalidam rich snippets nos resultados de busca.

***

## Guia de Implementação e Integração

Adicione a etapa de verificação em `.github/workflows/deploy.yml` logo após o comando de build estático:

```yaml
name: Production Build & SEO Audit

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build-and-audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run TAVARDT SEO Guard
        uses: TAVARDT-Brasil/seo-guard-action-br@v1
        with:
          html-dir: './out'
          fail-on-error: 'true'
```

### Execução Local via CLI

```bash
node guard.js ./out
node --test test.js
```

***

## Perguntas Técnicas Frequentes

### Por que o SEO Guard trata meta robots noindex como falha crítica de build?

Uma única diretiva noindex de homologação vazada para produção pode remover páginas comerciais ou todo o domínio do índice do Google em poucos dias. Bloquear o pipeline evita perda silenciosa de receita.

### Esta Action funciona com Next.js static export, Astro e Hugo?

Sim. O SEO Guard inspeciona qualquer diretório HTML exportado (como ./out, ./dist ou ./build) sem plugins específicos de framework nem chamadas externas.

### Como páginas 404 e stubs de redirecionamento são tratados na auditoria?

Páginas 404 padrão, templates _not-found, arquivos de verificação e stubs de redirecionamento meta-refresh são ignorados automaticamente para evitar falsos positivos.

### Posso rodar o SEO Guard sem travar o pipeline por avisos menores?

Sim. Erros críticos (title ausente, noindex acidental, JSON-LD inválido) travam o build quando fail-on-error é true, enquanto avisos de tamanho ou OpenGraph são apenas registrados.

### Como validar os metadados das URLs reais após o deploy?

Combine esta barreira de CI/CD com a ferramenta online Verificador de Meta Tags da TAVARDT Brasil para auditar respostas HTTP ao vivo.

***

## Links Úteis

* **Portal Corporativo:** https://ag.tavardt.com/br/
* **Verificador de Meta Tags:** https://tools.tavardt.com/br/verificador-meta-tags/
* **Suíte de Diagnósticos:** https://tools.tavardt.com/br/
* **Contato Técnico:** https://ag.tavardt.com/br/contato/

***

### Licença
Distribuído sob a Licença MIT. Consulte [LICENSE](LICENSE) para mais detalhes.

***

© 2026 TAVARDT. Todos os direitos reservados.
