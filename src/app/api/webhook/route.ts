import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { processVoucherPurchase } from '@/lib/voucherService'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  const stripeKey = process.env.STRIPE_SECRET_KEY
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

  if (!stripeKey || !webhookSecret) {
    return NextResponse.json({ error: 'Stripe webhook config missing on server.' }, { status: 500 })
  }

  const stripe = new Stripe(stripeKey, {
    apiVersion: '2025-01-27.acacia' as any,
  })

  const signature = req.headers.get('stripe-signature') || ''
  let event: Stripe.Event

  try {
    const rawBody = await req.text()
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret)
  } catch (err: any) {
    console.error(`Webhook signature verification failed: ${err.message}`)
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 })
  }

  // Handle successful payments
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session
    const metadata = session.metadata

    if (!metadata) {
      return NextResponse.json({ error: 'No metadata found in session' }, { status: 400 })
    }

    try {
      console.log('--- ODEBRANO WEBHOOK STRIPE: checkout.session.completed ---')
      
      await processVoucherPurchase({
        packageId: metadata.packageId,
        packageName: metadata.packageName,
        price: parseFloat(metadata.price),
        buyerName: metadata.buyerName,
        buyerEmail: metadata.buyerEmail,
        recipientName: metadata.recipientName,
        message: metadata.message,
      })

      return NextResponse.json({ received: true })
    } catch (purchaseErr: any) {
      console.error('Błąd podczas przetwarzania zakupu z webhooka:', purchaseErr)
      return NextResponse.json({ error: 'Błąd przetwarzania zamówienia.' }, { status: 500 })
    }
  }

  return NextResponse.json({ received: true })
}
