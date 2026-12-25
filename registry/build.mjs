// Writes registry.json, the list that `shadcn add equezado/glassic-free/<item>` reads. Every item carries
// all the files it needs, found by following imports, so one address is enough. Run it after adding, moving or importing a file: `node registry/build.mjs`.
// `node registry/build.mjs --check` only says whether registry.json is up to date.

import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const FROM = 'src/components'
const read = (path) => readFileSync(join(ROOT, path), 'utf8')
const { dependencies } = JSON.parse(read('package.json'))
// The project that installs already has these.
const THEIRS = ['react', 'react-dom']

const KIT = ['glass/glass-app.tsx']
const FINISH = 'Wrap the page in <GlassApp> (components/glass/glass-app.tsx). Read components/glass/GUIDE.md before you change anything'
const ui = (name, title, description, ...entries) => ({ name, type: 'registry:ui', title, description, entries, guides: [], docs: `${FINISH}.`, categories: ['glass'] })
const block = (name, title, description, ...entries) => ({ name, type: 'registry:block', title, description, entries, guides: ['sign-in/GUIDE.md'], docs: `${FINISH}, then components/sign-in/GUIDE.md.`, categories: ['screens'] })
const PARTS = ['glass/glass-button.tsx', 'glass/glass-tab-bar.tsx', 'glass/glass-card.tsx', 'glass/glass-menu.tsx', 'glass/glass-dialog.tsx', 'glass/controls/Switch.tsx']

const all = (name, description) => block(name, 'Everything', description, ...PARTS, 'sign-in/sign-in.tsx')
const ITEMS = [
  all('glassic', 'All eight components, the sign-in screen and the guides.'),
  // The kit's first name. Commands copied before the rename still ask for it.
  all('glassy', 'The old name of `glassic`. It installs the same files.'),
  ui('glass-app', 'Base', 'The glass engine, the theme in light and dark, the font and the guide.', 'glass/glass-layer.tsx'),
  ui('glass-button', 'Glass button, button group and input', 'Buttons, a group of buttons in one body of glass, and a text field.', PARTS[0]),
  ui('glass-tab-bar', 'Glass tab bar', 'Navigation or a small choice, with a drop of glass that stretches as it travels.', PARTS[1]),
  ui('glass-card', 'Glass card', 'A panel of frosted glass for a form over a picture.', PARTS[2]),
  ui('glass-menu', 'Glass menu', 'A menu that melts out of its button and gathers back into it.', PARTS[3]),
  ui('glass-dialog', 'Glass dialog', 'A dialog, or an alert that has to be answered.', PARTS[4]),
  ui('glass-switch', 'Glass switch', 'A switch whose knob turns to clear glass while it is pressed.', PARTS[5]),
  block('sign-in', 'Sign in', 'Sign in or sign up with an emailed code, a passkey or another account.', 'sign-in/sign-in.tsx'),
]

/** Every file reached from these, and the packages they import. */
function follow(entries) {
  const files = new Set()
  const packages = new Set()
  const visit = (file) => {
    if (files.has(file)) return
    files.add(file)
    if (!/\.tsx?$/.test(file)) return
    const source = read(join(FROM, file)).replace(/^\s*(\/\/|\*).*$/gm, '')
    for (const [, name] of source.matchAll(/(?:\bfrom|\bimport)\s*\(?\s*['"]([^'"]+)['"]/g)) {
      if (!name.startsWith('.')) {
        packages.add(name.startsWith('@') ? name.split('/').slice(0, 2).join('/') : name.split('/')[0])
        continue
      }
      const base = normalize(join(dirname(file), name))
      const found = ['', '.tsx', '.ts'].map((end) => base + end).find((f) => /\.\w+$/.test(f) && existsSync(join(ROOT, FROM, f)))
      if (!found) throw new Error(`${file} imports ${name}, which is not there`)
      visit(found)
    }
  }
  entries.forEach(visit)
  return { files: [...files].sort(), packages: [...packages].filter((p) => !THEIRS.includes(p)).sort() }
}

const file = (path, target, type) => ({ path, type, target })
const items = ITEMS.map(({ entries, guides, ...item }) => {
  const { files, packages } = follow([...KIT, ...entries])
  return {
    ...item,
    dependencies: packages.map((p) => {
      if (!dependencies[p]) throw new Error(`${p} is not in package.json`)
      return `${p}@${dependencies[p]}`
    }),
    files: [
      ...files.map((f) => file(`${FROM}/${f}`, `@components/${f}`, /\.tsx?$/.test(f) ? 'registry:component' : 'registry:file')),
      ...['glass/GUIDE.md', 'glass/LICENSE', ...guides].map((f) => file(`${FROM}/${f}`, `@components/${f}`, 'registry:file')),
      file('public/glass-notices.txt', '~/public/glass-notices.txt', 'registry:file'),
    ],
  }
})
items.push({
  name: 'agent-skill',
  type: 'registry:file',
  title: 'Agent skill',
  description: 'Teaches coding agents when and how to use the kit. Install it once per project.',
  files: ['.claude', '.agents'].map((d) => file('registry/SKILL.md', `~/${d}/skills/glassic/SKILL.md`, 'registry:file')),
})

const out = `${JSON.stringify({ $schema: 'https://ui.shadcn.com/schema/registry.json', name: 'glassic', homepage: 'https://www.ericquezado.com/glassy/', items }, null, 2)}\n`
const at = join(ROOT, 'registry.json')
if (process.argv.includes('--check')) {
  if (!existsSync(at) || readFileSync(at, 'utf8') !== out) {
    console.error('registry.json is out of date. Run: node registry/build.mjs')
    process.exit(1)
  }
} else writeFileSync(at, out)
console.log(`${items.length} items, ${new Set(items.flatMap((i) => i.files.map((f) => f.path))).size} files`)
