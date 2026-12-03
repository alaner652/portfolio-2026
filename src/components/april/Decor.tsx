'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { martian } from '@/components/april/martian'
import { PageArt } from '@/components/april/PageArt'
import { Window } from '@/components/april/Window'
import { splitLocale } from '@/i18n/config'

const TICKER = {
  zh: [
    '安安～歡迎光臨 small R ㄉ個人網站',
    '本站最佳瀏覽解析度 800×600',
    '建議使用 IE 6 瀏覽ㄛ',
    '動畫粉多，請耐心等候 Orz',
    '看完記得留言＋按讚，3Q',
    '請勿將本頁列印後交給教授',
  ],
  en: [
    'Welcome to the home page of small R',
    'Best viewed at 800×600',
    'Internet Explorer 6 recommended',
    'Lots of animation, please be patient',
    'Do not print this page and hand it to your professor',
  ],
}
const ART: Record<string, { zh: [string, string]; en: [string, string] }> = {
  about: { zh: ['本人', '偶素本人'], en: ['ME', 'the real one'] },
  projects: { zh: ['ㄅㄧㄤˋ', '全部偶做ㄉ'], en: ['WORKS', 'all handmade'] },
  blog: { zh: ['推', '借分享 3Q'], en: ['READ', 'typed by hand'] },
  hire: { zh: ['口以', '粉便宜ㄛ'], en: ['HIRE', 'order now'] },
}
const POPUP = {
  zh: {
    title: '來自網頁的訊息',
    text: (n: string) => `恭喜！！您是本站第 ${n} 位訪客，請按確定領取獎品。`,
    ok: '確定',
    start: '開始',
  },
  en: {
    title: 'Message from webpage',
    text: (n: string) =>
      `Congratulations!! You are visitor number ${n}. Press OK to claim your prize.`,
    ok: 'OK',
    start: 'start',
  },
}
const VISITS = 'april-visits'
const FIRST = 1337

export function Decor() {
  const { locale, path } = splitLocale(usePathname())
  const art = ART[path.split('/')[1] ?? '']?.[locale]
  const counter = useRef<HTMLSpanElement>(null)
  const [popup, setPopup] = useState('')
  const line = TICKER[locale].map((s) => `★ ${s} `).join('')

  useEffect(() => {
    let n = FIRST
    try {
      n = Number(localStorage.getItem(VISITS) ?? FIRST) + 1
      localStorage.setItem(VISITS, String(n))
    } catch {
      n = FIRST + 1
    }
    const shown = String(n).padStart(7, '0')
    if (counter.current) counter.current.textContent = shown
    document.querySelectorAll('[data-april-total]').forEach((el) => (el.textContent = shown))
    const timer = setTimeout(() => setPopup(shown), 2500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches)
      return
    let last = 0
    function onMove(e: PointerEvent) {
      if (e.timeStamp - last < 45) return
      last = e.timeStamp
      const s = document.createElement('span')
      s.className = 'april-trail'
      s.textContent = '✦'
      s.style.left = `${e.clientX}px`
      s.style.top = `${e.clientY}px`
      s.style.color = `hsl(${Math.round(e.timeStamp / 4) % 360} 100% 50%)`
      document.body.appendChild(s)
      setTimeout(() => s.remove(), 700)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useEffect(() => {
    if (locale !== 'zh') return
    const skip =
      'script,style,pre,code,textarea,input,.sr-only,.resume-paper,[data-plain],.april-bar'
    function walk(root: Node) {
      const it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
      for (let node = it.nextNode(); node; node = it.nextNode()) {
        const value = node.nodeValue ?? ''
        if (!/[\u4e00-\u9fff]/.test(value) || node.parentElement?.closest(skip)) continue
        const next = martian(value)
        if (next !== value) node.nodeValue = next
      }
    }
    walk(document.body)
    const watch = new MutationObserver((changes) => {
      for (const c of changes) {
        if (c.type === 'characterData') walk(c.target.parentNode ?? c.target)
        else c.addedNodes.forEach(walk)
      }
    })
    watch.observe(document.body, { childList: true, subtree: true, characterData: true })
    return () => watch.disconnect()
  }, [locale])

  return (
    <>
      {art && <PageArt word={art[0]} shout={art[1]} />}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter
          id="april-crunch"
          x="0"
          y="0"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feComponentTransfer>
            <feFuncR type="discrete" tableValues="0 .33 .66 1" />
            <feFuncG type="discrete" tableValues="0 .33 .66 1" />
            <feFuncB type="discrete" tableValues="0 .33 .66 1" />
          </feComponentTransfer>
        </filter>
        <filter
          id="april-photo"
          x="0"
          y="0"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feComponentTransfer>
            <feFuncR type="discrete" tableValues="0 .2 .4 .6 .8 1" />
            <feFuncG type="discrete" tableValues="0 .2 .4 .6 .8 1" />
            <feFuncB type="discrete" tableValues="0 .2 .4 .6 .8 1" />
          </feComponentTransfer>
        </filter>
      </svg>
      {popup && (
        <div
          className="april-popup print:hidden"
          role="dialog"
          aria-label={POPUP[locale].title}
          data-plain=""
        >
          <Window title={POPUP[locale].title}>
            <p className="flex items-center gap-3">
              <span className="april-warn" aria-hidden="true">
                !
              </span>
              {POPUP[locale].text(popup)}
            </p>
            <p className="mt-4 text-center">
              <button type="button" className="xp-key px-6" onClick={() => setPopup('')}>
                {POPUP[locale].ok}
              </button>
            </p>
          </Window>
        </div>
      )}
      <div className="april-bar print:hidden">
        <span className="april-start">{POPUP[locale].start}</span>
        <div className="min-w-0 flex-1 overflow-hidden" aria-hidden="true">
          <div className="marquee flex w-max whitespace-nowrap">
            <span className="pr-8">{line}</span>
            <span className="pr-8">{line}</span>
          </div>
        </div>
        <span className="april-counter">
          <span className="sr-only">{locale === 'en' ? 'Visitor number ' : '訪客人數 '}</span>
          <span ref={counter}>0001337</span>
        </span>
      </div>
    </>
  )
}
