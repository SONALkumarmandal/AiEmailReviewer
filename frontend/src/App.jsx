import { useState } from 'react'
import { generateReply as generateReplyDraft, summarizeEmail } from './services/emailApi.js'
import './App.css'

const sampleEmail = `Hi Alex,

Thanks for sending over the proposal. The team reviewed it this morning and we’re excited to move forward with the website redesign.

Could you send us a revised timeline by Friday? We’re hoping to kick off the project on April 15 and have the first round of designs ready by May 3. Our budget is capped at $18,000, so please include a breakdown of the design and development phases.

One more thing: we’d love to keep our existing CMS if possible. Let me know if you need anything from our side.

Best,
Morgan`

const iconPaths = {
  sparkle: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z" /></>,
  inbox: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 13h5l2 3h4l2-3h5" /></>,
  send: <><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></>,
  file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M8 13h8M8 17h8" /></>,
  copy: <><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  link: <><path d="M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 2.9l-1.7 1.7" /><path d="M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7" /></>,
}

function Icon({ name, size = 18 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{iconPaths[name]}</svg>
}

function App() {
  const [email, setEmail] = useState('')
  const [summary, setSummary] = useState(null)
  const [reply, setReply] = useState('')
  const [loading, setLoading] = useState('')
  const [notice, setNotice] = useState('')

  async function summarize() {
    if (!email.trim()) {
      setNotice('Paste an email first to get your summary.')
      return
    }
    setNotice('')
    setLoading('summary')
    try {
      setSummary(await summarizeEmail(email))
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Could not summarize this email.')
    } finally {
      setLoading('')
    }
  }

  async function generateReply() {
    if (!email.trim()) {
      setNotice('Paste an email first to draft a reply.')
      return
    }
    setNotice('')
    setLoading('reply')
    try {
      setReply(await generateReplyDraft(email))
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Could not generate a reply.')
    } finally {
      setLoading('')
    }
  }

  async function copyReply() {
    try {
      await navigator.clipboard.writeText(reply)
      setNotice('Reply copied to clipboard.')
    } catch {
      setNotice('Could not access the clipboard. Select and copy the reply instead.')
    }
  }

  function loadSample() {
    setEmail(sampleEmail)
    setSummary(null)
    setReply('')
    setNotice('')
  }

  return (
    <main className="app-shell min-h-screen">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="Maily home">
          <span className="brand-mark"><Icon name="sparkle" size={20} /></span>
          <span>maily<span className="brand-period">.</span></span>
        </a>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <button className="nav-item active"><Icon name="inbox" /> <span>Email assistant</span><span className="nav-count">1</span></button>
        </nav>
        <div className="sidebar-bottom">
          <div className="user-card">
            <div className="avatar">JD</div>
            <div className="user-info"><strong>Jamie Davis</strong></div>
            <button className="more-button" aria-label="More account options">···</button>
          </div>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> <strong>Email assistant</strong></div>
          <div className="topbar-right"><span className="secure-label"><span className="secure-dot" /> Your emails stay private</span><button className="help-button" aria-label="Help">?</button></div>
        </header>

        <div className="workspace-content">
          <div className="page-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> YOUR PERSONAL WRITING SIDEKICK</div>
              <h1>Make email feel <em>effortless.</em></h1>
              <p>Get the gist, find the important bits, and write a thoughtful reply in seconds.</p>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="orbit orbit-one" /><div className="orbit orbit-two" />
              <div className="hero-glow" />
              <div className="floating-mail">
                <div className="mail-top"><span /><span /><span /></div>
                <div className="mail-lines"><i /><i /><i /></div>
                <div className="mail-stamp"><Icon name="sparkle" size={17} /></div>
              </div>
              <div className="float-chip"><Icon name="check" size={14} /> All caught up</div>
              <div className="float-sparkle">✳</div>
            </div>
          </div>

          <div className="content-grid">
            <section className="email-card">
              <div className="card-heading">
                <div className="section-title"><span className="step-number">01</span><div><h2>Drop in your email</h2><p>Paste a message below and we’ll take it from here.</p></div></div>
                <button className="sample-button" onClick={loadSample}><Icon name="file" size={15} /> Try a sample</button>
              </div>
              <label className="sr-only" htmlFor="email-input">Email text</label>
              <textarea id="email-input" value={email} onChange={(event) => { setEmail(event.target.value); setSummary(null); setReply(''); setNotice('') }} placeholder="Paste your email here...&#10;&#10;The more context you share, the more helpful your assistant can be." />
              <div className="input-footer"><span><Icon name="link" size={14} /> Your message is only used to generate a response</span><span>{email.length} characters</span></div>
              {notice && <p className="notice" role="status">{notice}</p>}
              <div className="actions-row">
                <button className="primary-button" onClick={summarize} disabled={Boolean(loading)}>{loading === 'summary' ? <span className="loading-spinner animate-spin" aria-hidden="true" /> : <Icon name="sparkle" size={17} />}{loading === 'summary' ? 'Finding the important bits...' : 'Summarize email'}<span className="button-arrow">↗</span></button>
                <button className="secondary-button" onClick={generateReply} disabled={Boolean(loading)}>{loading === 'reply' ? <span className="loading-spinner animate-spin" aria-hidden="true" /> : <Icon name="send" size={16} />}{loading === 'reply' ? 'Writing your reply...' : 'Write a reply'}</button>
              </div>
              {reply && (
                <div className="reply-card">
                  <div className="result-heading"><div><span className="result-icon reply-icon"><Icon name="send" size={16} /></span><div><h3>Your reply draft</h3><span>Review and edit before sending</span></div></div><button className="copy-button" onClick={copyReply}><Icon name="copy" size={15} /> Copy</button></div>
                  <p className="reply-copy">{reply}</p>
                </div>
              )}
            </section>

            <aside className="results-column">
              <div className={`summary-card ${summary ? 'has-summary' : ''}`}>
                <div className="result-heading"><div><span className="result-icon"><Icon name="sparkle" size={17} /></span><div><h3>The quick read</h3><span>{summary ? 'Here’s what matters most' : 'Your summary will appear here'}</span></div></div><span className="ai-badge">AI SUMMARY</span></div>
                {summary ? (
                  <div className="summary-content">
                    <p className="summary-overview">{summary.overview || 'Email received. Review the message for its key context and requests.'}</p>
                    {summary.actionItems.length > 0 && <div className="summary-section"><h4>NEEDS YOUR ATTENTION</h4>{summary.actionItems.map((item, index) => <div className="action-item" key={`${item}-${index}`}><span className="action-bullet"><Icon name="arrow" size={12} /></span><span>{item}</span></div>)}</div>}
                    {summary.details.length > 0 && <div className="detail-pills">{summary.details.map((item) => <span className="detail-pill" key={item}><Icon name={item.startsWith('Timeline') ? 'clock' : 'file'} size={13} />{item}</span>)}</div>}
                  </div>
                ) : (
                  <div className="empty-summary">
                    <div className="empty-illustration"><div className="empty-paper"><i /><i /><i /><span><Icon name="sparkle" size={16} /></span></div></div>
                    <p>Once you add an email, we’ll pull out the key points, action items, and dates for you.</p>
                  </div>
                )}
              </div>
              <div className="tip-card"><span className="tip-icon">✳</span><p><strong>A little tip</strong> <span>Clear context makes for better summaries. Include the whole thread if it helps.</span></p></div>
            </aside>
          </div>
          <footer className="page-footer"><span>Made for calmer inboxes.</span><span><span className="secure-dot" /> Maily AI <span className="footer-divider">·</span> API mode</span></footer>
        </div>
      </section>
    </main>
  )
}

export default App
