import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main(){
  await prisma.product.deleteMany()
  const products = [
    {
      title: 'Heritage Leather Jacket',
      brand: 'Maison Lumiere',
      style: 'Outerwear',
      category: 'Jackets',
      description: 'Hand-stitched Italian leather jacket with vintage lining and signature buttons.',
      basePrice: 1200,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1520975913956-4f2aa5a7b1b1?auto=format&fit=crop&w=900&q=60',
      extraInfo: { year: 2023, materials: ['Italian leather','silk lining'], origin: 'Italy' },
      shippingRules: { default: { ratePerKg: 15, flat: 20 }, US: { ratePerKg: 10, flat: 15 }, GB: { ratePerKg: 12, flat: 18 }, DE: { ratePerKg: 9, flat: 10 } }
    },
    {
      title: 'Silk Evening Gown',
      brand: 'Etoile du Soir',
      style: 'Evening',
      category: 'Dresses',
      description: 'Pure silk gown with hand-embroidered beadwork.',
      basePrice: 2200,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=60',
      extraInfo: { year: 2024, materials: ['silk','glass beads'], origin: 'France' },
      shippingRules: { default: { ratePerKg: 20, flat: 25 }, US: { ratePerKg: 18, flat: 22 }, DE: { ratePerKg: 16, flat: 20 } }
    },
    {
      title: 'Limited Edition Sneaker',
      brand: 'Strada',
      style: 'Streetwear',
      category: 'Sneakers',
      description: 'Drop-limited sneaker with reflective details and premium sole.',
      basePrice: 650,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=900&q=60',
      extraInfo: { year: 2025, materials: ['leather','rubber'], origin: 'Portugal' },
      shippingRules: { default: { ratePerKg: 12, flat: 10 }, US: { ratePerKg: 11, flat: 12 }, GB: { ratePerKg: 14, flat: 16 } }
    }
  ]

  for (const p of products){
    await prisma.product.create({ data: p })
  }
  console.log('Seeded products')
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(async ()=> { await prisma.$disconnect() })
