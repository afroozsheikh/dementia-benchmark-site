import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { compileMDX } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { mdxComponents } from '@/components/mdx-components'

export interface Section {
  slug: string
  order: string
  title: string
  blurb: string
  children: React.ReactElement
}

const contentDir = path.join(process.cwd(), 'content')

export async function loadSections(): Promise<Section[]> {
  const files = fs
    .readdirSync(contentDir)
    .filter(f => f.endsWith('.mdx'))
    .sort()

  return Promise.all(
    files.map(async (filename, i) => {
      const slug = filename.replace(/\.mdx$/, '').replace(/^\d+-/, '')
      const order = filename.match(/^(\d+)/)?.[1].padStart(2, '0') ?? String(i + 1).padStart(2, '0')
      const raw = fs.readFileSync(path.join(contentDir, filename), 'utf-8')
      const { content: body, data: frontmatter } = matter(raw)

      const { content } = await compileMDX({
        source: body,
        components: mdxComponents,
        options: { parseFrontmatter: false, mdxOptions: { remarkPlugins: [remarkGfm] } },
      })

      return {
        slug,
        order,
        title: frontmatter.title as string,
        blurb: frontmatter.blurb as string,
        children: content,
      }
    })
  )
}
