'use client'

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { useAuth } from './AuthContext'

interface CartItem {
    id: number
    productId: number
    name: string
    price: number
    image: string
    quantity: number
}

interface CartContextType {
    items: CartItem[]
    cartCount: number
    fetchCart: () => Promise<void>
    addToCart: (productId: number, quantity: number) => Promise<void>
    updateQuantity: (itemId: number, quantity: number) => Promise<void>
    removeItem: (itemId: number) => Promise<void>
    clearCart: () => Promise<void>
}

const CartContext = createContext<CartContextType | undefined>(undefined)

function getAuthHeaders() {
    const token = localStorage.getItem('token')
    return {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
    }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([])
    const { user, token } = useAuth()   // 获取当前登录用户和 token

    const cartCount = items.reduce((sum, item) => sum + item.quantity, 0)

    const fetchCart = useCallback(async () => {
        const storedToken = localStorage.getItem('token')
        if (!storedToken) {
            // 没有 token，清空购物车
            setItems([])
            return
        }

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8080'}/api/cart`, {
                headers: { Authorization: `Bearer ${storedToken}` },
            })
            if (res.ok) {
                const data = await res.json()
                if (data.code === 200) {
                    setItems(data.data)
                } else {
                    setItems([])
                }
            } else {
                // 后端报错，保持当前状态不变
            }
        } catch (error) {
            console.error('获取购物车失败:', error)
        }
    }, [])

    // 当 token 或 user 变化时（登录/登出），自动拉取购物车
    useEffect(() => {
        fetchCart()
    }, [user, token, fetchCart])

    const addToCart = async (productId: number, quantity: number) => {
        const storedToken = localStorage.getItem('token')
        if (!storedToken) {
            // 未登录，只做本地添加（降级）
            setItems(prev => {
                const existing = prev.find(item => item.productId === productId)
                if (existing) {
                    return prev.map(item =>
                        item.productId === productId
                            ? { ...item, quantity: item.quantity + quantity }
                            : item
                    )
                }
                const newItem: CartItem = {
                    id: Date.now(),
                    productId,
                    name: `商品 ${productId}`,
                    price: 0,
                    image: '📦',
                    quantity,
                }
                return [...prev, newItem]
            })
            return
        }

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8080'}/api/cart/items`, {
                method: 'POST',
                headers: getAuthHeaders(),
                body: JSON.stringify({ productId, quantity }),
            })
            if (res.ok) {
                await fetchCart() // 重新拉取
            }
        } catch (error) {
            console.error('添加到购物车失败:', error)
        }
    }

    const updateQuantity = async (itemId: number, quantity: number) => {
        const storedToken = localStorage.getItem('token')
        if (!storedToken) {
            setItems(prev =>
                prev.map(item => (item.id === itemId ? { ...item, quantity } : item))
            )
            return
        }

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8080'}/api/cart/items/${itemId}`, {
                method: 'PUT',
                headers: getAuthHeaders(),
                body: JSON.stringify({ quantity }),
            })
            if (res.ok) {
                await fetchCart()
            }
        } catch (error) {
            console.error('更新购物车数量失败:', error)
        }
    }

    const removeItem = async (itemId: number) => {
        const storedToken = localStorage.getItem('token')
        if (!storedToken) {
            setItems(prev => prev.filter(item => item.id !== itemId))
            return
        }

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8080'}/api/cart/items/${itemId}`, {
                method: 'DELETE',
                headers: getAuthHeaders(),
            })
            if (res.ok) {
                await fetchCart()
            }
        } catch (error) {
            console.error('删除购物车商品失败:', error)
        }
    }

    const clearCart = async () => {
        const storedToken = localStorage.getItem('token')
        if (!storedToken) {
            setItems([])
            return
        }

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8080'}/api/cart`, {
                method: 'DELETE',
                headers: getAuthHeaders(),
            })
            if (res.ok) {
                setItems([])
            }
        } catch (error) {
            console.error('清空购物车失败:', error)
        }
    }

    return (
        <CartContext.Provider value={{ items, cartCount, fetchCart, addToCart, updateQuantity, removeItem, clearCart }}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext)
    if (!context) {
        throw new Error('useCart must be used within a CartProvider')
    }
    return context
}