import { useState, Fragment } from "react"
import Footer from "../../components/Footer"
import ProductCard from "../../components/ProductCard"
import { Dialog, Transition } from "@headlessui/react"
import { X } from "lucide-react"

const sampleProducts = [
  { id: 1, title: "AWSM SHRT", image: "/images/11.webp", hoverImage: "/images/111.webp", category: "Clothing", style: "Casual", brand: "Gucci", price: 1200, sizes: ["S", "M", "L"] },
  { id: 2, title: "3XL MESH-PANEL", image: "/images/21.webp", hoverImage: "/images/222.webp", category: "Shoes", style: "Sport", brand: "Balenciaga", price: 180, sizes: ["38", "39", "40", "41"] },
  { id: 3, title: "RE-NYLON BAG", image: "/images/31.webp", hoverImage: "/images/333.webp", category: "Bags", style: "Formal", brand: "Prada", price: 2200 },
  { id: 4, title: "Night Blazer", image: "/images/41.webp", hoverImage: "/images/444.webp", category: "Clothing", style: "Formal", brand: "Dolce & Gabbana", price: 950, sizes: ["XS", "S", "M"] },
  { id: 5, title: "High Heels", image: "../../images/products/51.jpg", hoverImage: "/images/products/shoes2-hover.jpg", category: "Shoes", style: "Formal", brand: "Valentino", price: 670, sizes: ["36", "37", "38"] },
  { id: 6, title: "Ew Bag", image: "../../images/products/61.jpg", hoverImage: "/images/products/bag2-hover.jpg", category: "Bags", style: "Casual", brand: "Balenciaga", price: 1450 },
  { id: 7, title: "Cloud Leggings", image: "../../images/products/71.jpg", hoverImage: "/images/products/clothing2-hover.jpg", category: "Clothing", style: "Sport", brand: "Adidas", price: 120, sizes: ["XS", "S", "M", "L"] },
  { id: 8, title: "Walking Red", image: "../../images/products/81.jpg", hoverImage: "/images/products/shoes3-hover.jpg", category: "Shoes", style: "Casual", brand: "New Balance", price: 200, sizes: ["39", "40", "41", "42"] },
  { id: 9, title: "Monogram Backpack", image: "../../images/products/91.jpg", hoverImage: "/images/products/bag3-hover.jpg", category: "Bags", style: "Sport", brand: "Louis Vuitton", price: 1750 },
  { id: 10, title: "Sundress", image: "../../images/products/101.jpg", hoverImage: "/images/products/dress2-hover.jpg", category: "Clothing", style: "Formal", brand: "Chanel", price: 3100, sizes: ["S", "M"] },
]

const categories = ["Clothing", "Shoes", "Bags"]
const styles = ["Casual", "Sport", "Formal"]
const brands = ["Gucci", "Prada", "Balenciaga", "Dolce & Gabbana", "Louis Vuitton", "Chanel", "Nike", "Adidas", "New Balance", "Valentino"]
const prices = ["< $200", "$200 - $500", "$500 - $1000", "> $1000"]

export default function WomenswearNewIn() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null)
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null)
  const [selectedPrice, setSelectedPrice] = useState<string | null>(null)

  const [isFiltersOpen, setIsFiltersOpen] = useState(false)

  const filteredProducts = sampleProducts.filter((p) => {
    const matchCategory = selectedCategory ? p.category === selectedCategory : true
    const matchStyle = selectedStyle ? p.style === selectedStyle : true
    const matchBrand = selectedBrand ? p.brand === selectedBrand : true
    const matchPrice = selectedPrice ? filterByPrice(p, selectedPrice) : true
    return matchCategory && matchStyle && matchBrand && matchPrice
  })

  function filterByPrice(product: any, price: string) {
    // тестовые цены
    const mockPrice = product.id * 150 // чтобы были разные цены
    if (price === "< $200") return mockPrice < 200
    if (price === "$200 - $500") return mockPrice >= 200 && mockPrice <= 500
    if (price === "$500 - $1000") return mockPrice >= 500 && mockPrice <= 1000
    if (price === "> $1000") return mockPrice > 1000
    return true
  }

  const clearFilters = () => {
    setSelectedCategory(null)
    setSelectedStyle(null)
    setSelectedBrand(null)
    setSelectedPrice(null)
  }

  return (
    <div className="min-h-screen flex flex-col">
     

      <main className="flex-1 container mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-center mb-8">Womenswear - New In</h1>

        {/* Верхняя панель */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setIsFiltersOpen(true)}
            className="px-4 py-2 border rounded-md text-sm hover:bg-gray-100"
          >
            All Filters
          </button>

          {(selectedCategory || selectedStyle || selectedBrand || selectedPrice) && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-black"
            >
              <X size={16} />
              Clear filters
            </button>
          )}
        </div>

        {/* Кнопки фильтров (как у Farfetch) */}
        <div className="flex flex-wrap gap-3 mb-10">
          {[...categories].map((filter) => (
            <button
              key={filter}
              onClick={() => {
                if (categories.includes(filter)) setSelectedCategory(selectedCategory === filter ? null : filter)
                else if (styles.includes(filter)) setSelectedStyle(selectedStyle === filter ? null : filter)
                else setSelectedBrand(selectedBrand === filter ? null : filter)
              }}
              className={`px-4 py-2 rounded-full border text-sm transition ${
                selectedCategory === filter || selectedStyle === filter || selectedBrand === filter
                  ? "bg-black text-white border-black"
                  : "bg-white text-black border-gray-300 hover:border-black"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Список товаров */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">No products found</p>
        )}
      </main>

      {/* Сайдбар фильтров */}
      <Transition show={isFiltersOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={() => setIsFiltersOpen(false)}>
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-linear duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-30" />
          </Transition.Child>

          <div className="fixed inset-0 flex">
            <Transition.Child
              as={Fragment}
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <Dialog.Panel className="relative w-80 bg-white shadow-xl h-full p-6 overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold">All Filters</h2>
                  <button onClick={() => setIsFiltersOpen(false)}>
                    <X size={20} />
                  </button>
                </div>

                {/* Category */}
                <div className="mb-6">
                  <h3 className="font-medium mb-2">Category</h3>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                      className={`block w-full text-left px-2 py-1 text-sm rounded ${
                        selectedCategory === cat ? "bg-black text-white" : "hover:bg-gray-100"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Style */}
                <div className="mb-6">
                  <h3 className="font-medium mb-2">Style</h3>
                  {styles.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedStyle(selectedStyle === s ? null : s)}
                      className={`block w-full text-left px-2 py-1 text-sm rounded ${
                        selectedStyle === s ? "bg-black text-white" : "hover:bg-gray-100"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>

                {/* Brand */}
                <div className="mb-6">
                  <h3 className="font-medium mb-2">Brand</h3>
                  {brands.map((b) => (
                    <button
                      key={b}
                      onClick={() => setSelectedBrand(selectedBrand === b ? null : b)}
                      className={`block w-full text-left px-2 py-1 text-sm rounded ${
                        selectedBrand === b ? "bg-black text-white" : "hover:bg-gray-100"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>

                {/* Price */}
                <div className="mb-6">
                  <h3 className="font-medium mb-2">Price</h3>
                  {prices.map((p) => (
                    <button
                      key={p}
                      onClick={() => setSelectedPrice(selectedPrice === p ? null : p)}
                      className={`block w-full text-left px-2 py-1 text-sm rounded ${
                        selectedPrice === p ? "bg-black text-white" : "hover:bg-gray-100"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>

      <Footer />
    </div>
  )
}
