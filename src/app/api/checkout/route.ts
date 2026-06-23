import { NextResponse } from 'next/server'
import Stripe from 'stripe'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { packageId, packageName, price, buyerName, buyerEmail, recipientName, message } = body

    if (!packageId || !packageName || !price || !buyerName || !buyerEmail) {
      return NextResponse.json({ error: 'Brakujące wymagane pola formularza.' }, { status: 400 })
    }

    const stripeKey = process.env.STRIPE_SECRET_KEY

    // If Stripe is not configured, trigger the Developer Mock Bypass
    if (!stripeKey || stripeKey === 'mock') {
      console.log('--- DETEKCJA TRYBU TESTOWEGO (STRIPE BRAK CONFIGU) ---')
      console.log('Uruchamiam deweloperski bypass dla płatności...')
      
      const origin = req.headers.get('origin')
      const mockSuccessUrl = `${origin}/api/checkout/mock-success?` + 
        `packageId=${encodeURIComponent(packageId)}&` + 
        `packageName=${encodeURIComponent(packageName)}&` + 
        `price=${price}&` + 
        `buyerName=${encodeURIComponent(buyerName)}&` + 
        `buyerEmail=${encodeURIComponent(buyerEmail)}&` + 
        `recipientName=${encodeURIComponent(recipientName || '')}&` + 
        `message=${encodeURIComponent(message || '')}`
        
      return NextResponse.json({ url: mockSuccessUrl })
    }

    // Standard Stripe Integration
    const stripe = new Stripe(stripeKey, {
      apiVersion: '2025-01-27.acacia' as any,
    })

    const origin = req.headers.get('origin')
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card', 'blik', 'p24'] as any,
      line_items: [
        {
          price_data: {
            currency: 'pln',
            product_data: {
              name: `Voucher: ${packageName}`,
              description: `Voucher Drift Park Extreme na pakiet: ${packageName}`,
            },
            unit_amount: Math.round(price * 100), // in cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      metadata: {
        packageId,
        packageName,
        price: price.toString(),
        buyerName,
        buyerEmail,
        recipientName: recipientName || '',
        message: message || '',
      },
      success_url: `${origin}/kup-voucher/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/kup-voucher`,
    })

    return NextResponse.json({ url: session.url })
  } catch (err: any) {
    console.error('Błąd checkout API:', err)
    return NextResponse.json({ error: err.message || 'Wystąpił błąd serwera.' }, { status: 500 })
  }
}
