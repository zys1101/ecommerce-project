import Navbar from '@/components/Navbar'
import CategoryNav from '@/components/CategoryNav'
import BannerCarousel from '@/components/BannerCarousel'
import ProductCard from '@/components/ProductCard'
import Footer from '@/components/Footer'
import { Product } from '@/types/product'

// 从后端获取商品数据
async function getProducts(): Promise<Product[]> {
    try {
        const res = await fetch('http://localhost:8080/api/products', {
            cache: 'no-store',
        })
        if (!res.ok) {
            throw new Error('获取商品失败')
        }
        return res.json()
    } catch (error) {
        console.error('获取商品数据出错:', error)
        return [] // 失败时返回空数组，避免页面崩溃
    }
}

export default async function HomePage() {
    const products = await getProducts()

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <CategoryNav />
            <BannerCarousel />

            {/* 热销推荐 */}
            <div className="max-w-7xl mx-auto px-4 mt-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-800">🔥 热销推荐</h2>
                    <a href="#" className="text-sm text-primary-500 hover:underline">查看更多 →</a>
                </div>

                {/* 商品网格 */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                    {products.length > 0 ? (
                        products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))
                    ) : (
                        <p className="col-span-full text-center text-gray-400 py-8">暂无商品</p>
                    )}
                </div>
            </div>

            <Footer />
            <div className="h-16 md:hidden" />
        </div>
    )
}