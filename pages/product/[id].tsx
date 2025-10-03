import { GetServerSideProps } from 'next'
import Head from 'next/head'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import { prisma } from '../../lib/prisma'

export default function ProductPage({ product }:{ product:any }){
  return (
    <div className="container mx-auto p-6">
      <Head>
        <title>{product.title} — LuxuryShop</title>
        <meta name="description" content={product.description} />
        <meta property="og:title" content={product.title} />
        <meta property="og:description" content={product.description} />
        <meta property="og:image" content={product.image} />
      </Head>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <img src={product.image} alt={product.title} className="w-full h-[600px] object-cover rounded-xl" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <p className="text-sm text-zinc-500">{product.brand} • {product.style}</p>
          <div className="mt-4 text-2xl font-semibold">{new Intl.NumberFormat('en-US',{style:'currency',currency:product.currency}).format(product.basePrice)}</div>
          <p className="mt-4">{product.description}</p>
          <div className="mt-4">
            <button className="px-4 py-3 bg-black text-white rounded">Add to cart</button>
          </div>
          <div className="mt-6 text-sm text-zinc-600">
            <div>Origin: {product.extraInfo?.origin}</div>
            <div>Materials: {product.extraInfo?.materials?.join(', ')}</div>
            <div>Year: {product.extraInfo?.year}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export const getServerSideProps: GetServerSideProps = async ({ params, locale }) => {
  const id = params?.id as string
  const product = await prisma.product.findUnique({ where: { id } })
  if (!product) return { notFound: true }
  return { props: { ...(await serverSideTranslations(locale||'en',['common'])), product } }
}
