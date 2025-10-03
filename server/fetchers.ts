import { prisma } from '../lib/prisma'

export async function fetchProducts(){
  return prisma.product.findMany({ orderBy: { createdAt: 'desc' } })
}
