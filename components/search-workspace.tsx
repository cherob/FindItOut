'use client'

import { useState } from 'react'
import { ArrowRight, BookOpen, Braces, CircleHelp, Code2, Compass, Globe2, Layers3, LockKeyhole, MessageSquareText, Plus, Search, Sparkles, UsersRound } from 'lucide-react'

const prompts = [
  { icon: Code2, label: 'Understand a concept', question: 'Explain how React Server Components work' },
  { icon: Braces, label: 'Solve a coding problem', question: 'How do I debug a memory leak in Node.js?' },
  { icon: Layers3, label: 'Explore a technology', question: 'When should I use a vector database?' },
]

export function SearchWorkspace() {
  const [query, setQuery] = useState('')

  return <div className="app-shell">
    <aside className="sidebar" aria-label="Workspace navigation">
      <a className="brand" href="/" aria-label="FindItOut home"><span className="brand-mark"><Search size={19} strokeWidth={3} /></span><span>finditout<span className="brand-dot">.</span></span></a>
      <div className="workspace-label">YOUR WORKSPACE</div>
      <button className="new-search" onClick={() => setQuery('')}><Plus size={17} /> New search <span>⌘ K</span></button>
      <div className="nav-section"><div className="section-label">DISCOVER</div><div className="nav-active"><Compass size={17} /> Explore</div><div className="nav-muted"><MessageSquareText size={17} /> Your searches <span>Soon</span></div><div className="nav-muted"><UsersRound size={17} /> Shared with you <span>Soon</span></div></div>
      <div className="sidebar-bottom"><div className="sidebar-note"><div className="sidebar-note-icon"><Sparkles size={17} /></div><strong>Better answers, together.</strong><p>Find the answers you need and share what you learn.</p></div><div className="sidebar-footer"><CircleHelp size={16} /> Built for curious minds <span>↗</span></div></div>
    </aside>
    <main className="main-content">
      <header className="topbar"><span className="breadcrumb"><span>Workspace</span><span className="crumb-divider">/</span> Explore</span><div className="top-actions"><span className="setup-badge"><span /> SETUP IN PROGRESS</span></div></header>
      <section className="search-section">
        <div className="intro"><div className="eyebrow"><span className="eyebrow-dot" /> YOUR DEVELOPER SEARCH WORKSPACE</div><h1>Curiosity, meet<br /><span>clarity.</span></h1><p>From quick questions to deep dives, find the answers<br className="desktop-break" /> that help you build what&apos;s next.</p></div>
        <div className="search-box"><label className="sr-only" htmlFor="search-query">Ask a developer question</label><textarea id="search-query" placeholder="What do you want to find out?" value={query} onChange={e => setQuery(e.target.value)} /><div className="search-box-bottom"><div className="search-mode"><Globe2 size={16} /> Developer search <span>⌄</span></div><button className="submit-button" disabled aria-label="Search unavailable during setup"><ArrowRight size={20} /></button></div></div>
        <div className="search-hint"><LockKeyhole size={13} /> Search will be available once account setup is complete.</div>
        <div className="suggestions-heading"><span>NOT SURE WHERE TO START?</span><span>Try asking</span></div>
        <div className="prompt-grid">{prompts.map(({ icon: Icon, label, question }) => <button className="prompt-card" key={label} onClick={() => setQuery(question)}><span className="prompt-icon"><Icon size={18} /></span><strong>{label}</strong><span>{question}</span><ArrowRight className="prompt-arrow" size={16} /></button>)}</div>
      </section>
      <section className="bottom-section"><div><span className="bottom-kicker">THE WORKSPACE FOR WHAT&apos;S NEXT</span><h2>Go from wondering<br />to building.</h2><p>One place to explore ideas, understand the details, and move forward with confidence.</p></div><div className="feature-list"><div><span className="feature-icon"><Search size={17} /></span><div><strong>Find your answer</strong><p>Ask the questions that get you unstuck.</p></div></div><div><span className="feature-icon"><BookOpen size={17} /></span><div><strong>Keep learning</strong><p>Make sense of the tools you use every day.</p></div></div><div><span className="feature-icon"><UsersRound size={17} /></span><div><strong>Build together</strong><p>Bring your team along for the discovery.</p></div></div></div></section>
      <footer className="footer"><span>© FindItOut</span><span>Made for the endlessly curious.</span></footer>
    </main>
  </div>
}
