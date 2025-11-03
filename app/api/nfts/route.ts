import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const address = searchParams.get('address')

  if (!address) {
    return NextResponse.json({ error: 'Missing address' }, { status: 400 })
  }

  const apiKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJub25jZSI6IjY0NDZiMTQ0LTQxYmMtNGMxMy1iOWFiLTg0MGRlN2QzZTczOSIsIm9yZ0lkIjoiNDc5MDMzIiwidXNlcklkIjoiNDkyODI4IiwidHlwZUlkIjoiZmEyODAyMDctYjRkYi00YzUwLTgyMGQtYTgzOTVhNGVhYmQyIiwidHlwZSI6IlBST0pFQ1QiLCJpYXQiOjE3NjIwMjUzODgsImV4cCI6NDkxNzc4NTM4OH0.H0uwulIYqeD2RDaNsEov_dQ6aAIcmGdM56RfjTTDxuk'
  const url = `https://deep-index.moralis.io/api/v2.2/${address}/nft?chain=eth&format=decimal`

  try {
    const res = await fetch(url, {
      headers: {
        accept: 'application/json',
        'X-API-Key': apiKey,
      },
    })

    const data = await res.json()
    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch NFTs' }, { status: 500 })
  }
}
