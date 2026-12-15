import { NextResponse, type NextRequest } from 'next/server'
import { calculateFee } from '@/lib/pricing'

const MAX_AMOUNT = 1e13

export function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams
  const market = (params.get('market') ?? '').slice(0, 4).toUpperCase()
  const type = (params.get('type') ?? '').slice(0, 10)
  const method = (params.get('method') ?? '').slice(0, 40)
  const amountRaw = params.get('amount') ?? ''

  if (!/^\d+(\.\d{1,2})?$/.test(amountRaw) || Number(amountRaw) > MAX_AMOUNT) {
    return NextResponse.json(
      { ok: false, code: 'INVALID_INPUT', error: 'Masukkan nominal berupa angka yang valid.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } },
    )
  }

  const result = calculateFee({ market, type, method, amount: Number(amountRaw) })
  return NextResponse.json(result, {
    status: result.ok ? 200 : 400,
    headers: { 'Cache-Control': 'no-store' },
  })
}
