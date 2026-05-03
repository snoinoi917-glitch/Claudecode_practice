import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '近くの図書館を探す | Library Finder',
  description: 'カーリル図書館APIを使って近くの図書館を検索できます',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
