import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import ArtCard from '../components/ArtCard'
import ArtModal from '../components/ArtModal'
import BackToTop from '../components/BackToTop'
import { useToast } from '../components/Toast'
import { ARTWORKS, TAGS } from '../data'

const FILTERS = [
  { key: 'mixed',                 label: 'Default'              },
  { key: 'hottest',               label: 'Hot'                  },
  { key: 'new',                   label: 'New'                  },
  { key: 'top-hour',              label: 'Top: Hour'            },
  { key: 'top-day',               label: 'Top: Day'             },
  { key: 'top-week',              label: 'Top: Week'            },
  { key: 'top-month',             label: 'Top: Month'           },
  { key: 'top-all',               label: 'Top: All'             },
  { key: 'comments',              label: 'Popular Discussions'  },
  { key: 'latest-daily-challenge',label: 'Latest Daily Challenge'},
  { key: 'newbies',               label: 'Newbies'              },
]

const MODELS_FILTER = ['Nano Banana 2','Flux 2 Dev','DALL·E 3','Ideogram 3','HiDream','GPT Image 1.5','SDXL']
const PAGE_SIZE = 24

export default function Explore() {
  const showToast   = useToast()
  const [filter,    setFilter]    = useState('mixed')
  const [activeTag, setActiveTag] = useState(null)
  const [search,    setSearch]    = useState('')
  const [modelF,    setModelF]    = useState('')
  const [page,      setPage]      = useState(1)
  const [selected,  setSelected]  = useState(null)

  const filtered = useMemo(() => {
    let list = [...ARTWORKS]
    if (activeTag) list = list.filter(a => a.tags.includes(activeTag))
    if (modelF)    list = list.filter(a => a.model === modelF)
    if (search)    list = list.filter(a =>
      a.prompt.toLowerCase().includes(search.toLowerCase()) ||
      a.tags.some(t => t.includes(search.toLowerCase()))
    )
    if (filter !== 'mixed') list = [...list].sort(() => Math.random() - 0.5)
    return list
  }, [filter, activeTag, search, modelF])

  const displayed = filtered.slice(0, page * PAGE_SIZE)
  const hasMore   = displayed.length < filtered.length

  const handleFilter = (key, label) => {
    setFilter(key); setActiveTag(null); setPage(1)
    showToast(`Showing: ${label}`, 'success')
  }
  const handleTag = (tag) => {
    setActiveTag(t => t === tag ? null : tag)
    setPage(1)
    showToast(`Filtered by #${tag}`, 'success')
  }

  return (
    <div className="page">

      {/* Header */}
      <div className="explore-header">
        <h1>Explore AI Generated Art</h1>
        <p>Browse the best AI generated artworks created with NightCafe</p>
        <div className="tag-cloud">
          <span className="tag-label">Popular:</span>
          {TAGS.map(tag => (
            <button
              key={tag}
              className={`tag ${activeTag === tag ? 'active' : ''}`}
              onClick={() => handleTag(tag)}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="explore-controls">
        <div className="explore-search-row">
          {/* Filter tabs */}
          <div className="filter-tabs">
            {FILTERS.map(({ key, label }) => (
              <button
                key={key}
                className={`filter-tab ${filter === key ? 'active' : ''}`}
                onClick={() => handleFilter(key, label)}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Search + model */}
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                className="search-input"
                placeholder="Search artworks..."
                value={search}
                onChange={e => { setSearch(e.target.value); setPage(1) }}
              />
            </div>
            <select
              className="filter-select"
              value={modelF}
              onChange={e => { setModelF(e.target.value); setPage(1); if (e.target.value) showToast(`Filtered by ${e.target.value}`, 'success') }}
            >
              <option value="">All Models</option>
              {MODELS_FILTER.map(m => <option key={m}>{m}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <div className="explore-main">
        {displayed.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 24px', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <p>No artworks found. Try a different search.</p>
          </div>
        ) : (
          <div className="masonry-grid">
            {displayed.map(art => (
              <ArtCard key={art.id} art={art} onClick={setSelected} />
            ))}
          </div>
        )}

        {hasMore && (
          <div className="load-more-wrap">
            <button className="btn btn-outline btn-lg" onClick={() => setPage(p => p + 1)}>
              Load More
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      {selected && <ArtModal art={selected} onClose={() => setSelected(null)} />}

      <BackToTop />
    </div>
  )
}
