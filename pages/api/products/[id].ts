import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '../../../lib/prisma'

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  const { id } = req.query
  if (req.method === 'GET'){
    const p = await prisma.product.findUnique({ where: { id: String(id) } })
    if (!p) return res.status(404).end()
    return res.status(200).json(p)
  }
  if (req.method === 'PUT'){
    const updated = await prisma.product.update({ where: { id: String(id) }, data: req.body })
    return res.status(200).json(updated)
  }
  if (req.method === 'DELETE'){
    await prisma.product.delete({ where: { id: String(id) } })
    return res.status(204).end()
  }
  return res.status(405).end()
}
