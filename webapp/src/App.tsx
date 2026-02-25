import { useState, useMemo } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import { questions, sections, type Question } from './data/questions'
import questionsContent from 'virtual:questions-content'

function getContent(slug: string): string {
  return questionsContent[slug] ?? ''
}

function parseMdx(raw: string): { tldr: string; full: string } {
  const content = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n')
  const withoutFrontmatter = content.replace(/^---[\s\S]*?---\n\n?/, '')
  const tldrMatch = withoutFrontmatter.match(/## TL;DR\n\n([\s\S]*?)(?=\n---\n|\n## )/)
  const tldr = tldrMatch ? tldrMatch[1].trim() : ''
  const full = withoutFrontmatter
    .replace(/## TL;DR[\s\S]*?(?=\n---\n)/, '')
    .replace(/^---\n/, '')
    .trim()
  return { tldr, full }
}

type Result = 'correct' | 'almost' | 'missed'

const sectionColors: Record<string, string> = {
  basics: 'bg-blue-900/50 text-blue-300 border-blue-700/50',
  hooks: 'bg-purple-900/50 text-purple-300 border-purple-700/50',
  intermediate: 'bg-teal-900/50 text-teal-300 border-teal-700/50',
  advanced: 'bg-orange-900/50 text-orange-300 border-orange-700/50',
  patterns: 'bg-pink-900/50 text-pink-300 border-pink-700/50',
  internals: 'bg-red-900/50 text-red-300 border-red-700/50',
}

export default function App() {
  const [selectedSection, setSelectedSection] = useState('all')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [showFull, setShowFull] = useState(false)
  const [results, setResults] = useState<Record<string, Result>>({})

  const filtered = useMemo(
    () =>
      selectedSection === 'all'
        ? questions
        : questions.filter((q) => q.section === selectedSection),
    [selectedSection],
  )

  const current: Question | undefined = filtered[currentIndex]
  const { tldr, full } = current ? parseMdx(getContent(current.slug)) : { tldr: '', full: '' }

  const stats = {
    correct: Object.values(results).filter((r) => r === 'correct').length,
    almost: Object.values(results).filter((r) => r === 'almost').length,
    missed: Object.values(results).filter((r) => r === 'missed').length,
  }
  const answered = stats.correct + stats.almost + stats.missed
  const progress = filtered.length > 0 ? (currentIndex / filtered.length) * 100 : 0

  function selectSection(section: string) {
    setSelectedSection(section)
    setCurrentIndex(0)
    setShowAnswer(false)
    setShowFull(false)
  }

  function markResult(result: Result) {
    if (!current) return
    setResults((prev) => ({ ...prev, [current.slug]: result }))
    goTo(currentIndex + 1)
  }

  function goTo(index: number) {
    setCurrentIndex(Math.max(0, Math.min(filtered.length - 1, index)))
    setShowAnswer(false)
    setShowFull(false)
  }

  function restart() {
    setResults({})
    setCurrentIndex(0)
    setShowAnswer(false)
    setShowFull(false)
  }

  const sectionCounts = useMemo(() => {
    const counts: Record<string, number> = { all: questions.length }
    for (const s of sections.slice(1)) {
      counts[s] = questions.filter((q) => q.section === s).length
    }
    return counts
  }, [])

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Sidebar */}
      <aside className="w-52 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0 overflow-y-auto">
        <div className="p-5 border-b border-slate-800">
          <h1 className="text-base font-bold text-white">React Quiz</h1>
          <p className="text-xs text-slate-400 mt-0.5">50 interview questions</p>
        </div>

        <nav className="p-3 flex-1">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 mb-2">
            Sections
          </p>
          <ul className="space-y-0.5">
            {sections.map((s) => (
              <li key={s}>
                <button
                  onClick={() => selectSection(s)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm flex justify-between items-center transition-colors ${
                    selectedSection === s
                      ? 'bg-indigo-600 text-white font-medium'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span className="capitalize">{s}</span>
                  <span
                    className={`text-xs tabular-nums ${selectedSection === s ? 'text-indigo-200' : 'text-slate-500'}`}
                  >
                    {sectionCounts[s]}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
            Progress
          </p>
          <div className="space-y-1.5 text-sm mb-4">
            <div className="flex justify-between items-center">
              <span className="text-green-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400 inline-block" />
                Got it
              </span>
              <span className="text-slate-300 tabular-nums">{stats.correct}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-yellow-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-yellow-400 inline-block" />
                Almost
              </span>
              <span className="text-slate-300 tabular-nums">{stats.almost}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-red-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-400 inline-block" />
                Missed
              </span>
              <span className="text-slate-300 tabular-nums">{stats.missed}</span>
            </div>
          </div>
          {answered > 0 && (
            <button
              onClick={restart}
              className="w-full text-xs text-slate-400 hover:text-white transition-colors py-1.5 rounded border border-slate-700 hover:border-slate-500"
            >
              ↺ Restart
            </button>
          )}
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center py-10 px-6 overflow-y-auto">
        <div className="w-full max-w-2xl">
          {/* Progress bar */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-slate-400">
                Question{' '}
                <span className="text-white font-medium">{currentIndex + 1}</span> of{' '}
                <span className="text-white font-medium">{filtered.length}</span>
              </span>
              {current && (
                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full border capitalize font-medium ${sectionColors[current.section] ?? 'bg-slate-800 text-slate-300 border-slate-700'}`}
                >
                  {current.section}
                </span>
              )}
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1">
              <div
                className="bg-indigo-500 h-1 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Card */}
          {current && (
            <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
              {/* Question section */}
              <div className="p-8">
                {current.companies.length > 0 && (
                  <div className="flex gap-2 mb-4">
                    {current.companies.map((c) => (
                      <span
                        key={c}
                        className="text-xs bg-indigo-900/60 text-indigo-300 border border-indigo-700/40 px-2.5 py-0.5 rounded-full font-medium"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                )}
                <h2 className="text-xl font-semibold text-white leading-snug">{current.title}</h2>
              </div>

              {/* Answer toggle */}
              {!showAnswer ? (
                <div className="px-8 pb-8">
                  <button
                    onClick={() => setShowAnswer(true)}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 rounded-xl font-medium text-sm transition-colors"
                  >
                    Show Answer
                  </button>
                </div>
              ) : (
                <>
                  {/* TL;DR */}
                  <div className="border-t border-slate-800 px-8 py-6">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                      TL;DR
                    </p>
                    <div className="prose prose-invert prose-sm max-w-none prose-code:before:content-none prose-code:after:content-none prose-code:bg-slate-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-indigo-300">
                      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
                        {tldr}
                      </ReactMarkdown>
                    </div>

                    {full && !showFull && (
                      <button
                        onClick={() => setShowFull(true)}
                        className="mt-4 text-sm text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1"
                      >
                        Full answer
                        <svg
                          className="w-3.5 h-3.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    )}
                    {showFull && (
                      <div className="mt-6 pt-6 border-t border-slate-800">
                        <div className="prose prose-invert prose-sm max-w-none prose-code:before:content-none prose-code:after:content-none prose-code:bg-slate-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-indigo-300">
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            rehypePlugins={[rehypeHighlight]}
                          >
                            {full}
                          </ReactMarkdown>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Self-assessment */}
                  <div className="border-t border-slate-800 px-8 py-6">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                      How did you do?
                    </p>
                    <div className="flex gap-3">
                      <button
                        onClick={() => markResult('correct')}
                        className="flex-1 py-2.5 bg-green-900/30 border border-green-700/50 hover:bg-green-800/50 text-green-400 hover:text-green-300 rounded-xl text-sm font-medium transition-colors"
                      >
                        ✓ Got it
                      </button>
                      <button
                        onClick={() => markResult('almost')}
                        className="flex-1 py-2.5 bg-yellow-900/30 border border-yellow-700/50 hover:bg-yellow-800/50 text-yellow-400 hover:text-yellow-300 rounded-xl text-sm font-medium transition-colors"
                      >
                        ~ Almost
                      </button>
                      <button
                        onClick={() => markResult('missed')}
                        className="flex-1 py-2.5 bg-red-900/30 border border-red-700/50 hover:bg-red-800/50 text-red-400 hover:text-red-300 rounded-xl text-sm font-medium transition-colors"
                      >
                        ✗ Missed it
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-4">
            <button
              onClick={() => goTo(currentIndex - 1)}
              disabled={currentIndex === 0}
              className="px-4 py-2 text-sm text-slate-400 hover:text-white disabled:opacity-25 disabled:cursor-not-allowed transition-colors flex items-center gap-1.5"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Previous
            </button>
            <button
              onClick={() => goTo(currentIndex + 1)}
              disabled={currentIndex === filtered.length - 1}
              className="px-4 py-2 text-sm text-slate-400 hover:text-white disabled:opacity-25 disabled:cursor-not-allowed transition-colors flex items-center gap-1.5"
            >
              Next
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
