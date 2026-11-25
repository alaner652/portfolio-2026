import { spawn } from 'node:child_process'
import { existsSync, readdirSync } from 'node:fs'
import { mkdir, rm, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'shots', 'works')

const TARGETS = [
  { slug: 'agora-ai', kind: 'github', repo: 'alaner652/Agora-AI' },
  { slug: 'order', kind: 'github', repo: 'alaner652/order' },
  {
    slug: 'girls-band-shot',
    kind: 'site',
    url: 'https://girls-band-shot.alaner652.com',
    pages: [{ path: '/search', type: { selector: 'input', text: '祥子' } }],
  },
  {
    slug: 'alaner652-portfolio',
    kind: 'site',
    url: 'https://alaner652.com',
    localUrl: process.env.SHOTS_LOCAL_URL ?? 'http://localhost:3000',
    pages: ['/about', '/projects', '/blog', '/resume', '/hire'],
  },
  { slug: 'easy-tpcu', kind: 'github', repo: 'alaner652/tpcu-absence-notifier' },
  { slug: 'ave-mujica-bot', kind: 'youtube', videoId: '2rXTrJ6X4a8' },
  { slug: 'foodie-ai', kind: 'github', repo: 'alaner652/FoodieAI' },
  { slug: 'osu-map-manager', kind: 'github', repo: 'alaner652/osu_map_manager' },
  { slug: 'cooking-game', kind: 'youtube', videoId: 'gYcwkoDgL_g' },
]

function sourcesFor(target, url = target.url, type) {
  if (target.kind === 'github') {
    return [`https://opengraph.githubassets.com/1/${target.repo}`]
  }
  if (target.kind === 'roblox') {
    return [
      async () => {
        const res = await fetch(
          `https://thumbnails.roblox.com/v1/games/multiget/thumbnails?universeIds=${target.universeId}&size=768x432&format=Png&countPerUniverse=1`,
          { signal: AbortSignal.timeout(45_000) }
        )
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const json = await res.json()
        const url = json.data?.[0]?.thumbnails?.[0]?.imageUrl
        if (!url) throw new Error('沒有縮圖')
        return url
      },
    ]
  }
  if (target.kind === 'youtube') {
    return [
      `https://img.youtube.com/vi/${target.videoId}/maxresdefault.jpg`,
      `https://img.youtube.com/vi/${target.videoId}/hqdefault.jpg`,
    ]
  }
  const encoded = encodeURIComponent(url)
  const local = CHROME ? [{ local: true, url, type }] : []
  return [
    ...local,
    `https://api.microlink.io/?url=${encoded}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=720`,
    `https://image.thum.io/get/width/1280/${url}`,
  ]
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

function findChrome() {
  const root = join(homedir(), 'Library', 'Caches', 'ms-playwright')
  if (!existsSync(root)) return null
  const dirs = readdirSync(root)
    .filter((d) => d.startsWith('chromium_headless_shell-'))
    .sort()
    .reverse()
  for (const d of dirs) {
    const bin = join(root, d, 'chrome-headless-shell-mac-arm64', 'chrome-headless-shell')
    if (existsSync(bin)) return bin
  }
  return null
}

const CHROME = findChrome()
const VIEWPORT = { width: 1280, height: 720, deviceScaleFactor: 2 }

async function localShot(url, type) {
  const profile = join(OUT_DIR, '..', '.chrome-profile')
  const proc = spawn(
    CHROME,
    [
      '--headless',
      '--remote-debugging-port=0',
      `--user-data-dir=${profile}`,
      '--hide-scrollbars',
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] }
  )
  try {
    const browserWs = await new Promise((resolve, reject) => {
      let buf = ''
      const timer = setTimeout(() => reject(new Error('Chrome 沒有回報 DevTools 位址')), 15_000)
      proc.stderr.on('data', (chunk) => {
        buf += chunk
        const m = buf.match(/DevTools listening on (ws:\/\/\S+)/)
        if (m) {
          clearTimeout(timer)
          resolve(m[1])
        }
      })
    })
    const port = new URL(browserWs).port
    const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()
    const page = targets.find((t) => t.type === 'page')
    const ws = new WebSocket(page.webSocketDebuggerUrl)
    await new Promise((r) => ws.addEventListener('open', r, { once: true }))
    let id = 0
    const pending = new Map()
    ws.addEventListener('message', (e) => {
      const msg = JSON.parse(e.data)
      if (msg.id && pending.has(msg.id)) {
        pending.get(msg.id)(msg)
        pending.delete(msg.id)
      }
    })
    const send = (method, params = {}) =>
      new Promise((resolve, reject) => {
        const n = ++id
        pending.set(n, (msg) =>
          msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result)
        )
        ws.send(JSON.stringify({ id: n, method, params }))
      })

    await send('Emulation.setDeviceMetricsOverride', { ...VIEWPORT, mobile: false })
    await send('Page.enable')
    await send('Page.navigate', { url })
    await sleep(8000)
    if (type) {
      await send('Runtime.evaluate', {
        expression: `(() => {
          const el = document.querySelector(${JSON.stringify(type.selector)})
          const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set
          set.call(el, ${JSON.stringify(type.text)})
          el.dispatchEvent(new Event('input', { bubbles: true }))
          el.form?.requestSubmit?.()
        })()`,
      })
      await sleep(8000)
    }
    const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82 })
    ws.close()
    return { buf: Buffer.from(data, 'base64'), ext: 'jpg' }
  } finally {
    proc.kill()
    await rm(profile, { recursive: true, force: true })
  }
}

async function resolveOgImage(pageUrl) {
  const res = await fetch(pageUrl, {
    redirect: 'follow',
    signal: AbortSignal.timeout(45_000),
    headers: {
      'user-agent':
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
      accept: 'text/html,application/xhtml+xml',
    },
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const html = await res.text()
  const match =
    html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
    html.match(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i)
  if (!match) throw new Error('頁面沒有 og:image')
  return new URL(match[1], pageUrl).href
}

async function fetchImage(url) {
  let res
  for (let attempt = 0; ; attempt++) {
    res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(45_000) })
    if (res.status !== 429 || attempt === 3) break
    await sleep(2000 * (attempt + 1))
  }
  if (!res.ok) throw new Error(`HTTP ${res.status}`)

  const type = res.headers.get('content-type') ?? ''
  if (!type.startsWith('image/')) throw new Error(`不是圖片（${type || 'no content-type'}）`)

  const buf = Buffer.from(await res.arrayBuffer())
  if (buf.byteLength < 10_000) throw new Error(`太小，可能是佔位圖（${buf.byteLength} B）`)
  return { buf, ext: type.includes('jpeg') ? 'jpg' : 'png' }
}

async function saveFirst(target, sources, name) {
  for (let source of sources) {
    try {
      if (typeof source === 'function') source = await source()
      const { buf, ext } = source.local
        ? await localShot(source.url, source.type)
        : await fetchImage(source)
      const dir = join(OUT_DIR, target.slug)
      await mkdir(dir, { recursive: true })
      const file = `${name}.${ext}`
      for (const old of ['png', 'jpg'].filter((e) => e !== ext))
        await rm(join(dir, `${name}.${old}`), { force: true })
      await writeFile(join(dir, file), buf)
      console.log(`  ✓ ${target.slug}/${file}  ${(buf.byteLength / 1024).toFixed(0)} KB`)
      return true
    } catch (err) {
      const host =
        typeof source === 'string'
          ? new URL(source).host
          : source.local
            ? '本機 Chrome'
            : 'roblox thumbnails API'
      console.warn(`  … ${host} 失敗：${err.message}`)
    }
  }
  console.error(`  ✗ ${target.slug}/${name} 全部來源都失敗，保留舊檔`)
  return false
}

async function reachable(url) {
  try {
    return (await fetch(url, { signal: AbortSignal.timeout(5000) })).ok
  } catch {
    return false
  }
}

async function capture(target) {
  if (target.localUrl && CHROME && (await reachable(target.localUrl))) {
    console.log(`  （截本機 ${target.localUrl}）`)
    target = { ...target, url: target.localUrl }
  }
  let ok = true
  if (!target.coverManual) ok = await captureCover(target)
  for (const [i, page] of (target.pages ?? []).entries()) {
    const { path, type } = typeof page === 'string' ? { path: page } : page
    const url = new URL(path, target.url).href
    if (!(await saveFirst(target, sourcesFor(target, url, type), `more-${i + 1}`))) ok = false
  }
  return ok
}

async function captureCover(target) {
  let sources
  if (target.kind === 'og') {
    try {
      sources = [await resolveOgImage(target.url)]
    } catch (err) {
      console.error(`  ✗ ${target.slug} 解析 og:image 失敗：${err.message}`)
      return false
    }
  } else {
    sources = sourcesFor(target)
  }
  return saveFirst(target, sources, 'cover')
}

await mkdir(OUT_DIR, { recursive: true })
let failed = 0
for (const target of TARGETS) {
  console.log(`${target.slug}:`)
  if (!(await capture(target))) failed += 1
}

if (failed > 0) {
  console.error(`\n${failed} 個目標沒抓到。`)
  process.exitCode = 1
} else {
  console.log(`\n全部完成 → public/shots/works/`)
}
