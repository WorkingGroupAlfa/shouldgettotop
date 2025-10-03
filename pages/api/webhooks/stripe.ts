import type { NextApiRequest, NextApiResponse } from 'next'
import Stripe from 'stripe'
import { buffer } from 'micro'
import { prisma } from '../../../lib/prisma'

export const config = { api: { bodyParser: false } }

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2022-11-15' })

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  if (req.method !== 'POST') return res.status(405).end()
  const buf = await buffer(req as any)
  const sig = req.headers['stripe-signature'] || ''
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || ''
  let event: Stripe.Event
  try{
    event = stripe.webhooks.constructEvent(buf.toString(), sig as string, webhookSecret)
  }catch(err:any){
    console.error('Webhook signature verification failed.', err.message)
    return res.status(400).send(`Webhook Error: ${err.message}`)
  }

  if (event.type === 'checkout.session.completed'){
    const session = event.data.object as Stripe.Checkout.Session
    const orderId = session.metadata?.orderId
    if (orderId){
      const order = await prisma.order.update({ where: { id: orderId }, data: { paid: true } })
      const items = JSON.parse(order.items as string)
      for (const it of items){
        await prisma.warehouseItem.create({ data: { orderId: order.id, productId: it.id, title: it.title, brand: it.brand, price: it.basePrice, shipping: it.shipping || 0 } })
      }
    }
  }

  res.json({ received: true })
}
