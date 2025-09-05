# Shopify Product Translator

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

Uma ferramenta de alta performance para traduzir produtos da Shopify utilizando modelos de IA locais (LLM). Processa arquivos CSV exportados da Shopify e traduz campos específicos para o idioma de destino, utilizando um sistema de cache eficiente para evitar traduções repetidas.

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Recursos](#recursos)
- [Requisitos](#requisitos)
- [Instalação](#instalação)
- [Uso](#uso)
- [Arquitetura](#arquitetura)
- [Configuração](#configuração)
- [Desempenho e Otimizações](#desempenho-e-otimizações)
- [Idiomas Suportados](#idiomas-suportados)
- [Solução de Problemas](#solução-de-problemas)
- [Licença](#licença)

## 🌟 Visão Geral

Este projeto foi desenvolvido para facilitar a tradução de catálogos de produtos da Shopify para múltiplos idiomas utilizando modelos de linguagem locais, como o Mistral, Gemma e outros modelos compatíveis com o Ollama. A ferramenta é projetada para ser rápida, resiliente e oferecer resultados de alta qualidade através de prompts especializados para tradução.

## 🚀 Recursos

- **Traduções de Alta Qualidade**: Utiliza prompts especializados para traduzir conteúdo de produtos com precisão
- **Processamento Paralelo**: Implementa filas de execução e concorrência para traduções rápidas
- **Sistema de Cache Eficiente**: Armazena traduções anteriores para evitar duplicação de trabalho
- **Indicador de Progresso**: Exibe barra de progresso com estimativas de tempo restante
- **Mecanismo de Retry**: Tentativas automáticas em caso de falha na tradução
- **Compatibilidade**: Funciona com qualquer modelo disponível no Ollama
- **Configurável**: Personalização de idiomas, campos a traduzir e níveis de concorrência

## 💻 Requisitos

- [Bun](https://bun.sh) v1.0.0 ou superior
- [Ollama](https://ollama.ai) instalado e em execução localmente
- Pelo menos um modelo de linguagem instalado no Ollama (Mistral, Gemma, etc.)
- Pelo menos 8GB de RAM para os modelos menores, 16GB+ recomendado

## 📥 Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/shopify-product-translator.git
cd shopify-product-translator
```

2. Instale as dependências:
```bash
bun install
```

3. Certifique-se que o Ollama está instalado e rodando:
```bash
ollama pull mistral   # ou outro modelo de sua preferência
```

## 🔧 Uso

### Comando Básico

```bash
bun run translate --lang=es-MX --input=input/input.csv --output=results/es-MX.csv --model=mistral
```

### Opções Disponíveis

| Opção | Descrição | Exemplo | Padrão |
|-------|-----------|---------|--------|
| `--lang` | Código do idioma de destino | `--lang=ja-JP` | (Obrigatório) |
| `--input` | Caminho para o CSV de entrada | `--input=input/products.csv` | `input/input.csv` |
| `--output` | Caminho para o CSV de saída | `--output=results/ja-JP.csv` | `results/{lang}.csv` |
| `--model` | Nome do modelo no Ollama | `--model=gemma3n` | `mistral` |
| `--concurrency` | Número de traduções simultâneas | `--concurrency=10` | `5` |
| `--retries` | Tentativas em caso de falha | `--retries=5` | `3` |
| `--timeout` | Tempo limite em ms | `--timeout=120000` | `60000` |

### Exemplo Completo

```bash
bun run translate --lang=fr-FR --input=input/catalog.csv --output=results/french.csv --model=gemma3n --concurrency=8 --retries=4 --timeout=90000
```

## 🏗️ Arquitetura

O projeto segue uma arquitetura modular, com separação clara de responsabilidades:

```
src/
├── api/                  # Comunicação com API do Ollama
├── cache/                # Sistema de cache para traduções
├── csv/                  # Manipulação de arquivos CSV
├── languages/            # Suporte a idiomas
├── translation/          # Lógica de tradução
├── types/                # Definições de tipos
└── utils/                # Utilitários gerais
```

### Fluxo de Execução

1. O CSV de entrada é lido e parseado
2. Cada linha é processada com campos específicos para tradução
3. As traduções são solicitadas ao modelo de IA e armazenadas em cache
4. Os resultados são escritos no arquivo CSV de saída

## ⚙️ Configuração

### Campos Traduzidos

Por padrão, os seguintes campos são traduzidos:

```typescript
columnsToTranslate: [
  "Title",
  "Body HTML",
  "Metafield: custom.product_details [rich_text_field]",
  "Metafield: custom.namehighlight [single_line_text_field]",
]
```

Para alterar os campos traduzidos, modifique o arquivo `src/config.ts`.

### Sistema de Cache

O cache é armazenado em arquivos JSON na pasta `cache/` com o nome do idioma, como `ja-JP.json`. Isso evita traduções redundantes entre execuções.

## 🚄 Desempenho e Otimizações

A ferramenta implementa várias otimizações para maximizar o desempenho:

- **Processamento Paralelo**: Utiliza `p-queue` para gerenciar solicitações concorrentes
- **Cache Eficiente**: Evita traduções repetidas tanto na mesma execução quanto em execuções futuras
- **Timeout Inteligente**: Cancela solicitações que demoram muito para evitar bloqueios
- **Estratégia de Retry**: Implementa backoff exponencial para tentar novamente em caso de falhas

## 🌐 Idiomas Suportados

A ferramenta suporta os principais idiomas utilizados em e-commerce internacional:

- 🇺🇸 Inglês (en-US)
- 🇧🇷 Português Brasileiro (pt-BR)
- 🇯🇵 Japonês (ja-JP)
- 🇪🇸 Espanhol (es-ES, es-MX)
- 🇫🇷 Francês (fr-FR)
- 🇩🇪 Alemão (de-DE)
- 🇮🇹 Italiano (it-IT)
- 🇰🇷 Coreano (ko-KR)
- 🇨🇳 Chinês (zh-CN)
- Entre outros

Para a lista completa, consulte o arquivo `src/languages/languages.ts`.

## ❓ Solução de Problemas

### Ollama não está respondendo

Verifique se o Ollama está em execução com:

```bash
curl http://localhost:11434/api/version
```

### Traduções muito lentas

Considere:
- Reduzir o nível de concorrência para evitar sobrecarga do modelo
- Utilizar um modelo menor/mais rápido
- Verificar disponibilidade de recursos no sistema

### Erros de memória

Se você encontrar erros de memória, tente:
- Reduzir o nível de concorrência
- Utilizar um modelo que exija menos recursos
- Aumentar a memória disponível para o Bun

## 📄 Licença

MIT
