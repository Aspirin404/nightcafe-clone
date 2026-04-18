import { useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useToast } from '../components/Toast'
import { useAIImage } from '../hooks/useAIImage'
import { useAIVideo } from '../hooks/useAIVideo'
import { useResourceUpload } from '../hooks/useResourceUpload'
import { IMAGE_MODELS, VIDEO_MODELS, STYLE_PRESETS, CREATE_MODES, EXAMPLE_PROMPTS } from '../data'

const PROMPT_PLACEHOLDERS = {
  image:     "Describe what you want to create... e.g. 'A mystical fox in a moonlit Japanese garden'",
  video:     "Describe your video... e.g. 'A camera slowly panning over mountain landscape at sunset'",
  character: "Describe your character... e.g. 'A young female wizard with silver hair and glowing blue eyes'",
  edit:      "Describe the edit... e.g. 'Change the background to a sunset beach'",
  img2img:   "Describe the transformation... e.g. 'Make it look like an oil painting'",
  upscale:   "Optionally describe enhancements... e.g. 'Enhance details and sharpen edges'",
}

const IMAGE_RATIOS = ['1:1','4:3','3:4','16:9','9:16']
const VIDEO_RATIOS = ['16:9','9:16','1:1','4:3','3:4']
const VIDEO_DURATIONS = [2, 4, 6, 8, 10, 12]
const RESOLUTIONS = ['1k','2k','4k']

export default function Create() {
  const showToast  = useToast()
  const navigate   = useNavigate()

  // Mode & prompt
  const [mode,      setMode]      = useState('image')
  const [prompt,    setPrompt]    = useState('')
  const [negPrompt, setNegPrompt] = useState('')

  // Image settings
  const [selImageModel, setSelImageModel] = useState(IMAGE_MODELS[0].name)
  const [ratio,       setRatio]       = useState('1:1')
  const [style,       setStyle]       = useState('None')
  const [resolution,  setResolution]  = useState('2k')

  // Video settings
  const [selVideoModel, setSelVideoModel] = useState(VIDEO_MODELS[0].name)
  const [videoRatio,    setVideoRatio]    = useState('16:9')
  const [duration,      setDuration]      = useState(4)

  // Hooks
  const { images, isLoading: imageLoading, error: imageError, generateImage, downloadImage, clearImages } = useAIImage()
  const { videos, isLoading: videoLoading, error: videoError, progress: videoProgress, generateVideo, downloadVideo, cancelGeneration, clearVideos } = useAIVideo()
  const { isUploading, error: uploadError, resourcePath, previewUrl, uploadFile, reset: resetUpload } = useResourceUpload()

  const fileInputRef = useRef(null)

  // Derived state
  const needsUpload = ['edit', 'img2img', 'upscale'].includes(mode)
  const isVideoMode = mode === 'video'
  const isGenerating = imageLoading || videoLoading
  const activeError = imageError || videoError || uploadError

  // Get selected model object
  const getImageModelId = () => {
    const found = IMAGE_MODELS.find(m => m.name === selImageModel)
    return found ? found.modelId : IMAGE_MODELS[0].modelId
  }
  const getVideoModelId = () => {
    const found = VIDEO_MODELS.find(m => m.name === selVideoModel)
    return found ? found.modelId : VIDEO_MODELS[0].modelId
  }

  const surpriseMe = () => {
    const raw = EXAMPLE_PROMPTS[Math.floor(Math.random() * EXAMPLE_PROMPTS.length)]
    const clean = raw.replace(/^[^\s]+\s/, '')
    setPrompt(clean)
    showToast('Random prompt loaded!', 'success')
  }

  const enhance = () => {
    if (!prompt.trim()) { showToast('Enter a prompt first!', 'error'); return }
    if (mode === 'character') {
      setPrompt(p => p + ', full body character sheet, detailed character design, multiple poses, concept art, white background')
    } else {
      setPrompt(p => p + ', highly detailed, 8K, masterpiece, award winning photography, trending on ArtStation')
    }
    showToast('Prompt enhanced!', 'success')
  }

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const result = await uploadFile(file)
      if (result) showToast('Image uploaded!', 'success')
    }
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleModeChange = (newMode) => {
    setMode(newMode)
    clearImages()
    clearVideos()
    resetUpload()
  }

  const generate = async () => {
    if (isGenerating || isUploading) return

    if (isVideoMode) {
      if (!prompt.trim()) { showToast('Please enter a prompt!', 'error'); return }
      await generateVideo({
        prompt: prompt.trim(),
        model: getVideoModelId(),
        ratio: videoRatio,
        duration,
      })
      return
    }

    // Image modes
    if (mode === 'upscale') {
      if (!resourcePath) { showToast('Please upload an image first!', 'error'); return }
      const upscalePrompt = prompt.trim() || 'Upscale this image to higher resolution, enhance details and maintain quality'
      await generateImage({
        prompt: upscalePrompt,
        model: getImageModelId(),
        type: 'img_2_img',
        resource_path: resourcePath,
        resolution: '4k',
      })
      return
    }

    if (!prompt.trim()) { showToast('Please enter a prompt!', 'error'); return }

    if (needsUpload) {
      if (!resourcePath) { showToast('Please upload an image first!', 'error'); return }
      await generateImage({
        prompt: prompt.trim(),
        model: getImageModelId(),
        type: 'img_2_img',
        resource_path: resourcePath,
        ratio,
        resolution,
      })
      return
    }

    // txt_2_img (image, character)
    let finalPrompt = prompt.trim()
    if (mode === 'character') {
      finalPrompt = `Character design: ${finalPrompt}`
    }
    if (style !== 'None') {
      finalPrompt += `, ${style.toLowerCase()} style`
    }
    if (negPrompt.trim()) {
      finalPrompt += `. Avoid: ${negPrompt.trim()}`
    }

    await generateImage({
      prompt: finalPrompt,
      model: getImageModelId(),
      type: 'txt_2_img',
      ratio,
      resolution,
    })
  }

  const hasResults = images.length > 0 || videos.length > 0
  const showIdle = !isGenerating && !hasResults

  return (
    <div style={{ paddingTop: 'var(--nav-height)' }}>

      {/* Mode Tabs */}
      <div className="create-top-bar">
        {CREATE_MODES.map(({ id, label }) => (
          <button
            key={id}
            className={`mode-tab ${mode === id ? 'active' : ''}`}
            onClick={() => handleModeChange(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="create-inner">

        {/* LEFT PANEL */}
        <div className="left-panel">

          {/* Prompt */}
          <div style={{ marginBottom: 20 }}>
            <span className="panel-section-title">Prompt</span>
            <textarea
              className="prompt-textarea"
              placeholder={PROMPT_PLACEHOLDERS[mode]}
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              disabled={isGenerating}
            />
            <div className="prompt-actions">
              <button className="btn btn-ghost" onClick={surpriseMe} disabled={isGenerating}>Surprise Me</button>
              <button className="btn btn-ghost" onClick={enhance} disabled={isGenerating}>Enhance</button>
            </div>
          </div>

          {/* Upload zone for modes that need it */}
          {needsUpload && (
            <div style={{ marginBottom: 20 }}>
              <span className="panel-section-title">
                Source Image <span style={{ color: '#ef4444', fontSize: 10 }}>*required</span>
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                style={{ display: 'none' }}
              />
              {previewUrl ? (
                <div className="upload-preview-wrap">
                  <img src={previewUrl} alt="Uploaded" className="upload-preview-img" />
                  <div className="upload-preview-actions">
                    <button
                      className="btn btn-ghost"
                      style={{ fontSize: 11, padding: '4px 10px' }}
                      onClick={() => { resetUpload(); }}
                      disabled={isGenerating}
                    >
                      Remove
                    </button>
                    <button
                      className="btn btn-ghost"
                      style={{ fontSize: 11, padding: '4px 10px' }}
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isGenerating}
                    >
                      Replace
                    </button>
                  </div>
                  {isUploading && <div className="upload-progress-bar"><div className="upload-progress-fill" /></div>}
                </div>
              ) : (
                <div
                  className="upload-zone"
                  onClick={() => !isGenerating && fileInputRef.current?.click()}
                  style={{ cursor: isGenerating ? 'not-allowed' : 'pointer' }}
                >
                  {isUploading ? 'Uploading...' : 'Click to upload an image (JPG, PNG, WebP, max 10MB)'}
                </div>
              )}
            </div>
          )}

          {/* Negative Prompt (image/character only) */}
          {(mode === 'image' || mode === 'character') && (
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
                disabled={isGenerating}
              />
            </div>
          )}

          <hr className="panel-divider" />

          {/* Model Selection */}
          <div style={{ marginBottom: 20 }}>
            <span className="panel-section-title">{isVideoMode ? 'Video Model' : 'AI Model'}</span>
            <div className="model-pill-grid">
              {isVideoMode ? (
                VIDEO_MODELS.map(({ name, pro }) => (
                  <button
                    key={name}
                    className={`model-pill ${selVideoModel === name ? 'selected' : ''}`}
                    onClick={() => {
                      if (pro) { showToast('PRO model - upgrade to use!', 'error'); return }
                      setSelVideoModel(name)
                    }}
                    disabled={isGenerating}
                  >
                    {name}
                    {pro && <span className="pro-tag">PRO</span>}
                  </button>
                ))
              ) : (
                IMAGE_MODELS.map(({ name, pro }) => (
                  <button
                    key={name}
                    className={`model-pill ${selImageModel === name ? 'selected' : ''}`}
                    onClick={() => {
                      if (pro) { showToast('PRO model - upgrade to use!', 'error'); return }
                      setSelImageModel(name)
                    }}
                    disabled={isGenerating}
                  >
                    {name}
                    {pro && <span className="pro-tag">PRO</span>}
                  </button>
                ))
              )}
            </div>
          </div>

          <hr className="panel-divider" />

          {/* Aspect Ratio */}
          <div style={{ marginBottom: 20 }}>
            <span className="panel-section-title">Aspect Ratio</span>
            <div className="ratio-grid">
              {(isVideoMode ? VIDEO_RATIOS : IMAGE_RATIOS).map(r => (
                <button
                  key={r}
                  className={`ratio-btn ${(isVideoMode ? videoRatio : ratio) === r ? 'active' : ''}`}
                  onClick={() => isVideoMode ? setVideoRatio(r) : setRatio(r)}
                  disabled={isGenerating}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Video Duration */}
          {isVideoMode && (
            <>
              <hr className="panel-divider" />
              <div style={{ marginBottom: 20 }}>
                <span className="panel-section-title">Duration (seconds)</span>
                <div className="ratio-grid">
                  {VIDEO_DURATIONS.map(d => (
                    <button
                      key={d}
                      className={`ratio-btn ${duration === d ? 'active' : ''}`}
                      onClick={() => setDuration(d)}
                      disabled={isGenerating}
                    >
                      {d}s
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Resolution (image modes that support it) */}
          {!isVideoMode && !needsUpload && (
            <>
              <hr className="panel-divider" />
              <div style={{ marginBottom: 20 }}>
                <span className="panel-section-title">Resolution</span>
                <div className="ratio-grid">
                  {RESOLUTIONS.map(r => (
                    <button
                      key={r}
                      className={`ratio-btn ${resolution === r ? 'active' : ''}`}
                      onClick={() => setResolution(r)}
                      disabled={isGenerating}
                    >
                      {r.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Style Presets (image/character only) */}
          {(mode === 'image' || mode === 'character') && (
            <>
              <hr className="panel-divider" />
              <div style={{ marginBottom: 20 }}>
                <span className="panel-section-title">Style Preset</span>
                <div className="style-preset-grid">
                  {STYLE_PRESETS.map((s, i) => (
                    <div
                      key={s}
                      className={`style-preset ${style === s ? 'selected' : ''}`}
                      onClick={() => !isGenerating && setStyle(s)}
                    >
                      <img src={`https://picsum.photos/seed/style${i + 1}/100/100`} alt={s} />
                      <div className="style-name">{s}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Generate Button */}
          <button
            className="generate-btn"
            onClick={generate}
            disabled={isGenerating || isUploading || (needsUpload && !resourcePath)}
          >
            {isGenerating
              ? <><div className="spinner" /> {isVideoMode ? 'Generating Video...' : 'Generating...'}</>
              : isVideoMode ? 'Generate Video' : 'Generate'}
          </button>

          {isVideoMode && isGenerating && (
            <button
              className="btn btn-ghost btn-full"
              style={{ marginTop: 8 }}
              onClick={cancelGeneration}
            >
              Cancel
            </button>
          )}

          {mode === 'upscale' && (
            <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--text-muted)', marginTop: 10 }}>
              Upscales to 4K resolution automatically
            </p>
          )}
        </div>

        {/* RIGHT PANEL */}
        <div className="right-panel">
          <div className="result-area">
            <div className="result-header">
              <h2 className="result-title">Your Creations</h2>
              <div className="result-header-actions">
                {hasResults && (
                  <button className="btn btn-ghost" onClick={() => { clearImages(); clearVideos(); }}>
                    Clear
                  </button>
                )}
                <Link to="/explore" className="btn btn-ghost">Explore</Link>
              </div>
            </div>

            {/* Error */}
            {activeError && (
              <div className="error-banner">
                <span>{activeError}</span>
              </div>
            )}

            {/* Empty state */}
            {showIdle && !activeError && (
              <div className="empty-state">
                <div className="empty-icon">
                  {isVideoMode ? '🎬' : needsUpload ? '🖼️' : '🎨'}
                </div>
                <h3>
                  {isVideoMode ? 'Create your first AI video' :
                   needsUpload ? 'Upload an image to get started' :
                   'Your canvas awaits'}
                </h3>
                <p>
                  {isVideoMode
                    ? 'Type a prompt on the left and hit Generate to create an AI video.'
                    : needsUpload
                    ? 'Upload an image on the left, describe your changes, and hit Generate.'
                    : 'Type a prompt on the left and hit Generate to create your first AI artwork.'}
                </p>
                {!needsUpload && !isVideoMode && (
                  <>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 16 }}>Need inspiration? Try one of these:</p>
                    <div className="example-prompts">
                      {EXAMPLE_PROMPTS.map(p => (
                        <button key={p} className="example-btn" onClick={() => { setPrompt(p.replace(/^[^\s]+\s/, '')); showToast('Prompt loaded!', 'success') }}>
                          {p}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Loading state */}
            {isGenerating && (
              <div className="loading-state">
                <div className="spinner" style={{ width: 40, height: 40, borderWidth: 3 }} />
                <div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
                    {isVideoMode ? 'Generating your video...' : 'Generating your artwork...'}
                  </h3>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                    {isVideoMode
                      ? (videoProgress || 'This may take 1-5 minutes. Please wait...')
                      : 'This usually takes 10-30 seconds...'}
                  </p>
                </div>
              </div>
            )}

            {/* Image Results */}
            {!isGenerating && images.length > 0 && (
              <div className="result-grid">
                {images.map((img, i) => (
                  <div key={i} className="result-image-card">
                    <img src={img.url} alt={`Generated art ${i + 1}`} crossOrigin="anonymous" loading="lazy" />
                    <div className="result-image-actions">
                      <button onClick={() => { downloadImage(i); showToast('Downloading...', 'success') }}>Save</button>
                      <button onClick={() => { navigator.clipboard?.writeText(img.url); showToast('URL copied!', 'success') }}>Copy URL</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Video Results */}
            {!isGenerating && videos.length > 0 && (
              <div className="video-result-grid">
                {videos.map((vid, i) => (
                  <div key={i} className="video-result-card">
                    <video src={vid.url} controls className="video-player" crossOrigin="anonymous">
                      Your browser does not support video.
                    </video>
                    <div className="video-result-actions">
                      <button className="btn btn-ghost" onClick={() => { downloadVideo(i); showToast('Downloading...', 'success') }}>
                        Download
                      </button>
                      <button className="btn btn-ghost" onClick={() => { navigator.clipboard?.writeText(vid.url); showToast('URL copied!', 'success') }}>
                        Copy URL
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
