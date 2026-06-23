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

export async function POST(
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

    // 1. Find the voucher in database
    const res = await db.select()
      .from(vouchers)
      .where(eq(vouchers.code, code.trim().toUpperCase()))
      .limit(1)

    if (res.length === 0) {
      return NextResponse.json({ error: 'Voucher o podanym kodzie nie istnieje.' }, { status: 404 })
    }

    const voucher = res[0]

    if (voucher.isRealized) {
      return NextResponse.json({ 
        error: 'Ten voucher został już wcześniej zrealizowany.', 
        realizedAt: voucher.realizedAt 
      }, { status: 400 })
    }

    // 2. Check expiry
    const now = new Date()
    const expiry = new Date(voucher.expiryDate)
    if (now > expiry) {
      return NextResponse.json({ error: 'Okres ważności tego vouchera już upłynął.' }, { status: 400 })
    }

    // 3. Update the record using Drizzle
    await db.update(vouchers)
      .set({
        isRealized: true,
        realizedAt: now,
      })
      .where(eq(vouchers.id, voucher.id))

    console.log(`Voucher ${code} został pomyślnie zrealizowany w bazie MariaDB.`)

    return NextResponse.json({
      success: true,
      code: voucher.code,
      isRealized: true,
      realizedAt: now.toISOString(),
    })
  } catch (err: any) {
    console.error('Błąd podczas realizowania vouchera:', err)
    return NextResponse.json({ error: 'Błąd serwera podczas realizacji.' }, { status: 500 })
  }
}
