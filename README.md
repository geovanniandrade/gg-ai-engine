<div align="center">

# 🧠 GG AI Engine

**Motor local de análise documental e cibersegurança**

[![REPO](https://img.shields.io/badge/REPO-18181B?style=for-the-badge&logo=github)](https://github.com/geovanniandrade/gg-ai-engine) [![POLICY INTELLIGENCE](https://img.shields.io/badge/POLICY%20INTELLIGENCE-2563EB?style=for-the-badge)](https://github.com/geovanniandrade/gg-policy-intelligence)

[![Testes](https://github.com/geovanniandrade/gg-ai-engine/actions/workflows/tests.yml/badge.svg)](https://github.com/geovanniandrade/gg-ai-engine/actions/workflows/tests.yml)

</div>

## Sobre

Núcleo reutilizável para análise documental assistida, com foco em privacidade e evidências verificáveis. Versão 0.2.0 experimental: 33 critérios de triagem em 15 categorias, classificação sugerida e confirmação humana. Referências iniciais não representam mapeamento integral dos frameworks. O validador de respostas de modelos continua limitado aos cinco critérios originais. Não é um modelo de IA e ainda não executa inferência. Integração WebLLM e Ollama planejada, sem código de terceiros incorporado.

## Funcionalidades

- Triagem textual local, sem dependências externas.
- Evidências literais com número da linha.
- Validação estrutural completa de futuras respostas de modelos e relevância textual das evidências.
- Sinalização conservadora de negações, ambiguidades e contradições textuais.
- Testes de regressão automatizados no GitHub Actions.
- Manifesto de modelos vazio por padrão.
- Revisão humana obrigatória; taxa de correspondência não é nota de conformidade.

## Executar

Node.js 20 ou superior:

```bash
git clone https://github.com/geovanniandrade/gg-ai-engine.git
cd gg-ai-engine
npm test
npm run demo
```

## Estrutura

| Diretório | Finalidade |
|---|---|
| src | Motor de regras e validação |
| models | Manifesto de modelos autorizados |
| tests | Testes unitários |
| examples | Documentos sintéticos |
| docs | Arquitetura e guia de IA local |

## Roadmap

- [x] Núcleo inicial de regras e evidências
- [ ] Auditoria completa do WebLLM e dependências
- [ ] Modelo homologado em português
- [ ] Inferência WebGPU
- [ ] Integração Ollama
- [ ] Extração PDF/DOCX e ampliação GRC
- [ ] Integração GG Policy Intelligence

[Arquitetura](docs/ARQUITETURA.md) · [Guia local](docs/OLLAMA.md) · [Segurança](SECURITY.md) · [Licença](LICENSE)

Nenhuma informação corporativa é incluída. Não utilize documentos sensíveis nesta fase experimental.
