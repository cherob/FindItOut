'use client'

import { useState } from 'react'
import Link from 'next/link'
import useSWR from 'swr'
import { authClient } from '@/lib/auth-client'
import { ArrowRight, BookOpen, Braces, CircleHelp, Code2, Compass, Globe2, Layers3, LockKeyhole, MessageSquareText, Plus, Search, Sparkles, UsersRound } from 'lucide-react'

type SearchResult = { id: string; question: string; answer: string; shareId: string | null }
const prompts = [
  { icon: Code2, label: 'Understand a concept', question: 'Explain how React Server Components work' },
  { icon: Braces, label: 'Solve a coding problem', question: 'How do I debug a memory leak in Node.js?' },
  { icon: Layers3, label: 'Explore a technology', question: 'When should I use a vector database?' },
]
const fetcher = (url: string) => fetch(url).then(async response => { if (!response.ok) throw new Error('Unable to load searches'); return response.json() })

export function SearchWorkspace() {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<SearchResult | null>(null)
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState('')
  const { data: session, isPending: sessionPending } = authClient.useSession()
  const { data: history, error: historyError, mutate } = useSWR<SearchResult[]>(session?.user ? '/api/searches' : null, fetcher)

  async function search(event: React.FormEvent) {
    event.preventDefault()
    if (!session?.user || !query.trim() || pending) return
    setPending(true); setMessage(''); setSelected(null)
    try {
      const response = await fetch('/api/searches', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question: query }) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Search failed.')
      setSelected(data); mutate()
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Search failed. Please try again.') } finally { setPending(false) }
  }
  async function share() {
    if (!selected) return
    setMessage('')
    try {
      const response = await fetch(`/api/searches/${selected.id}/share`, { method: 'POST' })
      if (!response.ok) throw new Error('Could not create a share link.')
      const { shareId } = await response.json()
      const url = `${window.location.origin}/share/${shareId}`
      try { await navigator.clipboard.writeText(url); setMessage('Public share link copied. Anyone with the link can view this answer.') }
      catch { setMessage(`Public share link: ${url}`) }
      mutate()
    } catch { setMessage('Could not create a share link. Please try again.') }
  }
  function reset() { setQuery(''); setSelected(null); setMessage('') }

  return <div className="app-shell">
    <aside className="sidebar" aria-label="Workspace navigation">
      <a className="brand" href="/" aria-label="FindItOut home"><span className="brand-mark"><Search size={19} strokeWidth={3} /></span><span>finditout<span className="brand-dot">.</span></span></a>
      <div className="workspace-label">YOUR WORKSPACE</div>
      <button className="new-search" onClick={reset}><Plus size={17} /> New search</button>
      <div className="nav-section"><div className="section-label">DISCOVER</div><div className="nav-active"><Compass size={17} /> Explore</div><div className="nav-muted"><MessageSquareText size={17} /> Your searches</div>{session?.user && <div className="history-list">{historyError ? <p>Unable to load history.</p> : history?.length ? history.map(item => <button key={item.id} onClick={() => { setSelected(item); setQuery(item.question); setMessage('') }}>{item.question}</button>) : <p>Your questions will appear here.</p>}</div>}</div>
      <div className="sidebar-bottom"><div className="sidebar-note"><div className="sidebar-note-icon"><Sparkles size={17} /></div><strong>Better answers, together.</strong><p>Find the answers you need and share what you learn.</p></div><div className="sidebar-footer"><CircleHelp size={16} /> Built for curious minds <span>↗</span></div></div>
    </aside>
    <main className="main-content">
      <header className="topbar"><span className="breadcrumb"><span>Workspace</span><span className="crumb-divider">/</span> Explore</span><div className="top-actions">{sessionPending ? <span>Loading…</span> : session?.user ? <><span className="account-name">{session.user.name}</span><button className="text-button" onClick={async () => { await authClient.signOut(); reset(); mutate(undefined, false) }}>Sign out</button></> : <Link className="sign-in-link" href="/sign-in">Sign in</Link>}</div></header>
      <section className="search-section">
        <div className="intro"><div className="eyebrow"><span className="eyebrow-dot" /> YOUR DEVELOPER SEARCH WORKSPACE</div><h1>Curiosity, meet<br /><span>clarity.</span></h1><p>From quick questions to deep dives, find the answers<br className="desktop-break" /> that help you build what&apos;s next.</p></div>
        <form className="search-box" onSubmit={search}><label className="sr-only" htmlFor="search-query">Ask a developer question</label><textarea id="search-query" placeholder="What do you want to find out?" maxLength={4000} value={query} onChange={e => setQuery(e.target.value)} /><div className="search-box-bottom"><div className="search-mode"><Globe2 size={16} /> AI answers</div><button className="submit-button" disabled={!session?.user || !query.trim() || pending} aria-label="Ask question"><ArrowRight size={20} /></button></div></form>
        <div className="search-hint"><LockKeyhole size={13} /> {session?.user ? 'Answers are saved to your account. AI can make mistakes.' : <span><Link className="inline-link" href="/sign-in">Sign in</Link> to ask questions and save your answers.</span>}</div>
        {pending && <p className="status-message" role="status">Finding your answer…</p>}
        {selected && <article className="answer-card"><div className="answer-header"><p className="answer-label">FINDITOUT ANSWER</p><button className="text-button" onClick={share}>Share answer</button></div><h2>{selected.question}</h2><div className="answer-text">{selected.answer}</div><p className="answer-footnote">AI-generated answer · Live web search is not connected</p></article>}
        {message && <p className="status-message" role="status">{message}</p>}
        <div className="suggestions-heading"><span>NOT SURE WHERE TO START?</span><span>Try asking</span></div>
        <div className="prompt-grid">{prompts.map(({ icon: Icon, label, question }) => <button className="prompt-card" key={label} onClick={() => { setQuery(question); setSelected(null) }}><span className="prompt-icon"><Icon size={18} /></span><strong>{label}</strong><span>{question}</span><ArrowRight className="prompt-arrow" size={16} /></button>)}</div>
      </section>
      <section className="bottom-section"><div><span className="bottom-kicker">THE WORKSPACE FOR WHAT&apos;S NEXT</span><h2>Go from wondering<br />to building.</h2><p>One place to explore ideas, understand the details, and move forward with confidence.</p></div><div className="feature-list"><div><span className="feature-icon"><Search size={17} /></span><div><strong>Find your answer</strong><p>Ask the questions that get you unstuck.</p></div></div><div><span className="feature-icon"><BookOpen size={17} /></span><div><strong>Keep learning</strong><p>Make sense of the tools you use every day.</p></div></div><div><span className="feature-icon"><UsersRound size={17} /></span><div><strong>Build together</strong><p>Share an answer with a link.</p></div></div></div></section>
      <footer className="footer"><span>© FindItOut</span><span>Made for the endlessly curious.</span></footer>
    </main>
  </div>
}
