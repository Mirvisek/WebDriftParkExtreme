import { NextResponse } from 'next/server'
import { db } from '@/db'
import { vouchers } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { cookies } from 'next/headers'

async function checkAuth() {
  const cookieStore = await cookies()
  const session = cookieStore.get('staff_session')
  const expectedPassword = process.env.STAFF_PASSWORD || 'drift2026'
  return session?.value === expectedPassword
}

export async function GET(
  req: Request,
  { params }: { params: Promise<{ code: string }> }
) {
  const isAuthenticated = await checkAuth()
  if (!isAuthenticated) {
    return NextResponse.json({ error: 'Brak autoryzacji. Zaloguj się w panelu pracownika.' }, { status: 401 })
  }

  try {
    const { code } = await params
    if (!code) {
      return NextResponse.json({ error: 'Niepoprawny kod vouchera.' }, { status: 400 })
    }

    // Query vouchers table using Drizzle ORM
    const res = await db.select()
      .from(vouchers)
      .where(eq(vouchers.code, code.trim().toUpperCase()))
      .limit(1)

    if (res.length === 0) {
      return NextResponse.json({ error: 'Voucher o podanym kodzie nie istnieje w bazie danych.' }, { status: 404 })
    }

    const voucher = res[0]
    
    return NextResponse.json({
      code: voucher.code,
      serviceType: voucher.serviceType,
      amount: parseFloat(voucher.amount),
      buyerName: voucher.buyerName,
      buyerEmail: voucher.buyerEmail,
      recipientName: voucher.recipientName,
      message: voucher.message,
      isRealized: voucher.isRealized,
      realizedAt: voucher.realizedAt,
      purchaseDate: voucher.purchaseDate,
      expiryDate: voucher.expiryDate,
    })
  } catch (err: any) {
    console.error('Błąd podczas weryfikacji vouchera:', err)
    return NextResponse.json({ error: 'Błąd serwera podczas weryfikacji.' }, { status: 500 })
  }
}
