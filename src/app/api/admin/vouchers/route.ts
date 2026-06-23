import { NextResponse } from 'next/server'
import { processVoucherPurchase } from '@/lib/voucherService'
import { cookies } from 'next/headers'

async function checkAdminAuth() {
  const cookieStore = await cookies()
  const session = cookieStore.get('admin_session')
  const expectedPassword = process.env.ADMIN_PASSWORD || 'admin2026'
  return session?.value === expectedPassword
}

export async function POST(req: Request) {
  const isAuthenticated = await checkAdminAuth()
  if (!isAuthenticated) {
    return NextResponse.json({ error: 'Brak autoryzacji.' }, { status: 401 })
  }

  try {
    const { packageId, packageName, price, buyerName, buyerEmail, recipientName, message } = await req.json()

    if (!packageId || !packageName || !price || !buyerName || !buyerEmail) {
      return NextResponse.json({ error: 'Brakujące wymagane pola.' }, { status: 400 })
    }

    // Call the shared purchase logic to generate QR, write to db, make PDF and send email
    const result = await processVoucherPurchase({
      packageId,
      packageName,
      price,
      buyerName,
      buyerEmail,
      recipientName,
      message,
    })

    console.log(`Administrator wygenerował ręcznie voucher. Kod: ${result.code}`)
    return NextResponse.json({ success: true, code: result.code })
  } catch (err: any) {
    console.error('Błąd ręcznego generowania vouchera:', err)
    return NextResponse.json({ error: 'Błąd serwera podczas generowania vouchera.' }, { status: 500 })
  }
}
