'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { convertHtmlToMarkdown } from '@/lib/html-to-md'

export default function Home() {
  const [htmlInput, setHtmlInput] = useState('')
  const [markdownOutput, setMarkdownOutput] = useState('')
  const [copied, setCopied] = useState(false)

  const handleConvert = () => {
    if (!htmlInput.trim()) {
      setMarkdownOutput('')
      return
    }
    try {
      const markdown = convertHtmlToMarkdown(htmlInput)
      setMarkdownOutput(markdown)
    } catch (error) {
      console.error('Conversion error:', error)
      setMarkdownOutput('Error converting HTML to Markdown')
    }
  }

  const handleCopy = async () => {
    if (!markdownOutput) return
    try {
      await navigator.clipboard.writeText(markdownOutput)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Copy error:', error)
    }
  }

  const handleClear = () => {
    setHtmlInput('')
    setMarkdownOutput('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
            HTML to Markdown Converter
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Paste your HTML content and convert it to clean Markdown instantly
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>HTML Input</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClear}
                  className="text-slate-500 hover:text-slate-700"
                >
                  Clear
                </Button>
              </CardTitle>
              <CardDescription>
                Paste HTML content from your browser (Ctrl+V)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Paste your HTML here..."
                className="min-h-[400px] font-mono text-sm resize-y"
                value={htmlInput}
                onChange={(e) => setHtmlInput(e.target.value)}
              />
              <Button
                onClick={handleConvert}
                className="w-full mt-4"
                size="lg"
              >
                Convert to Markdown
              </Button>
            </CardContent>
          </Card>

          {/* Output Section */}
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Markdown Output</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopy}
                  disabled={!markdownOutput}
                >
                  {copied ? '✓ Copied!' : 'Copy'}
                </Button>
              </CardTitle>
              <CardDescription>
                Your converted Markdown will appear here
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                readOnly
                placeholder="Markdown output will appear here..."
                className="min-h-[400px] font-mono text-sm resize-y bg-slate-50 dark:bg-slate-900"
                value={markdownOutput}
              />
              <div className="flex gap-2 mt-4">
                <Button
                  variant="outline"
                  onClick={handleCopy}
                  disabled={!markdownOutput}
                  className="flex-1"
                >
                  {copied ? '✓ Copied!' : 'Copy to Clipboard'}
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    const blob = new Blob([markdownOutput], { type: 'text/markdown' })
                    const url = URL.createObjectURL(blob)
                    const a = document.createElement('a')
                    a.href = url
                    a.download = 'converted.md'
                    a.click()
                    URL.revokeObjectURL(url)
                  }}
                  disabled={!markdownOutput}
                  className="flex-1"
                >
                  Download .md
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Features */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-2xl mb-2">⚡</div>
                <h3 className="font-semibold mb-1">Instant Conversion</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Convert HTML to Markdown in real-time, right in your browser
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-2xl mb-2">🔒</div>
                <h3 className="font-semibold mb-1">Privacy First</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  All conversion happens client-side, your data never leaves your browser
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-2xl mb-2">✨</div>
                <h3 className="font-semibold mb-1">Clean Output</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Removes scripts and styles, produces clean Markdown formatting
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-sm text-slate-500">
          <p>HTML to Markdown Converter • Built with Next.js & shadcn/ui</p>
        </div>
      </div>
    </div>
  )
}
