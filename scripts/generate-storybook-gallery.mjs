#!/usr/bin/env node
/**
 * Generates the Storybook component gallery MDX pages from the colocated
 * *.component.stories.ts files.
 *
 * - .storybook/gallery/overview.mdx   : categorized, responsive visual index
 *   across every module (global Storybook sidebar: Gallery › Overview).
 * - .storybook/gallery/overlays.mdx   : dialog/modal components (appendTo="body")
 *   shown one per iframe so open modals don't cover the gallery.
 * - .storybook/modules/<module>/gallery/overview.mdx : module-scoped gallery for
 *   each per-module Storybook instance (Gallery › Overview).
 * - .storybook/modules/<module>/gallery/overlays.mdx : module-scoped overlays
 *   (only written when that module has overlay stories).
 *
 * Run: node scripts/generate-storybook-gallery.mjs
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve, basename, dirname, relative } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const MODULES = resolve(ROOT, 'modules');
const GALLERY = resolve(ROOT, '.storybook', 'gallery');

const OVERLAY_BASES = new Set([
  'confirm-dialog',
  'settle-modal',
  'order-return-items-dialog',
  'record-payment-dialog',
]);

const MODULE_ORDER = [
  'ui',
  'catalog',
  'customers',
  'financial',
  'inventory',
  'procurement',
  'sales',
];

const CATEGORY_ORDER = [
  'Headers & Navigation',
  'Lists & Tables',
  'Panels & Cards',
  'Forms & Filters',
  'Data Visualization & Progress',
  'Feedback & Overlays',
];

const FULL_WIDTH_BASES = new Set([
  'table',
  'navigation-menu',
  'details-toolbar',
  'details-skeleton',
  'list-skeleton',
  'settlements-tab',
  'product-details-info-panel',
  'product-details-orders-panel',
  'financial-obligation-list',
  'financial-obligation-overview-card',
]);

const COMPACT_BASES = new Set([
  'button',
  'tag',
  'divider',
  'label',
  'skeleton',
  'float-label',
  'autosearch',
]);

function pascalWords(kebab) {
  return kebab
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function aliasOf(kebab) {
  return kebab
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function classifyComponent(baseName) {
  let category = 'Feedback & Overlays';

  if (
    baseName.endsWith('-header') ||
    baseName.includes('breadcrumb') ||
    baseName.startsWith('navigation-') ||
    baseName.startsWith('sidebar') ||
    baseName.startsWith('toolbar') ||
    baseName.startsWith('page-header') ||
    baseName === 'details-toolbar' ||
    baseName === 'tabs' ||
    baseName.startsWith('tab-') ||
    baseName === 'tab'
  ) {
    category = 'Headers & Navigation';
  } else if (
    baseName.endsWith('-list') ||
    baseName.endsWith('-metrics-list') ||
    baseName === 'table' ||
    baseName.startsWith('table-') ||
    baseName === 'list' ||
    baseName.startsWith('list-') ||
    baseName.startsWith('paginator') ||
    baseName === 'financial-obligation-list'
  ) {
    category = 'Lists & Tables';
  } else if (
    baseName.endsWith('-form') ||
    baseName.endsWith('-filter-panel') ||
    baseName.startsWith('autocomplete') ||
    baseName.startsWith('checkbox') ||
    baseName.startsWith('radio-') ||
    baseName.startsWith('select') ||
    baseName.startsWith('listbox') ||
    baseName.startsWith('option') ||
    baseName.endsWith('-input') ||
    baseName.startsWith('input-') ||
    baseName === 'float-label' ||
    baseName === 'label' ||
    baseName.startsWith('label-') ||
    baseName === 'autosearch'
  ) {
    category = 'Forms & Filters';
  } else if (
    baseName.endsWith('-panel') ||
    baseName.endsWith('-tab') ||
    baseName.endsWith('-card') ||
    baseName.endsWith('-profile') ||
    baseName.endsWith('-info') ||
    baseName.endsWith('-lines') ||
    baseName.includes('-summary') ||
    baseName === 'card' ||
    baseName.startsWith('card-') ||
    baseName.startsWith('stat-') ||
    baseName === 'kpi-card' ||
    baseName === 'surface-card' ||
    baseName === 'error-card'
  ) {
    category = 'Panels & Cards';
  } else if (
    baseName.startsWith('chart') ||
    baseName.startsWith('progress-') ||
    baseName.startsWith('step') ||
    baseName.startsWith('timeline') ||
    baseName.endsWith('-progress')
  ) {
    category = 'Data Visualization & Progress';
  }

  let layout = 'default';
  if (
    FULL_WIDTH_BASES.has(baseName) ||
    baseName.endsWith('-list') ||
    baseName.endsWith('-metrics-list') ||
    baseName.endsWith('-panel') ||
    baseName.endsWith('-tab') ||
    baseName.endsWith('-form') ||
    baseName.endsWith('-header') ||
    baseName.endsWith('-lines') ||
    baseName.endsWith('-progress')
  ) {
    layout = 'full';
  } else if (
    COMPACT_BASES.has(baseName) ||
    baseName.includes('breadcrumb') ||
    baseName.endsWith('-icon') ||
    baseName.endsWith('-dot') ||
    baseName.endsWith('-badge') ||
    baseName.endsWith('-label') ||
    baseName.endsWith('-separator') ||
    baseName.endsWith('-title') ||
    baseName.endsWith('-description') ||
    baseName.endsWith('-actions') ||
    baseName.endsWith('-media') ||
    baseName.endsWith('-prefix') ||
    baseName.endsWith('-suffix')
  ) {
    layout = 'compact';
  }

  return { category, layout };
}

function findStoryFiles(directory, collected = []) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) {
      findStoryFiles(fullPath, collected);
    } else if (entry.isFile() && entry.name.endsWith('.component.stories.ts')) {
      collected.push(fullPath);
    }
  }
  return collected;
}

function firstExport(filePath) {
  const fileText = readFileSync(filePath, 'utf8');
  const match = fileText.match(/^export const (\w+)/m);
  return match ? match[1] : null;
}

function componentBase(filePath) {
  return basename(filePath, '.component.stories.ts');
}

function importPath(filePath, fromDirectory) {
  const relativePath = relative(fromDirectory, filePath).replace(/\.ts$/, '');
  return `'${relativePath.split('\\').join('/')}'`;
}

function extractSubfeature(filePath, moduleName) {
  const parts = relative(MODULES, filePath).split(/[\\/]/);
  // Expect: <module>/src/<subfeature>/components/...
  if (
    parts[0] === moduleName &&
    parts[1] === 'src' &&
    parts[2] &&
    parts[2] !== 'components' &&
    parts[2] !== 'ui' &&
    parts[2] !== 'shared' &&
    parts[3] === 'components'
  ) {
    return pascalWords(parts[2]);
  }
  return null;
}

function assignUniqueAliases(items) {
  const baseCounts = new Map();
  for (const item of items) {
    const candidate = aliasOf(item.base);
    baseCounts.set(candidate, (baseCounts.get(candidate) || 0) + 1);
  }

  const usedAliases = new Set();
  return items.map((item) => {
    const baseAlias = aliasOf(item.base);
    let alias = baseAlias;
    let displayTitle = pascalWords(item.base);

    if ((baseCounts.get(baseAlias) || 0) > 1) {
      const parentSegments = relative(MODULES, dirname(item.file))
        .split(/[\\/]/)
        .filter((segment) => segment && segment !== 'src' && segment !== 'components');
      const qualifierSegment =
        parentSegments.find((segment) => segment !== item.base && segment !== item.module) ||
        parentSegments[parentSegments.length - 1] ||
        item.module;
      const qualifiedAlias = `${aliasOf(qualifierSegment)}${baseAlias}`;
      alias = qualifiedAlias;
      displayTitle = `${pascalWords(item.base)} (${pascalWords(qualifierSegment)})`;
    }

    let suffix = 2;
    while (usedAliases.has(alias)) {
      alias = `${baseAlias}${suffix}`;
      suffix += 1;
    }
    usedAliases.add(alias);

    const { category, layout } = classifyComponent(item.base);
    const subfeature = extractSubfeature(item.file, item.module);
    return {
      ...item,
      alias,
      displayTitle,
      category,
      layout,
      subfeature,
    };
  });
}

const storyFiles = findStoryFiles(MODULES);
const byModule = {};
for (const filePath of storyFiles) {
  const relativeToModules = relative(MODULES, filePath);
  const moduleName = relativeToModules.split(/[\\/]/)[0];
  const baseName = componentBase(filePath);
  const storyName = firstExport(filePath);
  if (!storyName) continue;
  if (!byModule[moduleName]) {
    byModule[moduleName] = [];
  }
  byModule[moduleName].push({
    file: filePath,
    base: baseName,
    story: storyName,
    module: moduleName,
  });
}

for (const moduleName of Object.keys(byModule)) {
  byModule[moduleName].sort((firstItem, secondItem) =>
    firstItem.base.localeCompare(secondItem.base),
  );
}

function introText(moduleFilter) {
  const moduleLabel = moduleFilter ? pascalWords(moduleFilter) : null;
  if (moduleLabel) {
    return `# Component Gallery — ${moduleLabel}\n\nOrganized, responsive preview of every presentational component in the \`${moduleLabel}\` module. Wide tables, panels, headers, and forms span the full row for readability, while compact primitives adapt to a multi-column grid.`;
  }
  return `# Component Gallery\n\nAn organized, responsive visual index of every presentational component in Invoria Web. Components are grouped by module and UI category, with full-width slots for tables, panels, headers, and forms.\n\nUse the Storybook sidebar to open any component's docs page (e.g. \`UI/KpiCard › Docs\`) and inspect every variant.`;
}

function renderCard(item, forceFull = false) {
  const effectiveLayout = forceFull ? 'full' : item.layout;
  const spanClass =
    effectiveLayout === 'full'
      ? ' sb-gallery-card--full'
      : effectiveLayout === 'wide'
        ? ' sb-gallery-card--wide'
        : effectiveLayout === 'compact'
          ? ' sb-gallery-card--compact'
          : '';
  const cardId = `card-${slugify(item.module)}-${slugify(item.alias)}`;
  const subfeaturePill = item.subfeature
    ? `\n        <span className="sb-gallery-subfeature">${item.subfeature}</span>`
    : '';
  return `  <div className="sb-gallery-card${spanClass}" id="${cardId}">
    <div className="sb-gallery-card-header">
      <div className="sb-gallery-title">${item.displayTitle}</div>
      <div className="sb-gallery-card-meta">${subfeaturePill}
        <span className="sb-gallery-badge">${item.story}</span>
      </div>
    </div>
    <div className="sb-gallery-story">
      <Story of={${item.alias}.${item.story}} meta={${item.alias}} />
    </div>
  </div>`;
}

function renderGroup(label, className, cardsMarkup, showLabel) {
  const labelMarkup = showLabel
    ? `    <div className="sb-gallery-group-label">${label}</div>\n`
    : '';
  return `  <div className="sb-gallery-group">\n${labelMarkup}    <div className="${className}">\n${cardsMarkup}\n    </div>\n  </div>`;
}

function compareBySubfeatureAndTitle(firstItem, secondItem) {
  const subfeatureCompare = (firstItem.subfeature || '').localeCompare(secondItem.subfeature || '');
  if (subfeatureCompare !== 0) {
    return subfeatureCompare;
  }
  return firstItem.displayTitle.localeCompare(secondItem.displayTitle);
}

function renderCategorySection(categoryName, categoryItems, sectionPrefix) {
  const anchorId = `${sectionPrefix}-${slugify(categoryName)}`;
  const compactItems = categoryItems
    .filter((item) => item.layout === 'compact')
    .sort(compareBySubfeatureAndTitle);
  const rawDefaultItems = categoryItems
    .filter((item) => item.layout === 'default' || item.layout === 'wide')
    .sort(compareBySubfeatureAndTitle);
  const fullItems = categoryItems
    .filter((item) => item.layout === 'full')
    .sort(compareBySubfeatureAndTitle);

  // Avoid wrapping a single default-width card inside a 2-column grid.
  const gridItems = rawDefaultItems.length > 1 ? rawDefaultItems : [];
  const stackItems = rawDefaultItems.length === 1 ? [...rawDefaultItems, ...fullItems] : fullItems;

  const groupCount =
    (compactItems.length ? 1 : 0) + (gridItems.length ? 1 : 0) + (stackItems.length ? 1 : 0);
  const showLabels = groupCount > 1;

  const blocks = [];
  if (compactItems.length) {
    blocks.push(
      renderGroup(
        'Compact primitives',
        'sb-gallery-grid sb-gallery-grid--compact',
        compactItems.map((item) => renderCard(item)).join('\n'),
        showLabels,
      ),
    );
  }
  if (gridItems.length) {
    blocks.push(
      renderGroup(
        'Standard cards',
        'sb-gallery-grid',
        gridItems.map((item) => renderCard(item)).join('\n'),
        showLabels,
      ),
    );
  }
  if (stackItems.length) {
    blocks.push(
      renderGroup(
        'Full-width views',
        'sb-gallery-stack',
        stackItems.map((item) => renderCard(item, true)).join('\n'),
        showLabels,
      ),
    );
  }

  return `<div className="sb-gallery-category" id="${anchorId}">
  <div className="sb-gallery-category-header">
    <h3 className="sb-gallery-category-title">${categoryName}</h3>
    <span className="sb-gallery-count">${categoryItems.length}</span>
  </div>
  <div className="sb-gallery-category-body">
${blocks.join('\n')}
  </div>
</div>`;
}

function buildOverview(moduleFilter, fromDirectory) {
  const modules = moduleFilter ? [moduleFilter] : MODULE_ORDER;
  const rawItems = [];

  for (const moduleName of modules) {
    const filtered = (byModule[moduleName] || []).filter((item) => !OVERLAY_BASES.has(item.base));
    rawItems.push(...filtered);
  }

  const resolvedItems = assignUniqueAliases(rawItems);
  const imports = resolvedItems.map(
    (item) => `import * as ${item.alias} from ${importPath(item.file, fromDirectory)};`,
  );

  const tocLinks = [];
  const sections = [];
  const totalCount = resolvedItems.length;
  const subfeatureSet = new Set(resolvedItems.map((item) => item.subfeature).filter(Boolean));
  let totalCategoryCount = 0;

  for (const moduleName of modules) {
    const moduleItems = resolvedItems.filter((item) => item.module === moduleName);
    if (!moduleItems.length) continue;

    const moduleLabel = pascalWords(moduleName);
    const moduleSlug = slugify(moduleName);

    const groupedByCategory = new Map();
    for (const categoryName of CATEGORY_ORDER) {
      const matchingItems = moduleItems.filter((item) => item.category === categoryName);
      if (matchingItems.length) {
        groupedByCategory.set(categoryName, matchingItems);
      }
    }
    totalCategoryCount += groupedByCategory.size;

    if (moduleFilter) {
      for (const [categoryName, categoryItems] of groupedByCategory.entries()) {
        const anchorId = `${moduleSlug}-${slugify(categoryName)}`;
        tocLinks.push(
          `<li><a href="#${anchorId}">${categoryName} <span className="sb-gallery-count">${categoryItems.length}</span></a></li>`,
        );
      }
    } else {
      tocLinks.push(
        `<li><a href="#${moduleSlug}">${moduleLabel} <span className="sb-gallery-count">${moduleItems.length}</span></a></li>`,
      );
    }

    const categoryBlocks = [];
    for (const [categoryName, categoryItems] of groupedByCategory.entries()) {
      categoryBlocks.push(renderCategorySection(categoryName, categoryItems, moduleSlug));
    }

    sections.push(`<section className="sb-gallery-module" id="${moduleSlug}">
  <div className="sb-gallery-module-header">
    <h2>${moduleLabel}</h2>
    <span className="sb-gallery-count">${moduleItems.length} components</span>
  </div>

${categoryBlocks.join('\n\n')}
</section>`);
  }

  const tocMarkup = tocLinks.length
    ? `<ul className="sb-gallery-toc">\n  ${tocLinks.join('\n  ')}\n</ul>`
    : '';

  return `import { Meta, Story } from '@storybook/addon-docs/blocks';
${imports.join('\n')}

<Meta title="Gallery/Overview" />

<div className="sb-gallery-wrap">

${introText(moduleFilter)}

<div className="sb-gallery-stats">
  <span className="sb-gallery-count">${totalCount} components</span>
  <span className="sb-gallery-count">${totalCategoryCount} categories</span>
  <span className="sb-gallery-count">${moduleFilter ? (subfeatureSet.size > 1 ? `${subfeatureSet.size} sub-features` : '1 module') : `${sections.length} modules`}</span>
</div>

${tocMarkup}

${sections.join('\n\n')}

<p className="sb-hint">Total components rendered: ${totalCount}.</p>

</div>
`;
}

function buildOverlays(moduleFilter, fromDirectory) {
  const modulesToScan = moduleFilter ? [moduleFilter] : Object.keys(byModule);
  const overlayItems = [];

  for (const moduleName of modulesToScan) {
    for (const baseName of OVERLAY_BASES) {
      const match = (byModule[moduleName] || []).find((item) => item.base === baseName);
      if (match) {
        overlayItems.push(match);
      }
    }
  }

  if (!overlayItems.length) return null;

  const resolvedOverlays = assignUniqueAliases(overlayItems);
  const imports = resolvedOverlays.map(
    (item) => `import * as ${item.alias} from ${importPath(item.file, fromDirectory)};`,
  );
  const rows = resolvedOverlays.map(
    (item) => `<div className="sb-overlay-row">
  <div className="sb-overlay-title">${item.displayTitle}</div>
  <Story of={${item.alias}.${item.story}} meta={${item.alias}} inline={false} height="320px" />
</div>`,
  );

  const moduleLabel = moduleFilter ? ` — ${pascalWords(moduleFilter)}` : '';
  return `import { Meta, Story } from '@storybook/addon-docs/blocks';
${imports.join('\n')}

<Meta title="Gallery/Overlays" />

<div className="sb-gallery-wrap">

# Gallery / Overlays${moduleLabel}

Dialog and modal components render with \`appendTo="body"\`, so an open modal would cover
the whole page. Each overlay story below is rendered in its own iframe
(\`inline={false}\`) to keep the modal contained.

<div className="sb-gallery-stack">

${rows.join('\n\n')}

</div>

</div>
`;
}

function writeModuleGalleries() {
  for (const moduleName of Object.keys(byModule)) {
    const galleryBase = resolve(ROOT, '.storybook', 'modules', moduleName, 'gallery');
    mkdirSync(galleryBase, { recursive: true });

    const overview = buildOverview(moduleName, galleryBase);
    writeFileSync(join(galleryBase, 'overview.mdx'), overview, 'utf8');

    const overlays = buildOverlays(moduleName, galleryBase);
    if (overlays) {
      writeFileSync(join(galleryBase, 'overlays.mdx'), overlays, 'utf8');
    }
  }
}

// Global gallery (all modules) — written first so the global Storybook instance stays in sync.
writeFileSync(join(GALLERY, 'overview.mdx'), buildOverview(null, GALLERY), 'utf8');
writeFileSync(join(GALLERY, 'overlays.mdx'), buildOverlays(null, GALLERY), 'utf8');

// Per-module galleries for focused Storybook instances.
writeModuleGalleries();

console.log('Generated gallery pages:');
console.log('  .storybook/gallery/overview.mdx');
console.log('  .storybook/gallery/overlays.mdx');
for (const moduleName of Object.keys(byModule).sort()) {
  console.log(`  .storybook/modules/${moduleName}/gallery/overview.mdx`);
  if (byModule[moduleName].some((item) => OVERLAY_BASES.has(item.base))) {
    console.log(`  .storybook/modules/${moduleName}/gallery/overlays.mdx`);
  }
}
