import type { MDXComponents } from 'mdx/types'
import { MethodCard } from '@/components/MethodCard'

export const mdxComponents: MDXComponents = {
  MethodCard,
  h2: ({ children }) => (
    <h2 className="text-xl font-semibold text-slate-100 mt-6 mb-3 pb-1 border-b border-slate-700">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-base font-semibold text-slate-200 mt-4 mb-2">{children}</h3>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto my-4">
      <table className="w-full text-sm border-collapse">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="text-left text-slate-400 font-semibold px-3 py-2 border-b border-slate-700">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-3 py-2 border-b border-slate-800 text-slate-300">{children}</td>
  ),
  pre: ({ children }) => (
    <pre className="bg-slate-900 border border-slate-700 rounded-lg p-4 overflow-x-auto my-4 text-sm font-mono">
      {children}
    </pre>
  ),
  code: ({ children }) => (
    <code className="text-sky-300 bg-slate-900 px-1.5 py-0.5 rounded text-xs font-mono">
      {children}
    </code>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-sky-400/40 pl-4 italic text-slate-400 my-4">
      {children}
    </blockquote>
  ),
}
