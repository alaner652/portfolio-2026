import { execFileSync } from 'node:child_process'
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const MAP_FILE = join(ROOT, 'src', 'constants', 'skill-icons.json')
const OUT_DIR = join(ROOT, 'public', 'skill-icons')

const SKILLICONS_ALIAS = {
  typescript: 'ts',
  tailwindcss: 'tailwind',
  nextdotjs: 'nextjs',
  javascript: 'js',
  cplusplus: 'cpp',
  csharp: 'cs',
  postgresql: 'postgres',
  vuedotjs: 'vue',
}

const TILE = { size: 256, radius: 60, fill: '#242938', pad: 40 }

async function fetchText(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
  return res.text()
}

async function fromSkillicons(slug) {
  const svg = await fetchText(`https://skillicons.dev/icons?i=${SKILLICONS_ALIAS[slug] ?? slug}`)
  if (!svg.includes('<path') && !svg.includes('<rect')) return null
  return svg.trim()
}

function readableOnTile(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return lum < 0.2 ? '#ffffff' : hex
}

async function fromSimpleIcons(slug) {
  const svg = await fetchText(`https://cdn.simpleicons.org/${slug}`)
  const color = svg.match(/fill="(#[0-9a-fA-F]{6})"/)?.[1]
  const path = svg.match(/<path d="([^"]+)"/)?.[1]
  if (!color || !path) throw new Error('Simple Icons 回應解析失敗')

  const scale = (TILE.size - TILE.pad * 2) / 24
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${TILE.size} ${TILE.size}">`,
    `<rect width="${TILE.size}" height="${TILE.size}" rx="${TILE.radius}" fill="${TILE.fill}"/>`,
    `<path transform="translate(${TILE.pad} ${TILE.pad}) scale(${scale})" fill="${readableOnTile(color)}" d="${path}"/>`,
    `</svg>`,
  ].join('')
}

const OFFICIAL = {
  rojo: {
    url: 'https://raw.githubusercontent.com/rojo-rbx/rojo/master/assets/brand_images/icon-32.png',
  },
  luau: { url: 'https://raw.githubusercontent.com/luau-lang/site/master/public/favicon.svg' },
  lune: { url: 'https://raw.githubusercontent.com/lune-org/lune/main/assets/logo/tilt_svg.svg' },
  wally: {
    url: 'https://raw.githubusercontent.com/UpliftGames/wally/main/wally-logo.svg',
    viewBox: '0 0 61.1 61.1',
  },
  'luau-lsp': {
    url: 'https://raw.githubusercontent.com/JohnnyMorganz/luau-lsp/main/editors/code/assets/icon.png',
  },
  stylua: {
    url: 'https://raw.githubusercontent.com/JohnnyMorganz/StyLua/main/stylua-vscode/assets/icon.png',
  },
  charm: { url: 'https://raw.githubusercontent.com/littensy/charm/main/assets/logo.png' },
}

async function fromOfficial(slug) {
  const { url, viewBox } = OFFICIAL[slug]
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
  let buf = Buffer.from(await res.arrayBuffer())
  let mime = 'image/png'
  if (url.endsWith('.svg')) {
    mime = 'image/svg+xml'
    if (viewBox)
      buf = Buffer.from(buf.toString('utf8').replace(/viewBox="[^"]*"/, `viewBox="${viewBox}"`))
  } else {
    const dir = await mkdtemp(join(tmpdir(), 'skill-icon-'))
    const src = join(dir, 'in.png')
    const out = join(dir, 'out.png')
    await writeFile(src, buf)
    execFileSync('sips', ['-Z', '128', src, '--out', out], { stdio: 'ignore' })
    buf = await readFile(out)
  }
  const inner = TILE.size - TILE.pad * 2
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${TILE.size} ${TILE.size}">`,
    `<rect width="${TILE.size}" height="${TILE.size}" rx="${TILE.radius}" fill="${TILE.fill}"/>`,
    `<image x="${TILE.pad}" y="${TILE.pad}" width="${inner}" height="${inner}" href="data:${mime};base64,${buf.toString('base64')}"/>`,
    `</svg>`,
  ].join('')
}

async function main() {
  const map = JSON.parse(await readFile(MAP_FILE, 'utf8'))
  const slugs = [...new Set(Object.values(map))]

  await mkdir(OUT_DIR, { recursive: true })

  let failed = 0
  for (const slug of slugs) {
    try {
      let svg = OFFICIAL[slug] ? await fromOfficial(slug) : await fromSkillicons(slug)
      let source = OFFICIAL[slug] ? 'official' : 'skillicons'
      if (!svg) {
        svg = await fromSimpleIcons(slug)
        source = 'simpleicons'
      }
      await writeFile(join(OUT_DIR, `${slug}.svg`), svg)
      console.log(`✓ ${slug}  (${source})`)
    } catch (err) {
      failed += 1
      console.error(`✗ ${slug}: ${err.message}`)
    }
  }

  if (failed) {
    console.error(`\n${failed} 個沒抓到，檢查 slug 有沒有打錯：https://simpleicons.org/`)
    process.exit(1)
  }
}

main()
