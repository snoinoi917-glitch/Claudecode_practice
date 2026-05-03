'use client'

import { useState } from 'react'
import type { Library } from '@/lib/calil'
import LibraryCard from '@/components/LibraryCard'

const PREFS = [
  '北海道', '青森県', '岩手県', '宮城県', '秋田県', '山形県', '福島県',
  '茨城県', '栃木県', '群馬県', '埼玉県', '千葉県', '東京都', '神奈川県',
  '新潟県', '富山県', '石川県', '福井県', '山梨県', '長野県',
  '岐阜県', '静岡県', '愛知県', '三重県',
  '滋賀県', '京都府', '大阪府', '兵庫県', '奈良県', '和歌山県',
  '鳥取県', '島根県', '岡山県', '広島県', '山口県',
  '徳島県', '香川県', '愛媛県', '高知県',
  '福岡県', '佐賀県', '長崎県', '熊本県', '大分県', '宮崎県', '鹿児島県', '沖縄県',
]

export default function Home() {
  const [pref, setPref] = useState('')
  const [city, setCity] = useState('')
  const [libraries, setLibraries] = useState<Library[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searched, setSearched] = useState(false)
  const [geoLoading, setGeoLoading] = useState(false)

  async function handleSearch(geocode?: string) {
    if (!pref && !city && !geocode) {
      setError('都道府県または市区町村を入力してください')
      return
    }
    setLoading(true)
    setError('')
    setSearched(false)

    const params = new URLSearchParams({ limit: '30' })
    if (geocode) {
      params.set('geocode', geocode)
    } else {
      if (pref) params.set('pref', pref)
      if (city) params.set('city', city)
    }

    try {
      const res = await fetch(`/api/libraries?${params}`)
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || '検索に失敗しました')
        setLibraries([])
      } else {
        setLibraries(data)
      }
    } catch {
      setError('ネットワークエラーが発生しました')
    } finally {
      setLoading(false)
      setSearched(true)
    }
  }

  function handleGeoSearch() {
    if (!navigator.geolocation) {
      setError('お使いのブラウザは位置情報に対応していません')
      return
    }
    setGeoLoading(true)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const geocode = `${pos.coords.longitude},${pos.coords.latitude}`
        setGeoLoading(false)
        handleSearch(geocode)
      },
      () => {
        setGeoLoading(false)
        setError('位置情報の取得に失敗しました')
      }
    )
  }

  return (
    <main style={{ minHeight: '100vh', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            近くの図書館を探す
          </h1>
          <p style={{ color: 'var(--color-muted)' }}>
            カーリル図書館APIで全国の図書館を検索できます
          </p>
        </div>

        {/* Search Form */}
        <div style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius)',
          padding: '1.5rem',
          marginBottom: '1.5rem',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <div style={{ flex: '1', minWidth: '160px' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.375rem' }}>
                  都道府県
                </label>
                <select
                  value={pref}
                  onChange={(e) => setPref(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.5rem 0.75rem',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius)',
                    fontSize: '0.9375rem',
                    background: 'var(--color-surface)',
                  }}
                >
                  <option value="">選択してください</option>
                  {PREFS.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div style={{ flex: '1', minWidth: '160px' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.375rem' }}>
                  市区町村（任意）
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="例: 渋谷区"
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  style={{
                    width: '100%',
                    padding: '0.5rem 0.75rem',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius)',
                    fontSize: '0.9375rem',
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => handleSearch()}
                disabled={loading}
                style={{
                  flex: '1',
                  padding: '0.625rem 1.5rem',
                  background: 'var(--color-primary)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 'var(--radius)',
                  fontSize: '0.9375rem',
                  fontWeight: 600,
                  cursor: loading ? 'not-allowed' : 'pointer',
                  opacity: loading ? 0.7 : 1,
                }}
              >
                {loading ? '検索中...' : '図書館を検索'}
              </button>

              <button
                onClick={handleGeoSearch}
                disabled={geoLoading || loading}
                style={{
                  padding: '0.625rem 1.25rem',
                  background: '#f1f5f9',
                  color: 'var(--color-text)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius)',
                  fontSize: '0.9375rem',
                  fontWeight: 500,
                  cursor: (geoLoading || loading) ? 'not-allowed' : 'pointer',
                  opacity: (geoLoading || loading) ? 0.7 : 1,
                  whiteSpace: 'nowrap',
                }}
              >
                {geoLoading ? '取得中...' : '現在地から探す'}
              </button>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div style={{
            padding: '0.875rem 1rem',
            background: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: 'var(--radius)',
            color: 'var(--color-error)',
            marginBottom: '1rem',
          }}>
            {error}
          </div>
        )}

        {/* Results */}
        {searched && !loading && (
          <p style={{ color: 'var(--color-muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
            {libraries.length > 0
              ? `${libraries.length} 件の図書館が見つかりました`
              : 'この条件では図書館が見つかりませんでした'}
          </p>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {libraries.map((lib) => (
            <LibraryCard key={lib.libid || lib.libkey} library={lib} />
          ))}
        </div>

        {/* Footer */}
        <footer style={{
          marginTop: '3rem',
          textAlign: 'center',
          fontSize: '0.8125rem',
          color: 'var(--color-muted)',
        }}>
          <p>
            図書館情報は{' '}
            <a href="https://calil.jp" target="_blank" rel="noopener noreferrer">
              カーリル
            </a>{' '}
            の図書館APIを利用しています
          </p>
        </footer>
      </div>
    </main>
  )
}
