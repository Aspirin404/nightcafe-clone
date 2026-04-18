import { useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useToast } from '../components/Toast'
import { CREATE_MODELS, STYLE_PRESETS, CREATE_MODES, EXAMPLE_PROMPTS } from '../data'

const PROMPT_PLACEHOLDERS = {
  image:     "Describe what you want to create... e.g. 'A mystical fox in a moonlit Japanese garden'",
  video:     "Describe your video... e.g. 'A camera slowly panning over mountain landscape at sunset'",
  character: "Describe your character... e.g. 'A young female wizard with silver hair and glowing blue eyes'",
  edit:      "Describe the edit... e.g. 'Change the background to a sunset beach'",
  img2img:   "Describe the transformation... e.g. 'Make it look like an oil painting'",
  upscale:   "Upload an image to upscale to 4K resolution",
}

const delay = ms => new Promise(r => setTimeout(r, ms))

export default function Create() {
  const showToast  = useToast()
  const navigate   = useNavigate()

  // State
  const [mode,        setMode]        = useState('image')
  const [prompt,      setPrompt]      = useState('')
  const [negPrompt,   setNegPrompt]   = useState('')
  const [selModel,    setSelModel]    = useState('Nano Banana 2')
  const [ratio,       setRatio]       = useState('1:1')
  const [style,       setStyle]       = useState('None')
  const [count,       setCount]       = useState(4)
  const [cfg,         setCfg]         = useState(7)
  const [steps,       setSteps]       = useState(30)
  const [advOpen,     setAdvOpen]     = useState(false)
  const [credits,     setCredits]     = useState(5)
  const [generating,  setGenerating]  = useState(false)
  const [progress,    setProgress]    = useState(0)
  const [progressTxt, setProgressTxt] = useState('')
  const [results,     setResults]     = useState([])   // array of seeds
  const [history,     setHistory]     = useState([])
  const [phase,       setPhase]       = useState('idle') // idle | loading | done

  const RATIOS = ['1:1','4:3','3:4','16:9','9:16','2:3']

  const surpriseMe = () => {
    const clean = EXAMPLE_PROMPTS[Math.floor(Math.random() * EXAMPLE_PROMPTS.length)].replace(/^[^\s]+\s/, '')
    setPrompt(clean)
    showToast('🎲 Random prompt loaded!', 'success')
  }

  const enhance = () => {
    if (!prompt.trim()) { showToast('Enter a prompt first!', 'error'); return }
    setPrompt(p => p + ', highly detailed, 8K, masterpiece, award winning photography, trending on ArtStation')
    showToast('✨ Prompt enhanced!', 'success')
  }

  const generate = async () => {
    if (generating) return
    if (!prompt.trim()) { showToast('Please enter a prompt first!', 'error'); return }
    if (credits <= 0) { showToast('Out of credits! Get more →', 'error'); setTimeout(() => navigate('/pricing'), 1500); return }

    setGenerating(true); setPhase('loading'); setProgress(0)

    const stages = [
      { p: 15, t: 'Loading model...'      },
      { p: 35, t: 'Processing prompt...'  },
      { p: 60, t: 'Generating image...'   },
      { p: 80, t: 'Applying style...'     },
      { p: 95, t: 'Finalizing...'         },
    ]
    for (const { p, t } of stages) {
      await delay(600); setProgress(p); setProgressTxt(t)
    }
    await delay(800); setProgress(100)

    const ts     = Date.now()
    const seeds  = Array.from({ length: Math.min(count, 4) }, (_, i) => `gen${ts}${i}`)
    setResults(seeds)
    setHistory(h => [...seeds.map(s => `https://picsum.photos/seed/${s}/80/80`), ...h].slice(0, 8))
    setCredits(c => Math.max(0, c - 2))
    setPhase('done')
    setGenerating(false)
    showToast(`🎨 ${seeds.length} images generated!`, 'success')
  }

  return (
    <div style={{ paddingTop: 'var(--nav-height)' }}>

      {/* Mode Tabs */}
      <div className="create-top-bar">
        {CREATE_MODES.map(({ id, label }) => (
          <button
            key={id}
            className={`mode-tab ${mode === id ? 'active' : ''}`}
            onClick={() => setMode(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="create-inner">

        {/* ── LEFT PANEL ───────────────────────────── */}
        <div className="left-panel">

          {/* Credits */}
          <div className="credit-bar">
            <span>⚡</span>
            <span>Credits:</span>
            <span className="credit-count">{credits}</span>
            <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>Fast</span>
            <Link to="/pricing" className="credits-help">Get More →</Link>
          </div>

          {/* Prompt */}
          <div style={{ marginBottom: 20 }}>
            <span className="panel-section-title">Prompt</span>
            <textarea
              className="prompt-textarea"
              placeholder={PROMPT_PLACEHOLDERS[mode]}
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
            />
            <div className="prompt-actions">
              <button className="btn btn-ghost" onClick={surpriseMe}>🎲 Surprise Me</button>
              <button className="btn btn-ghost" onClick={enhance}>✨ Enhance</button>
            </div>
          </div>

          {/* Negative Prompt */}
          <div style={{ marginBottom: 20 }}>
            <span className="panel-section-title">
              Negative Prompt <span style={{ color: 'var(--text-muted)', fontSize: 10, fontWeight: 400 }}>(optional)</span>
            </span>
            <textarea
              className="prompt-textarea"
              placeholder="What to avoid... e.g. 'blurry, ugly, low quality, watermark'"
              style={{ minHeight: 70 }}
              value={negPrompt}
              onChange={e => setNegPrompt(e.target.value)}
            />
          </div>

          <hr className="panel-divider" />

          {/* Model */}
          <div style={{ marginBottom: 20 }}>
            <span className="panel-section-title">AI Model</span>
            <div className="model-pill-grid">
              {CREATE_MODELS.map(({ name, pro }) => (
                <button
                  key={name}
                  className={`model-pill ${selModel === name ? 'selected' : ''}`}
                  onClick={() => {
                    setSelModel(name)
                    if (pro) showToast('🔒 PRO model — upgrade to use!', 'error')
                  }}
                >
                  {name}
                  {pro && <span className="pro-tag">PRO</span>}
                </button>
              ))}
            </div>
          </div>

          <hr className="panel-divider" />

          {/* Aspect Ratio */}
          <div style={{ marginBottom: 20 }}>
            <span className="panel-section-title">Aspect Ratio</span>
            <div className="ratio-grid">
              {RATIOS.map(r => (
                <button
                  key={r}
                  className={`ratio-btn ${ratio === r ? 'active' : ''}`}
                  onClick={() => setRatio(r)}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <hr className="panel-divider" />

          {/* Style Presets */}
          <div style={{ marginBottom: 20 }}>
            <span className="panel-section-title">Style Preset</span>
            <div className="style-preset-grid">
              {STYLE_PRESETS.map((s, i) => (
                <div
                  key={s}
                  className={`style-preset ${style === s ? 'selected' : ''}`}
                  onClick={() => setStyle(s)}
                >
                  <img src={`https://picsum.photos/seed/style${i + 1}/100/100`} alt={s} />
                  <div className="style-name">{s}</div>
                </div>
              ))}
            </div>
          </div>

          <hr className="panel-divider" />

          {/* Sliders */}
          <div className="slider-wrap">
            <div className="slider-header">
              <span className="slider-label">Number of Images</span>
              <span className="slider-value">{count}</span>
            </div>
            <input type="range" min={1} max={8} value={count} onChange={e => setCount(+e.target.value)} />
          </div>

          <div className="slider-wrap">
            <div className="slider-header">
              <span className="slider-label">Creativity (CFG Scale)</span>
              <span className="slider-value">{cfg}</span>
            </div>
            <input type="range" min={1} max={20} value={cfg} onChange={e => setCfg(+e.target.value)} />
          </div>

          {/* Advanced */}
          <button className="advanced-toggle" onClick={() => setAdvOpen(o => !o)}>
            ⚙️ Advanced Settings
            <span style={{ transition: 'transform 0.2s', display: 'inline-block', transform: advOpen ? 'rotate(180deg)' : 'none' }}>⌄</span>
          </button>

          {advOpen && (
            <div className="advanced-panel">
              <div className="slider-wrap">
                <div className="slider-header">
                  <span className="slider-label">Steps</span>
                  <span className="slider-value">{steps}</span>
                </div>
                <input type="range" min={10} max={50} value={steps} onChange={e => setSteps(+e.target.value)} />
              </div>
              <div style={{ marginTop: 16 }}>
                <span className="panel-section-title">Seed (blank = random)</span>
                <input type="number" className="form-control" placeholder="e.g. 42" />
              </div>
              <div style={{ marginTop: 16 }}>
                <span className="panel-section-title">Sampler</span>
                <select className="form-control">
                  {['DPM++ 2M Karras','Euler a','DDIM','DPM++ SDE Karras','UniPC'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div style={{ marginTop: 16 }}>
                <span className="panel-section-title">Start Image (optional)</span>
                <div className="upload-zone" onClick={() => showToast('Upload feature coming soon!', 'success')}>
                  📁 Click to upload an image
                </div>
              </div>
            </div>
          )}

          {/* Generate */}
          <button className="generate-btn" onClick={generate} disabled={generating}>
            {generating
              ? <><div className="spinner" /> Generating...</>
              : '✨ Generate'}
          </button>
          <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--text-muted)', marginTop: 10 }}>
            Costs ~1–3 credits per generation
          </p>
        </div>

        {/* ── RIGHT PANEL ──────────────────────────── */}
        <div className="right-panel">
          <div className="result-area">
            <div className="result-header">
              <h2 className="result-title">Your Creations</h2>
              <div className="result-header-actions">
                <button className="btn btn-ghost" onClick={() => showToast('History coming soon!', 'success')}>📂 History</button>
                <Link to="/explore" className="btn btn-ghost">🌐 Explore</Link>
              </div>
            </div>

            {/* Empty state */}
            {phase === 'idle' && (
              <div className="empty-state">
                <div className="empty-icon">🎨</div>
                <h3>Your canvas awaits</h3>
                <p>Type a prompt on the left and hit Generate to create your first AI artwork.</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 16 }}>Need inspiration? Try one of these:</p>
                <div className="example-prompts">
                  {EXAMPLE_PROMPTS.map(p => (
                    <button key={p} className="example-btn" onClick={() => { setPrompt(p.replace(/^[^\s]+\s/, '')); showToast('Prompt loaded!', 'success') }}>
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Loading state */}
            {phase === 'loading' && (
              <div className="loading-state">
                <div style={{ fontSize: 48 }}>🌙</div>
                <div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Generating your artwork...</h3>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>This usually takes 5–15 seconds</p>
                </div>
                <div className="progress-bar-wrap">
                  <div className="progress-bar" style={{ width: `${progress}%` }} />
                </div>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{progressTxt}</p>
              </div>
            )}

            {/* Results */}
            {phase === 'done' && (
              <>
                <div className="result-grid">
                  {results.map(seed => (
                    <div key={seed} className="result-image-card">
                      <img src={`https://picsum.photos/seed/${seed}/400/400`} alt="Generated art" loading="lazy" />
                      <div className="result-image-actions">
                        <button onClick={() => showToast('❤️ Liked & saved!', 'success')}>❤️ Like</button>
                        <button onClick={() => showToast('📤 Published to gallery!', 'success')}>📤 Publish</button>
                        <button onClick={() => showToast('⬇️ Downloading...', 'success')}>⬇️ Save</button>
                        <button onClick={generate}>🔄 Vary</button>
                      </div>
                    </div>
                  ))}
                </div>

                {history.length > 0 && (
                  <div className="history-section">
                    <div className="history-label">Recent Creations</div>
                    <div className="history-strip">
                      {history.map((src, i) => (
                        <img key={i} className="history-thumb" src={src} alt="History" onClick={() => showToast('Loading from history...', 'success')} />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
