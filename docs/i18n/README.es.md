# Geo Data Atlas

<!-- atlas-repro-20261209:start -->

Prueba voluntaria de reproducción de siete días: tras generar el ejemplo sintético de abajo, abre una Issue con `[atlas-repro-20261209]` en el título. Indica idioma, versiones de OS/Node, entrada (Profile, directorio o repositorio), distinción cero/desconocido, comparación del mismo año y paso bloqueado. Comparte solo un extracto depurado, sin datos de clientes, fuentes privadas, tokens ni rutas locales. No se solicitan Stars ni pruebas de instalación. La interfaz sigue en inglés/chino. La ventana termina siete días después del lanzamiento público verificado; después se admite soporte normal.

[Issues](https://github.com/PDBen-Auto/geo-data-atlas-skill/issues/new?title=%5Batlas-repro-20261209%5D)

<!-- atlas-repro-20261209:end -->


[English](../../README.md) · [简体中文](../../docs/i18n/README.zh-CN.md) · [日本語](../../docs/i18n/README.ja.md) · [한국어](../../docs/i18n/README.ko.md) · [Deutsch](../../docs/i18n/README.de.md) · [Français](../../docs/i18n/README.fr.md) · [Español](../../docs/i18n/README.es.md) · [Português](../../docs/i18n/README.pt.md)

**Compara existencias por país y cantidades anuales en un globoHTML sin conexión.**

Para equipos de servicio, canales, despliegue e investigación con agregados autorizados. UnJSON país×entidad×año se convierte en globo, detalles con fuentes y comparación del mismo año.

[Abrir caso y resultado en inglés](https://pdben-auto.github.io/geo-data-atlas-skill/en/index.html) · [Caso en chino](https://pdben-auto.github.io/geo-data-atlas-skill/zh-CN/index.html)

`geo-data-atlas` · `1.0.0-public`

## Por qué elegirlo

Separa la base activa del trabajo de instalaciones anuales. En el ejemplo ficticio2025, EE.UU.13.200/1.580 e India1.910/1.220. Son cifras didácticas, no oportunidades reales.

- Un únicoHTML incluye datos, geometría y código: sinservidor, claveAPI, teselasenlínea ni instalaciónnpm.
- Distingue cero confirmado de desconocido: Canadá0/desconocido, Japóndesconocido/desconocido. Muestra intervalos, fechas y fuentes.
- Solo empareja la mismaentidad/año con ambosvalores:5de8países para compresores2025.

## Comparación de la misma tarea

Tarea comparada: unir manualmente los mismos datos ficticios en una hoja y crear dosgráficos estáticos. Elatlas sincroniza entidad/año/métrica y país. La hoja es mejor para fórmulas/edición masiva; GIS para geometría precisa. No se afirma ventaja medida de tiempo, coste o precisión.

## Instalación y ejecución

Usa el repositorio completo como carpetaSkill solo si tienes los derechos necesarios. Clona en unaubicación separada y copia todo al directorioSkills delAgent; Codex suele usar~/.codex/skills/geo-data-atlas. Evita sobrescribir versiones. Puede requerir una sesión nueva; copiar no demuestra detección ni compatibilidad.

```shell
git clone https://github.com/PDBen-Auto/geo-data-atlas-skill.git
cd geo-data-atlas-skill
node scripts/build.mjs --sample service-equipment --lang en --out atlas.html
node scripts/build.mjs --input references/examples/charging-network.json --lang en --out charging.html
node --test tests/*.test.mjs
```

## Dependencias

Node.js≥18.17, módulos incorporados; navegadorJavaScript/Canvas. Elgenerador no necesita cuenta, API, npmInstall ni modelo. Los costesAgent/modelo son delusuario. UI soloinglés/chinosimplificado; ochoguías no implican ochoUI. Algunos erroresCLI están enchino; el texto deentrada no se traduce.

## Entradas

JSON UTF-8 schemaVersion1: título/asOf, métricas/unidades, entidades, fuentes declaradas y filas país/entidad/año únicas. stock es número/null; flowanual opcional. 0=cero confirmado, null=desconocido. Los valores necesitan sourceIds. ConvierteCSV/Excel tras revisar alcance estadístico.

[JSON schema](../../references/input-schema.md) · [Synthetic input](../../references/examples/service-equipment.json)

## Salidas

UnHTML incrusta todas las entradas, geometrías ycódigo. Revisa confidencialidad antes de compartir. Entradasinválidas fallan antes deescribir. Archivoexistente requiere--force; entrada/activos protegidos. Mapa limitado a177unidadesNaturalEarth.

## Uso y comprobación

PeticiónAgent: «Usa$geo-data-atlas con miJSONautorizado de baseactiva/instalacionesanuales; conserva ceros, desconocidos yfuentes». Comprueba dospaíses, año/entidad, cero/faltante, intervalo, fuente yparesdelmismoaño.

Resultado:5pares/8países. EE.UU.13.200/1.580, India1.910/1.220, Canadá0/desconocido, Japóndesconocido/desconocido. Sinconclusióncausal/comercial. Elcasosoloanual abre elmapaanual.

[Reproducible case and same-task comparison](../../references/case-guide.md)

## Cambios y límites

Ediciónpública1.0.0-public sinHTMLvehículosR65, CSVdeinvestigación, imágenes/datos incrustados ni vídeo originales. --demo falla explícitamente; --sample genera casosficticios, no reproduceR65. No investiga mercados, estima faltantes, deduce crecimiento/ROI ni prueba uso real.

## Derechos y atribución

No se ha elegido una nueva licencia desoftware. La visibilidadpública no concede reutilización/redistribución. LeeRIGHTS.md y consigue los permisos necesarios. NaturalEarth tiene condiciones propias dedominiopúblico. Se conserva PDBen-Auto; ejemplosficticios redactados para estaedición.

[RIGHTS.md](../../RIGHTS.md) · [Natural Earth provenance](../../THIRD_PARTY_NOTICES.md)

[Skill entry](../../SKILL.md) · [Issues: report a redacted input and exact failing step](https://github.com/PDBen-Auto/geo-data-atlas-skill/issues)

[Product claim evidence](../../references/product-evidence.md)


## Usuarios y motivo de elección

This guide is for research teams that need an offline, source-aware country-level atlas. Choose it when zero, missing and same-year comparisons must remain explicit. Inputs are authorized country-level JSON with source, year and unit fields. Outputs are a reproducible offline HTML atlas and validation notes. Public samples are synthetic, original R65 assets are excluded, and redistribution rights for third-party data must be verified.


## Elección, caso y límites

Elige este flujo cuando debas distinguir cero, ausencia y comparaciones del mismo año. El caso público muestra el recorrido y la validación con datos sintéticos. Se excluyen los materiales originales R65 y los datos de terceros sin derechos confirmados.
