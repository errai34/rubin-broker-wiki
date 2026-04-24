import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';

const repoRoot = path.resolve(new URL('..', import.meta.url).pathname);
const brokerDir = path.join(repoRoot, 'content', 'brokers');
const outputFile = path.join(repoRoot, 'src', 'generated', 'brokers.generated.ts');

const requiredFields = [
  'title',
  'slug',
  'summary',
  'status_summary',
  'website',
  'access_methods',
  'open_source',
  'provides_cutouts',
  'provides_crossmatch',
  'provides_classification',
  'raw_alert_packet_access',
  'bulk_download',
  'science_tags',
  'confidence',
  'last_updated',
  'notes',
];

function normalizeLinks(input) {
  if (!Array.isArray(input)) {
    return [];
  }

  return input
    .filter((item) => item && item.label && item.url)
    .map((item) => ({
      label: String(item.label),
      url: String(item.url),
    }));
}

function normalizeStringArray(input) {
  if (!Array.isArray(input)) {
    return [];
  }

  return input.filter(Boolean).map((item) => String(item));
}

function normalizeDate(input) {
  if (input instanceof Date && !Number.isNaN(input.valueOf())) {
    return input.toISOString().slice(0, 10);
  }

  return String(input);
}

function assertFrontmatter(data, filePath) {
  for (const field of requiredFields) {
    if (data[field] === undefined) {
      throw new Error(`Missing required frontmatter field "${field}" in ${filePath}`);
    }
  }
}

async function main() {
  const entries = await fs.readdir(brokerDir, {withFileTypes: true});
  const brokerFiles = entries
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => /\.(md|mdx)$/.test(name))
    .filter((name) => name !== 'index.mdx')
    .sort();

  const brokers = [];

  for (const fileName of brokerFiles) {
    const absolutePath = path.join(brokerDir, fileName);
    const raw = await fs.readFile(absolutePath, 'utf8');
    const {data} = matter(raw);

    assertFrontmatter(data, absolutePath);

    brokers.push({
      title: String(data.title),
      slug: String(data.slug),
      summary: String(data.summary),
      status_summary: String(data.status_summary),
      aliases: normalizeStringArray(data.aliases),
      website: String(data.website),
      github: normalizeLinks(data.github),
      docs: normalizeLinks(data.docs),
      papers: normalizeLinks(data.papers),
      api_reference: normalizeLinks(data.api_reference),
      access_methods: normalizeStringArray(data.access_methods),
      open_source: String(data.open_source),
      provides_cutouts: String(data.provides_cutouts),
      provides_crossmatch: String(data.provides_crossmatch),
      provides_classification: String(data.provides_classification),
      raw_alert_packet_access: String(data.raw_alert_packet_access),
      bulk_download: String(data.bulk_download),
      science_tags: normalizeStringArray(data.science_tags),
      confidence: String(data.confidence),
      last_updated: normalizeDate(data.last_updated),
      notes: String(data.notes),
    });
  }

  brokers.sort((left, right) => left.title.localeCompare(right.title));

  const fileContents = `import type {BrokerRecord} from '../lib/brokerTypes';\n\nconst brokers: BrokerRecord[] = ${JSON.stringify(
    brokers,
    null,
    2,
  )};\n\nexport default brokers;\n`;

  await fs.writeFile(outputFile, fileContents);
  console.log(`Generated ${brokers.length} broker records at ${path.relative(repoRoot, outputFile)}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
