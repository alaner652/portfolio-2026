'use client'

import { useEffect, useRef } from 'react'

export function Mermaid({ chart }: { chart: string }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container || !chart?.trim()) return

    let active = true

    import('mermaid').then(({ default: mermaid }) => {
      if (!active) return

      mermaid.initialize({
        startOnLoad: false,
        theme: 'base',
        fontFamily: 'var(--font-body)',
        flowchart: {
          padding: 14,
          useMaxWidth: true,
          nodeSpacing: 36,
          rankSpacing: 44,
          curve: 'basis',
        },
        themeVariables: {
          background: 'transparent',
          primaryColor: '#16191D',
          primaryBorderColor: '#2E3339',
          primaryTextColor: '#F2EFE9',
          secondaryColor: '#16191D',
          tertiaryColor: '#16191D',
          lineColor: '#5A606A',
          textColor: '#F2EFE9',
          edgeLabelBackground: '#0A0B0D',
          clusterBkg: 'transparent',
          clusterBorder: '#3A3F46',
          titleColor: '#F2EFE9',
          nodeBorder: '#2E3339',
          mainBkg: '#16191D',
        },
        themeCSS: `
          .flowchart-link { stroke-width: 1.5px; }
          marker path { fill: #5A606A; stroke: none; }
          .edgeLabel, .edgeLabel p, .edgeLabel span {
            font-family: var(--font-mono) !important; font-size: 11px; color: #A3A7AE; background: #0A0B0D;
          }
          .labelBkg { background: #0A0B0D !important; }
          .nodeLabel, .nodeLabel p { color: #F2EFE9; font-size: 14px; }
        `,
      })

      const el = document.createElement('pre')
      el.className = 'mermaid'
      el.textContent = chart.trim()
      container.replaceChildren(el)

      mermaid
        .run({ nodes: [el] })
        .then(() => {
          if (!active) return
          const svg = container.querySelector('svg')
          if (!svg) return
          svg.style.background = 'transparent'
          svg.style.maxWidth = '100%'
          svg.style.display = 'block'
          svg.style.marginInline = 'auto'
          const natural = svg.viewBox.baseVal?.width
          if (natural) svg.style.width = `${natural}px`
          svg.style.height = 'auto'
          svg.querySelectorAll('.node rect').forEach((rect) => {
            rect.setAttribute('rx', '10')
            rect.setAttribute('ry', '10')
          })
          const first = svg.querySelector('.node rect')
          if (first instanceof SVGElement) first.style.stroke = '#FF8648'
          svg.querySelectorAll('rect').forEach((rect) => {
            const w = parseFloat(rect.getAttribute('width') ?? '0')
            const h = parseFloat(rect.getAttribute('height') ?? '0')
            if (w > 60 && h > 60 && !rect.closest('.node')) {
              rect.setAttribute('fill', 'transparent')
              rect.setAttribute('stroke', 'transparent')
            }
          })
        })
        .catch((err) => {
          console.error('[Mermaid]', err)
        })
    })

    return () => {
      active = false
    }
  }, [chart])

  return (
    <div className="border-border bg-bg-deep my-[1.6em] max-w-full overflow-hidden rounded-xl border">
      <div
        ref={containerRef}
        className="min-h-20 overflow-x-auto px-4 py-6 [scrollbar-width:thin] md:px-6"
      />
    </div>
  )
}
