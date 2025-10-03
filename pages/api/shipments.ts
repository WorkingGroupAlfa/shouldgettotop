import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '../../lib/prisma'

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  if (req.method === 'POST'){
    const { itemId, address } = req.body
    const item = await prisma.warehouseItem.update({ where: { id: String(itemId) }, data: { shippedTo: address, shippedAt: new Date() } })
    const shipment = await prisma.shipment.create({ data: { itemId: item.id, address } })
    return res.status(201).json({ ok: true, shipment })
  }
  return res.status(405).end()
}
