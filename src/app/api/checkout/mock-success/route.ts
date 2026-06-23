import { NextResponse } from 'next/server'
import { processVoucherPurchase } from '@/lib/voucherService'

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const packageId = searchParams.get('packageId') || ''
    const packageName = searchParams.get('packageName') || ''
    const price = parseFloat(searchParams.get('price') || '0')
    const buyerName = searchParams.get('buyerName') || ''
    const buyerEmail = searchParams.get('buyerEmail') || ''
    const recipientName = searchParams.get('recipientName') || ''
    const message = searchParams.get('message') || ''

    if (!packageId || !packageName || !buyerName || !buyerEmail) {
      return new Response('Brakujące parametry do rejestracji vouchera.', { status: 400 })
    }

    console.log('--- REJESTRACJA VOUCHERA (MOCK CHECKOUT SUCCESS) ---')
    
    // Call the shared purchase processor
    const result = await processVoucherPurchase({
      packageId,
      packageName,
      price,
      buyerName,
      buyerEmail,
      recipientName,
      message,
    })

    const origin = new URL(req.url).origin
    
    // Redirect user to the success screen with details
    const successUrl = `${origin}/kup-voucher/success?` +
      `code=${result.code}&` +
      `email=${encodeURIComponent(buyerEmail)}&` +
      `previewUrl=${encodeURIComponent(result.previewUrl || '')}`

    return NextResponse.redirect(successUrl)
  } catch (err: any) {
    console.error('Błąd w mock-success route:', err)
    return new Response(`Błąd mock-checkout: ${err.message}`, { status: 500 })
  }
}
