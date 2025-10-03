import { GetServerSideProps } from 'next'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import ProductCard from '../components/ProductCard'
import { fetchProducts } from '../server/fetchers'
import Image from 'next/image'
import Link from 'next/link'
import Footer from '../components/Footer'   

export default function Home({ products }: { products?: any[] }) {
  // защита от undefined
  const safeProducts = products || []
  const hero = safeProducts[0] || null
  const collections = safeProducts.slice(1, 4)

  return (
    <main>
      {/* HERO */}
      <section className="relative h-[60vh] bg-black text-white flex items-center">
        <div className="container mx-auto px-6 flex lg:gap-12">
          <div className="flex-1 py-12">
            <h1 className="text-5xl font-bold">IFYKYK</h1>
            <p className="mt-6 max-w-xl">
              Get your upper echelon fashion.
            </p>
          </div>
          <div className="w-1/2 hidden lg:block">
            {hero ? (
              <img
                src={hero.image}
                alt={hero.title}
                className="object-cover rounded-xl w-full h-[420px]"
              />
            ) : (
              <p className="text-white text-center">No hero product available</p>
            )}
          </div>
        </div>
      </section>

      {/* КАТЕГОРИИ */}
      <section className="container mx-auto px-6 py-12">
        <h2 className="text-center text-lg mb-6">Choose a department</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {[
            { name: 'WOMENSWEAR', image: '/images/womenswear.jpg', link: '/category/womenswear' },
            { name: 'MENSWEAR', image: '/images/menswear.jpg', link: '/category/menswear' },
            { name: 'ACCESSORIES', image: '/images/accessories.jpg', link: '/category/accessories' },
            { name: 'PERFUME', image: '/images/perfume.jpg', link: '/category/perfume' },
          ].map((cat) => (
            <Link href={cat.link} key={cat.name} className="relative group">
              <Image
                src={cat.image}
                alt={cat.name}
                width={400}
                height={400}
                className="object-cover w-full h-[250px]"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center text-white text-xl font-bold opacity-0 group-hover:opacity-100 transition">
                {cat.name}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* NEW COLLECTIONS */}
      <section className="container mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold mb-6">New Collections</h2>
        {collections.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((c) => (
              <div key={c.id} className="group relative overflow-hidden rounded-2xl">
                <img
                  src={c.image}
                  alt={c.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="font-semibold text-lg">{c.title}</div>
                  <div className="text-sm opacity-80">{c.brand}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No collection products available</p>
        )}
      </section>

      {/* FEATURED */}
      <section className="container mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold mb-6">Featured</h2>
        {safeProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {safeProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <p>No products available</p>
        )}
      </section>

      {/* ПОДКАТЕГОРИИ */}
      <section className="container mx-auto px-6 py-12">
        <h2 className="text-xl font-semibold mb-6 text-center">Womenswear</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <CategoryCard title="NEW IN" img="/images/women-new.jpg" link="/womenswear/new-in" />
          <CategoryCard title="CLOTHING" img="/images/women-clothing.jpg" link="/category/womenswear/clothing" />
          <CategoryCard title="BAGS" img="/images/women-bags.jpg" link="/category/womenswear/bags" />
          <CategoryCard title="SHOES" img="/images/women-shoes.jpg" link="/category/womenswear/shoes" />
        </div>

        <h2 className="text-xl font-semibold mb-6 text-center">Menswear</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <CategoryCard title="NEW IN" img="/images/men-new.jpg" link="/category/menswear/new" />
          <CategoryCard title="CLOTHING" img="/images/men-clothing.jpg" link="/category/menswear/clothing" />
          <CategoryCard title="SHOES" img="/images/men-shoes.jpg" link="/category/menswear/shoes" />
          <CategoryCard title="ACCESSORIES" img="/images/men-accessories.jpg" link="/category/menswear/accessories" />
        </div>

        <h2 className="text-xl font-semibold mb-6 text-center">Accessories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <CategoryCard title="BAGS" img="/images/accessories-bags.jpg" link="/category/accessories/bags" />
          <CategoryCard title="JEWELRY" img="/images/accessories-jewelry.jpg" link="/category/accessories/jewelry" />
          <CategoryCard title="WATCHES" img="/images/accessories-watches.jpg" link="/category/accessories/watches" />
          <CategoryCard title="BELTS" img="/images/accessories-belts.jpg" link="/category/accessories/belts" />
        </div>

        <h2 className="text-xl font-semibold mb-6 text-center">Perfume</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <CategoryCard title="WOMEN" img="/images/perfume-women.jpg" link="/category/perfume/women" />
          <CategoryCard title="MEN" img="/images/perfume-men.jpg" link="/category/perfume/men" />
          <CategoryCard title="UNISEX" img="/images/perfume-unisex.jpg" link="/category/perfume/unisex" />
          <CategoryCard title="LUXURY" img="/images/perfume-luxury.jpg" link="/category/perfume/luxury" />
        </div>
      </section>
      <Footer />
    </main>
  )
}

function CategoryCard({ title, img, link }: { title: string; img: string; link: string }) {
  return (
    <Link href={link} className="relative group">
      <Image
        src={img}
        alt={title}
        width={400}
        height={400}
        className="object-cover w-full h-[250px]"
      />
      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center text-white text-lg font-bold opacity-0 group-hover:opacity-100 transition">
        {title}
      </div>
    </Link>
  )
}

// ===== getServerSideProps =====
export const getServerSideProps: GetServerSideProps = async ({ locale }) => {
  let products: any[] = []

  try {
    const fetched = await fetchProducts()
    if (Array.isArray(fetched)) {
      products = fetched.map((p) => ({
        ...p,
        createdAt: p.createdAt.toISOString(),
        updatedAt: p.updatedAt.toISOString(),
      }))
    }
  } catch (error) {
    console.error('Failed to fetch products:', error)
  }

  return {
    props: {
      ...(await serverSideTranslations(locale || 'en', ['common'])),
      products,
    },
  }
}
