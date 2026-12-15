# TAVARDT Brasil SEO Guard Action: Prevenção de Regressões de SEO em CI/CD

[![TAVARDT](https://img.shields.io/badge/TAVARDT-Diagn%C3%B3stico%20T%C3%A9cnico-5b3cf5.svg)](https://tools.tavardt.com/br/meta-tags/)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933.svg)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

***

Auditor estático de HTML e prevenção automatizada de regressões de busca em pipelines CI/CD desenvolvida pela **TAVARDT Brasil**, projetada para proteger builds de produção (Next.js SSG, Astro, Hugo, Gatsby, Nuxt, Vite) contra perda silenciosa de tráfego orgânico.

Em pipelines de implantação contínua, diretivas `noindex` de homologação, tags canonical ausentes ou meta descrições removidas podem ir para produção sem aviso. O SEO Guard inspeciona cada arquivo HTML antes do deploy e bloqueia o build diante de regressões críticas.

***

## Capacidades Centrais e Controles de Auditoria

* **Defesa contra Noindex Acidental**: Interrompe o deploy imediatamente se `<meta name="robots" content="noindex">` vazar para o HTML de produção.
* **Integridade da Tag Canonical**: Verifica a presença e o valor válido de `href` em `<link rel="canonical">`.
* **Limites de Title e Meta Description**: Valida faixas recomendadas (10 a 70 caracteres para `<title>`, 40 a 165 para descrições) e bloqueia tags vazias.
* **Validação OpenGraph e Redes Sociais**: Audita `og:title` e `og:image` para garantir pré-visualizações corretas no LinkedIn, WhatsApp e X.
* **Acessibilidade de Imagens e Dados Estruturados**: Sinaliza tags `<img>` sem atributo `alt` e valida a sintaxe JSON de blocos Schema.org (`application/ld+json`).

***

## Guia de Implementação e Uso em CI/CD

### 1. Workflow no GitHub Actions (`.github/workflows/deploy.yml`)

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

### 2. Execução Local via CLI

```bash
node guard.js ./out
node --test test.js
```

***

[Mantido pela Engenharia da TAVARDT Brasil.](https://ag.tavardt.com/br/)
