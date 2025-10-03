import type { NextApiRequest, NextApiResponse } from 'next'
import Stripe from 'stripe'
import { prisma } from '../../../lib/prisma'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2022-11-15' })

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  if (req.method !== 'POST') return res.status(405).end()
  try{
    const { items, shipping_country } = req.body
    if (!items || items.length === 0) return res.status(400).json({ error: 'no items' })
    const order = await prisma.order.create({ data: { items: JSON.stringify(items), shippingCountry: shipping_country } })
    const line_items = items.map((it:any) => ({
      price_data: {
        currency: (it.currency || 'usd').toLowerCase(),
        product_data: { name: it.title },
        unit_amount: Math.round((it.basePrice + (it.shipping || 0)) * 100),
      },
      quantity: it.quantity || 1,
    }))
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items,
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_SITE_ORIGIN}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_ORIGIN}/cart`,
      metadata: { orderId: order.id },
    })
    await prisma.order.update({ where: { id: order.id }, data: { stripeSessionId: session.id } })
    return res.status(200).json({ id: session.id })
  }catch(err:any){
    console.error(err)
    return res.status(500).json({ error: err.message })
  }
}
