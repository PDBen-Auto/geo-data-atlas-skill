// Adapted from the original geo-data-atlas project by PDBen-Auto; public edition.
import { randomUUID } from 'node:crypto';
import { closeSync, mkdirSync, openSync, readFileSync, realpathSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const assets = fileURLToPath(new URL('../assets/', import.meta.url));
const marker = '__ATLAS_DATA__';
const root = fileURLToPath(new URL('../', import.meta.url));
const samples = ['service-equipment','charging-network','customer-deployments','annual-shipments'];
const idPattern = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
const colorPattern = /^#[A-Fa-f0-9]{6}$/;
const textLimit = 2000;
const dataOptions = {
  input: { type: 'string' },
  out: { type: 'string' },
  demo: { type: 'boolean' },
  help: { type: 'boolean', short: 'h' },
  sample: { type: 'string' },
  lang: { type: 'string', default: 'en' },
  force: { type: 'boolean' },
};

function requireValue(condition, path, message) {
  if (!condition) throw new Error(path + ' — ' + message);
}

function object(value, path, fields) {
  requireValue(value !== null && typeof value === 'object' && !Array.isArray(value), path, '需要 JSON 对象');
  for (const key of Object.keys(value)) {
    requireValue(fields.includes(key), path + '.' + key, '未知字段');
  }
}

function nonemptyText(value, path) {
  requireValue(typeof value === 'string' && value.trim() !== '' && value.length <= textLimit, path, '需要非空文本，最多 ' + textLimit + ' 字符');
}

function validDate(value, path) {
  requireValue(typeof value === 'string' && /^[1-9]\d{3}-\d{2}-\d{2}$/.test(value), path, '日期须为 YYYY-MM-DD');
  const date = new Date(value + 'T00:00:00.000Z');
  requireValue(!Number.isNaN(date.valueOf()) && date.toISOString().startsWith(value + 'T'), path, '日期无效');
}

function collection(value, path, allowEmpty = false) {
  requireValue(Array.isArray(value) && (allowEmpty || value.length > 0), path, allowEmpty ? '需要数组' : '需要非空数组');
}

function identifier(value, path) {
  requireValue(typeof value === 'string' && idPattern.test(value), path, 'ID 最多 64 字符，以英文字母或数字开头，可含下划线和连字符');
}

function quantity(value, path) {
  requireValue(typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= Number.MAX_SAFE_INTEGER, path, '需要非负有限数字，且不可大于 ' + Number.MAX_SAFE_INTEGER);
}

function metric(value, path) {
  object(value, path, ['label', 'unit']);
  nonemptyText(value.label, path + '.label');
  nonemptyText(value.unit, path + '.unit');
}

function collectIds(values, path, validateEntry) {
  collection(values, path);
  const ids = new Set();
  values.forEach((value, index) => {
    const itemPath = path + '[' + index + ']';
    validateEntry(value, itemPath);
    identifier(value.id, itemPath + '.id');
    requireValue(!ids.has(value.id), itemPath + '.id', 'ID 重复 ' + value.id);
    ids.add(value.id);
  });
  return ids;
}

function validateEntity(value, path) {
  object(value, path, ['id', 'name', 'color']);
  nonemptyText(value.name, path + '.name');
  if (value.color !== undefined) {
    requireValue(typeof value.color === 'string' && colorPattern.test(value.color), path + '.color', '颜色须为 #RRGGBB');
  }
}

function validateSource(value, path) {
  object(value, path, ['id', 'label', 'url']);
  nonemptyText(value.label, path + '.label');
  if (value.url === undefined) return;
  nonemptyText(value.url, path + '.url');
  const url = URL.canParse(value.url) ? new URL(value.url) : null;
  requireValue(url && /^https?:\/\//i.test(value.url) && !url.username && !url.password, path + '.url', '需要无账号凭据的 HTTP 或 HTTPS URL');
}

function validateSourcesForRecord(record, path, sources) {
  const hasValue = record.stock !== null || (record.flow !== null && record.flow !== undefined);
  collection(record.sourceIds, path + '.sourceIds', !hasValue);
  const unique = new Set();
  record.sourceIds.forEach((id, index) => {
    const itemPath = path + '.sourceIds[' + index + ']';
    identifier(id, itemPath);
    requireValue(sources.has(id), itemPath, '未声明的来源 ' + id);
    requireValue(!unique.has(id), itemPath, '来源重复 ' + id);
    unique.add(id);
  });
}

function validateRecord(record, path, context) {
  object(record, path, ['country', 'entity', 'year', 'stock', 'stockRange', 'stockDate', 'flow', 'sourceIds', 'note']);
  requireValue(typeof record.country === 'string' && context.countries.has(record.country), path + '.country', '使用包内地理数据支持的三字母国家或地区代码');
  requireValue(typeof record.entity === 'string' && context.entities.has(record.entity), path + '.entity', '使用已声明的实体 ID');
  requireValue(Number.isInteger(record.year) && record.year >= 1000 && record.year <= 9999, path + '.year', '年份须为四位整数');
  if (record.stock !== null) quantity(record.stock, path + '.stock');
  if (record.flow !== undefined) {
    requireValue(context.allowFlow, path + '.flow', '先在数据集顶层定义新增指标 flow');
    if (record.flow !== null) quantity(record.flow, path + '.flow');
  }
  if (record.stockRange !== undefined) {
    const boundsPath = path + '.stockRange';
    requireValue(record.stock !== null && Array.isArray(record.stockRange) && record.stockRange.length === 2, boundsPath, '须已有数值型存量，并填写 [下界, 上界]');
    const [low, high] = record.stockRange;
    quantity(low, boundsPath + '[0]');
    quantity(high, boundsPath + '[1]');
    requireValue(low <= record.stock && record.stock <= high, boundsPath, '区间须包含存量值');
  }
  if (record.stockDate !== undefined) {
    validDate(record.stockDate, path + '.stockDate');
    requireValue(record.stock !== null && Number(record.stockDate.slice(0, 4)) === record.year, path + '.stockDate', '须已有数值型存量，日期年份须与记录年份一致');
  }
  validateSourcesForRecord(record, path, context.sources);
  if (record.note !== undefined) nonemptyText(record.note, path + '.note');

  const key = [record.country, record.entity, record.year].join('/');
  requireValue(!context.keys.has(key), path, '同一国家、实体和年份出现多条记录 ' + key);
  context.keys.add(key);
}

function validateDataset(dataset, world) {
  object(dataset, 'dataset', ['schemaVersion', 'title', 'subtitle', 'asOf', 'stock', 'flow', 'entities', 'sources', 'records', 'sample']);
  requireValue(dataset.schemaVersion === 1, 'dataset.schemaVersion', '当前只支持 schemaVersion 1');
  nonemptyText(dataset.title, 'dataset.title');
  if (dataset.subtitle !== undefined) nonemptyText(dataset.subtitle, 'dataset.subtitle');
  validDate(dataset.asOf, 'dataset.asOf');
  if (dataset.sample !== undefined) requireValue(typeof dataset.sample === 'boolean', 'dataset.sample', '需要布尔值 true 或 false');
  metric(dataset.stock, 'dataset.stock');
  if (dataset.flow !== undefined) metric(dataset.flow, 'dataset.flow');
  const context = {
    countries: new Set(world.map(country => country.id).filter(id => typeof id === 'string' && /^[A-Z]{3}$/.test(id))),
    entities: collectIds(dataset.entities, 'dataset.entities', validateEntity),
    sources: collectIds(dataset.sources, 'dataset.sources', validateSource),
    allowFlow: dataset.flow !== undefined,
    keys: new Set(),
  };
  requireValue(context.countries.size > 0, 'assets/world.json', '找不到可用的三字母国家代码');
  collection(dataset.records, 'dataset.records');
  dataset.records.forEach((record, index) => validateRecord(record, 'dataset.records[' + index + ']', context));
}

function readJson(path) {
  const input = readFileSync(path, 'utf8').replace(/^\uFEFF/, '');
  try {
    return JSON.parse(input);
  } catch (error) {
    throw new Error(path + ' — 无效 JSON。' + error.message);
  }
}

function safeJson(data) {
  const replacement = {
    '<': '\\u003c',
    '>': '\\u003e',
    '&': '\\u0026',
    '\u2028': '\\u2028',
    '\u2029': '\\u2029',
  };
  return JSON.stringify(data).replace(/[<>&\u2028\u2029]/g, character => replacement[character]);
}

function existingPath(path) {
  try {
    return realpathSync(path);
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

function writeAtlas(input, output, language, force) {
  const templatePath = join(assets, 'atlas-' + language + '.html');
  requireValue(!resolve(output).startsWith(resolve(assets) + '/'.replace('/', process.platform === 'win32' ? '\\' : '/')), '--out', 'Package assets cannot be overwritten.');
  const existing = existingPath(output);
  if (existing) {
    requireValue(force, '--out', 'File exists. Choose a new path or pass --force after reviewing it.');
    const protectedPaths = [input, templatePath, join(assets, 'world.json')].map(existingPath);
    requireValue(!protectedPaths.includes(existing), '--out', '请选择独立的 HTML 输出路径');
  }
  const world = readJson(join(assets, 'world.json'));
  requireValue(Array.isArray(world), 'assets/world.json', '需要国家几何数据数组');
  const dataset = readJson(input);
  validateDataset(dataset, world);

  const template = readFileSync(templatePath, 'utf8');
  const start = template.indexOf(marker);
  requireValue(start !== -1 && start === template.lastIndexOf(marker), 'assets/atlas.html', '模板必须包含一个数据占位符');
  const html = template.replace(marker, () => safeJson({ dataset, world }));
  const folder = dirname(output);
  mkdirSync(folder, { recursive: true });
  const temporary = join(folder, '.atlas-' + randomUUID() + '.tmp');
  let owned = false;
  try {
    const descriptor = openSync(temporary, 'wx');
    owned = true;
    try {
      writeFileSync(descriptor, html, 'utf8');
    } finally {
      closeSync(descriptor);
    }
    renameSync(temporary, output);
  } finally {
    if (owned) rmSync(temporary, { force: true });
  }
}

function main() {
  const { values } = parseArgs({ options: dataOptions });
  if (values.help) {
    console.log('Geo Data Atlas 1.0.0-public | Node.js >=18.17 | no npm dependencies\nnode scripts/build.mjs --input dataset.json --out atlas.html [--lang en|zh-CN] [--force]\nnode scripts/build.mjs --sample service-equipment --out atlas.html [--lang en|zh-CN]\nSamples: ' + samples.join(', ') + '\n--demo (R65 exact reproduction) is not distributed in this public edition.');
    return;
  }
  requireValue(!values.demo, '--demo', 'R65 exact reproduction is unavailable in the public edition. Original vehicle HTML, data, images and video are not distributed. Use --sample or --input.');
  requireValue(['en','zh-CN'].includes(values.lang), '--lang', 'Choose en or zh-CN. Dataset text is preserved, not automatically translated.');
  requireValue(values.out && extname(basename(values.out)).toLowerCase() === '.html', '--out', 'An .html output path is required.');
  requireValue(Boolean(values.input) !== Boolean(values.sample), 'arguments', 'Choose exactly one of --input or --sample.');
  if (values.sample) requireValue(samples.includes(values.sample), '--sample', 'Unknown synthetic sample.');
  const input = values.input ? resolve(values.input) : join(root,'references','examples',values.sample + (values.lang === 'zh-CN' ? '.zh-CN' : '') + '.json');
  const output = resolve(values.out);
  writeAtlas(input, output, values.lang, values.force);
  console.log(output);
}

try {
  main();
} catch (error) {
  console.error('生成失败。' + error.message);
  process.exitCode = 1;
}
