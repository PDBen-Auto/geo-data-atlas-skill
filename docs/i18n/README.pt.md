# Geo Data Atlas

<!-- atlas-repro-20261209:start -->

Teste voluntário de reprodução de sete dias: após gerar o exemplo sintético abaixo, abra uma Issue com `[atlas-repro-20261209]` no título. Informe idioma, versões de OS/Node, entrada (Profile, diretório ou repositório), distinção zero/desconhecido, comparação do mesmo ano e etapa bloqueada. Compartilhe apenas trecho sem dados sensíveis, sem dados de clientes, fontes privadas, tokens ou caminhos locais. Nenhum Star ou comprovante de instalação é solicitado. A interface continua em inglês/chinês. A janela termina sete dias após o lançamento público verificado; depois vale o suporte comum.

[Issues](https://github.com/PDBen-Auto/geo-data-atlas-skill/issues/new?title=%5Batlas-repro-20261209%5D)

<!-- atlas-repro-20261209:end -->


[English](../../README.md) · [简体中文](../../docs/i18n/README.zh-CN.md) · [日本語](../../docs/i18n/README.ja.md) · [한국어](../../docs/i18n/README.ko.md) · [Deutsch](../../docs/i18n/README.de.md) · [Français](../../docs/i18n/README.fr.md) · [Español](../../docs/i18n/README.es.md) · [Português](../../docs/i18n/README.pt.md)

**Compare estoques nacionais e quantidades anuais num globoHTML offline.**

Para equipes deserviço, canais, implantação epesquisa com agregados autorizados. JSON país×entidade×ano gera globo, detalhes com fontes e comparação do mesmoano.

[Abrir caso e resultado em inglês](https://pdben-auto.github.io/geo-data-atlas-skill/en/index.html) · [Caso em chinês](https://pdben-auto.github.io/geo-data-atlas-skill/zh-CN/index.html)

`geo-data-atlas` · `1.0.0-public`

## Por que escolher

Separe a base ativa do trabalho de instalaçõesanuais. Noexemplo fictício2025: EUA13.200/1.580 e Índia1.910/1.220. São números didáticos, não oportunidades reais.

- UmHTML inclui dados, geometria ecódigo; semservidor, chaveAPI, mapas emtiles online ou instalaçãonpm.
- Zero confirmado e desconhecido continuam distintos: Canadá0/desconhecido, Japãodesconhecido/desconhecido. Intervalos, datas efontes visíveis.
- Somente mesmaentidade/ano com doisvalores entra no pareamento:5dos8países decompressores2025.

## Comparação da mesma tarefa

Tarefa comparada: unir os mesmos dados fictícios numa planilha e produzir doisgráficos estáticos. Oatlas sincroniza entidade/ano/métrica epaís. Planilhas são melhores para fórmulas/edição emmassa; GIS para geometria precisa. Nenhuma vantagem medida de tempo, custo ou precisão é alegada.

## Instalação e execução

Use orepositório completo como pastaSkill apenas com os direitos necessários. Clone emlocal separado e copie tudo para asSkills doAgent; Codex normalmente~/.codex/skills/geo-data-atlas. Não sobrescreva versãoexistente. Pode ser necessária novasessão; cópia não comprova detecção ou compatibilidade.

```shell
git clone https://github.com/PDBen-Auto/geo-data-atlas-skill.git
cd geo-data-atlas-skill
node scripts/build.mjs --sample service-equipment --lang en --out atlas.html
node scripts/build.mjs --input references/examples/charging-network.json --lang en --out charging.html
node --test tests/*.test.mjs
```

## Dependências

Node.js≥18.17, módulos nativos; navegadorJavaScript/Canvas. Ogerador dispensa conta, API, instalaçãonpm emodelo. CustosAgent/modelo são dousuário. UI somenteinglês/chinêssimplificado; oitoguias não significam oitoUI. Alguns errosCLI emchinês; textos deentrada não são traduzidos.

## Entradas

JSON UTF-8 schemaVersion1: título/asOf, métricas/unidades, entidades, fontes declaradas e registros país/entidade/ano únicos. stock=número/null; flowanual opcional. 0=zero confirmado, null=desconhecido. Valores exigem sourceIds. ConvertaCSV/Excel após conferir escopo estatístico.

[JSON schema](../../references/input-schema.md) · [Synthetic input](../../references/examples/service-equipment.json)

## Saídas

UmHTML incorpora todas asentradas, geometria ecódigo. Confira confidencialidade antes decompartilhar. Entrada inválida falha antes deescrever. Saídaexistente exige--force; entrada/ativos protegidos. Mapa limitado a177unidadesNaturalEarth.

## Uso e verificação

PedidoAgent: “Use$geo-data-atlas com meuJSONautorizado de baseativa/instalaçõesanuais; preserve zeros, desconhecidos efontes”. Verifique doispaíses, ano/entidade, zero/ausente, intervalo, fonte eparesdomesmoano antes deentregar.

Resultado:5pares/8países. EUA13.200/1.580, Índia1.910/1.220, Canadá0/desconhecido, Japãodesconhecido/desconhecido. Semconclusão causal/comercial. Oexemplo sóanual abre omapaanual.

[Reproducible case and same-task comparison](../../references/case-guide.md)

## Mudanças e limites

Ediçãopública1.0.0-public semHTMLveicularR65, CSVdepesquisa, imagens/dados embutidos ou vídeo originais. --demo falha explicitamente; --sample gera casosfictícios e não reproduzR65. Sempesquisa demercado, estimativa deausentes, inferência crescimento/ROI ou comprovação deuso.

## Direitos e atribuição

Nenhuma nova licença desoftware foi escolhida. Visibilidadepública não concede reutilização/redistribuição. LeiaRIGHTS.md e obtenha aspermissões. NaturalEarth tem termos próprios dedomíniopúblico. Mantida atribuiçãoPDBen-Auto; exemplos novos efictícios.

[RIGHTS.md](../../RIGHTS.md) · [Natural Earth provenance](../../THIRD_PARTY_NOTICES.md)

[Skill entry](../../SKILL.md) · [Issues: report a redacted input and exact failing step](https://github.com/PDBen-Auto/geo-data-atlas-skill/issues)

[Product claim evidence](../../references/product-evidence.md)


## Utilizadores e motivo para escolher

This guide is for research teams that need an offline, source-aware country-level atlas. Choose it when zero, missing and same-year comparisons must remain explicit. Inputs are authorized country-level JSON with source, year and unit fields. Outputs are a reproducible offline HTML atlas and validation notes. Public samples are synthetic, original R65 assets are excluded, and redistribution rights for third-party data must be verified.


## Escolha, caso e limites

Escolha este fluxo quando zero, ausência e comparações do mesmo ano precisarem permanecer distintos. O caso público mostra o percurso e a validação com dados sintéticos. Os materiais originais R65 e dados de terceiros sem direitos confirmados ficam excluídos.
