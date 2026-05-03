import type { Library } from '@/lib/calil'

export default function LibraryCard({ library }: { library: Library }) {
  const [lat, lng] = library.geocode ? library.geocode.split(',') : ['', '']
  const mapsUrl =
    lat && lng
      ? `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(library.address)}`

  return (
    <div style={{
      background: 'var(--color-surface)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius)',
      padding: '1.25rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>{library.formal}</h3>
        {library.distance && (
          <span style={{
            fontSize: '0.75rem',
            background: '#dbeafe',
            color: 'var(--color-primary)',
            padding: '2px 8px',
            borderRadius: '999px',
            whiteSpace: 'nowrap',
          }}>
            {(parseFloat(library.distance) / 1000).toFixed(1)} km
          </span>
        )}
      </div>

      {library.address && (
        <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)' }}>
          {library.address}
        </p>
      )}

      {library.tel && (
        <p style={{ fontSize: '0.875rem' }}>
          TEL: <a href={`tel:${library.tel}`}>{library.tel}</a>
        </p>
      )}

      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.25rem', flexWrap: 'wrap' }}>
        {library.url_pc && (
          <a
            href={library.url_pc}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: '0.8125rem',
              padding: '4px 12px',
              background: 'var(--color-primary)',
              color: '#fff',
              borderRadius: 'var(--radius)',
            }}
          >
            公式サイト
          </a>
        )}
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: '0.8125rem',
            padding: '4px 12px',
            background: '#f1f5f9',
            color: 'var(--color-text)',
            borderRadius: 'var(--radius)',
            border: '1px solid var(--color-border)',
          }}
        >
          地図で見る
        </a>
      </div>
    </div>
  )
}
