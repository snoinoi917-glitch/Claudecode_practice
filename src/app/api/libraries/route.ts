import { NextRequest, NextResponse } from 'next/server'
import { searchLibraries } from '@/lib/calil'

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const pref = searchParams.get('pref') || undefined
  const city = searchParams.get('city') || undefined
  const geocode = searchParams.get('geocode') || undefined
  const limit = searchParams.get('limit') ? Number(searchParams.get('limit')) : 20

  if (!pref && !city && !geocode) {
    return NextResponse.json(
      { error: '都道府県名、市区町村名、または位置情報を指定してください' },
      { status: 400 }
    )
  }

  if (!process.env.CALIL_APP_KEY) {
    return NextResponse.json(
      { error: 'APIキーが設定されていません。環境変数 CALIL_APP_KEY を設定してください。' },
      { status: 500 }
    )
  }

  try {
    const libraries = await searchLibraries({ pref, city, geocode, limit })
    return NextResponse.json(libraries)
  } catch (error) {
    console.error('Library search error:', error)
    return NextResponse.json(
      { error: '図書館の検索中にエラーが発生しました' },
      { status: 500 }
    )
  }
}
