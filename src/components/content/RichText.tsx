import { Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import rehypeKatex from 'rehype-katex'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import { cn } from '@/lib/utils'

type RichTextProps = {
  children: string
  className?: string
}

/**
 * Единая точка рендера Markdown + KaTeX.
 * HTML из контента не исполняется: react-markdown экранирует его по умолчанию.
 */
export function RichText({ children, className }: RichTextProps) {
  return (
    <div className={cn('rich-text', className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeSlug, rehypeKatex]}
        components={{
          a: ({ href, children: linkChildren }) => {
            if (href?.startsWith('/')) {
              return <Link to={href}>{linkChildren}</Link>
            }
            return (
              <a href={href} target="_blank" rel="noreferrer noopener">
                {linkChildren}
              </a>
            )
          },
          table: ({ children: tableChildren }) => (
            <div className="rich-text-table">
              <table>{tableChildren}</table>
            </div>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}
