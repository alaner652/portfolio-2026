import { isValidElement, type ReactNode } from 'react'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import type { PluggableList } from 'unified'

import { BarChart } from '@/components/common/BarChart'
import { Card } from '@/components/common/Card'
import { Columns } from '@/components/common/Columns'
import { Decision } from '@/components/common/Decision'
import { Eyebrow } from '@/components/common/Eyebrow'
import { MacWindow } from '@/components/common/MacWindow'
import { Mermaid } from '@/components/common/Mermaid'
import { MetricChip } from '@/components/common/MetricChip'
import { RevealWrapper } from '@/components/common/RevealWrapper'
import { StepChart } from '@/components/common/StepChart'
import { TaskList } from '@/components/common/TaskList'

export function Pre({ children }: { children: ReactNode }) {
  if (isValidElement(children)) {
    const { className, children: code } = children.props as {
      className?: string
      children?: unknown
    }
    if (className === 'language-mermaid' && typeof code === 'string') {
      return <Mermaid chart={code} />
    }
    const lang =
      typeof className === 'string' && className.startsWith('language-')
        ? className.slice(9)
        : undefined
    const body =
      typeof code === 'string' ? (
        <code className={className}>
          {code
            .replace(/\n$/, '')
            .split('\n')
            .map((line, i) => (
              <span key={i} className="code-line">
                {line}
                {'\n'}
              </span>
            ))}
        </code>
      ) : (
        children
      )
    return (
      <MacWindow title={lang}>
        <pre tabIndex={0}>{body}</pre>
      </MacWindow>
    )
  }
  return <pre tabIndex={0}>{children}</pre>
}

export const mdxOptions = {
  mdxOptions: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [rehypeAutolinkHeadings, { behavior: 'wrap', properties: { className: 'heading-anchor' } }],
    ] as PluggableList,
  },
}

export const mdxComponents = {
  TaskList,
  Mermaid,
  MacWindow,
  pre: Pre,
  Card,
  Columns,
  Decision,
  Eyebrow,
  MetricChip,
  RevealWrapper,
  BarChart,
  StepChart,
}
