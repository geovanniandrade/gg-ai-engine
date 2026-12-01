# Arquitetura

O núcleo JavaScript não tem dependências externas nem chamadas de rede. A triagem por regras é separada da futura inferência. O resultado contém indícios textuais, não decisões de conformidade. O consumidor deve validar evidências e exigir revisão humana antes de calcular cobertura.

## Próximas etapas
1. Fixar commit upstream do WebLLM, revisar licença e avisos, obter SBOM e examinar downloads, workers, WebAssembly e cache.
2. Selecionar modelo em português com licença compatível; fixar hashes de todos os artefatos.
3. Implementar adaptador WebGPU isolado, com limites de memória, tempo e cancelamento.
4. Autorizar somente origens de download conhecidas; testar tráfego de rede durante inferência. Não enviar documentos a servidores.
5. Implementar adaptador Ollama local com endpoint loopback, sem exposição LAN.
6. Validar resultados com documentos sintéticos, negações e prompt injection. Citações literais não comprovam adequação semântica.
7. Integrar versão fixada ao GG Policy Intelligence após homologação.

Não há fork nem código WebLLM incorporado nesta versão. PDF/DOCX e inferência real ainda não implementados.
