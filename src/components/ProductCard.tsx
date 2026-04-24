'use client'

import Link from 'next/link'
import { Product } from '@/types/product'
import { useCart } from '@/context/CartContext'

interface Product {
    id: number
    name: string
    price: number
    originalPrice?: number
    image: string
    sales: number
}

export default function ProductCard({ product }: { product: Product }) {
    const { addToCart } = useCart()

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault() // 阻止Link跳转
        addToCart(product.id, 1)
    }

    return (
        <Link href={`/product/${product.id}`} className="block">
            <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                {/* 商品图片 */}
                {/*<div className="aspect-square bg-gray-100 flex items-center justify-center">*/}
                {/*    <span className="text-4xl">{product.image}</span>*/}
                {/*</div>*/}
                <div className="aspect-square bg-gray-100 flex items-center justify-center relative">
                    <span className="text-4xl">{product.image}</span>
                    <button
                        onClick={handleAddToCart}
                        className="absolute bottom-2 right-2 bg-primary-500 hover:bg-primary-600 text-white text-xl w-8 h-8 rounded-full flex items-center justify-center shadow-lg"
                    >
                        +
                    </button>
                </div>
                {/* 商品信息 */}
                <div className="p-3">
                    <h3 className="text-sm text-gray-800 line-clamp-2 mb-2">{product.name}</h3>
                    <div className="flex items-baseline space-x-2">
                        <span className="text-lg font-bold text-red-500">¥{product.price}</span>
                        {product.originalPrice && (
                            <span className="text-xs text-gray-400 line-through">¥{product.originalPrice}</span>
                        )}
                    </div>
                    <p className="text-xs text-gray-400 mt-1">已售 {product.sales} 件</p>
                </div>
            </div>
        </Link>
    )
}