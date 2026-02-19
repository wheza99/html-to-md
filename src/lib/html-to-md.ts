'use client'

import TurndownService from 'turndown'

export function convertHtmlToMarkdown(html: string): string {
  const turndownService = new TurndownService({
    headingStyle: 'atx',
    codeBlockStyle: 'fenced',
    bulletListMarker: '-',
    emDelimiter: '*',
    strongDelimiter: '**',
  })

  // Custom rules for better conversion
  turndownService.addRule('strikethrough', {
    filter: ['del', 's'],
    replacement: (content) => `~~${content}~~`,
  })

  turndownService.addRule('taskList', {
    filter: (node) => {
      return (
        node.nodeName === 'INPUT' &&
        node.getAttribute('type') === 'checkbox' &&
        node.parentNode?.nodeName === 'LI'
      )
    },
    replacement: (content, node) => {
      const checked = (node as HTMLInputElement).checked
      return checked ? '[x] ' : '[ ] '
    },
  })

  // Remove script and style tags content
  turndownService.addRule('removeScriptStyle', {
    filter: ['script', 'style', 'noscript'],
    replacement: () => '',
  })

  // Handle pre/code blocks better
  turndownService.addRule('fencedCodeBlock', {
    filter: (node) => {
      return (
        node.nodeName === 'PRE' &&
        node.firstChild?.nodeName === 'CODE'
      )
    },
    replacement: (content, node) => {
      const code = node.firstChild as HTMLElement
      const className = code.getAttribute('class') || ''
      const langMatch = className.match(/language-(\w+)/)
      const lang = langMatch ? langMatch[1] : ''
      const codeContent = code.textContent || ''
      return '\n```' + lang + '\n' + codeContent + '\n```\n'
    },
  })

  return turndownService.turndown(html)
}
