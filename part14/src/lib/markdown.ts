import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { remark } from 'remark'
import remarkHtml from 'remark-html'

// Renders Markdown to HTML (exercise 22: static homepage from Markdown).
// The homepage content lives in content/home.md and is rendered from it.

export async function renderMarkdown(markdown: string): Promise<string> {
  const result = await remark().use(remarkHtml).process(markdown)
  return result.toString()
}

export async function renderHomeMarkdown(): Promise<string> {
  const filePath = join(process.cwd(), 'content', 'home.md')
  const markdown = await readFile(filePath, 'utf8')
  return renderMarkdown(markdown)
}
