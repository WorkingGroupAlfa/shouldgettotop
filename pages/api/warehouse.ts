import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '../../lib/prisma'

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  if (req.method === 'GET'){
    const items = await prisma.warehouseItem.findMany({ orderBy: { deliveredToWarehouseAt: 'desc' } })
    return res.status(200).json(items)
  }
  if (req.method === 'POST'){
    const { items } = req.body
    const created = []
    for (const it of items){
      const c = await prisma.warehouseItem.create({ data: it })
      created.push(c)
    }
    return res.status(201).json(created)
  }
  return res.status(405).end()
}
