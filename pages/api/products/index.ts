import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '../../../lib/prisma'

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  if (req.method === 'GET'){
    const products = await prisma.product.findMany({ orderBy: { createdAt: 'desc' } })
    return res.status(200).json(products)
  }
  if (req.method === 'POST'){
    const body = req.body
    const created = await prisma.product.create({ data: body })
    return res.status(201).json(created)
  }
  return res.status(405).end()
}
