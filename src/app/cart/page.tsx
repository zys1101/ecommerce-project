'use client'

import { useCart } from '@/context/CartContext'
import Link from 'next/link'

export default function CartPage() {
    const { items, cartCount, updateQuantity, removeItem, clearCart } = useCart()

    const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

    const handleQuantityChange = (itemId: number, newQuantity: number) => {
        if (newQuantity < 1) return
        updateQuantity(itemId, newQuantity)
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-3xl mx-auto px-4">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">购物车 ({cartCount})</h1>

                {items.length === 0 ? (
                    <div className="bg-white rounded-xl shadow-sm p-8 text-center">
                        <p className="text-gray-400 text-lg mb-4">购物车空空如也</p>
                        <Link href="/" className="text-primary-500 hover:underline">
                            去逛逛 →
                        </Link>
                    </div>
                ) : (
                    <>
                        {/* 商品列表 */}
                        <div className="space-y-4">
                            {items.map((item) => (
                                <div key={item.id} className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-4">
                                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                                        {item.image}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-sm font-medium text-gray-800 truncate">{item.name}</h3>
                                        <p className="text-red-500 font-bold text-sm mt-1">¥{item.price.toFixed(2)}</p>
                                    </div>
                                    {/* 数量调整 */}
                                    <div className="flex items-center border border-gray-200 rounded-lg">
                                        <button
                                            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-100"
                                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                            disabled={item.quantity <= 1}
                                        >
                                            -
                                        </button>
                                        <span className="w-10 text-center text-sm">{item.quantity}</span>
                                        <button
                                            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-100"
                                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                        >
                                            +
                                        </button>
                                    </div>
                                    {/* 小计 */}
                                    <div className="text-right w-20">
                                        <p className="text-sm font-bold text-gray-800">¥{(item.price * item.quantity).toFixed(2)}</p>
                                    </div>
                                    {/* 删除 */}
                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="text-gray-400 hover:text-red-500 transition-colors"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* 底部操作栏 */}
                        <div className="mt-6 bg-white rounded-xl shadow-sm p-4 flex items-center justify-between">
                            <button onClick={clearCart} className="text-sm text-gray-400 hover:text-red-500">
                                清空购物车
                            </button>
                            <div className="text-right">
                                <p className="text-sm text-gray-500">
                                    共 {cartCount} 件商品，合计：
                                </p>
                                <p className="text-2xl font-bold text-red-500">¥{totalPrice.toFixed(2)}</p>
                            </div>
                        </div>

                        {/* 结算按钮 */}
                        <button className="mt-4 w-full bg-primary-500 hover:bg-primary-600 text-white font-medium py-3 rounded-xl transition-colors">
                            去结算
                        </button>
                    </>
                )}
            </div>
        </div>
    )
}