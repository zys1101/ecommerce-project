'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
    { name: '首页', path: '/', icon: '🏠' },
    { name: '分类', path: '/category', icon: '🔍' },
    { name: '购物车', path: '/cart', icon: '🛒' },
    { name: '我的', path: '/login', icon: '👤' },
]

export default function Footer() {
    const pathname = usePathname()

    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
            <div className="flex justify-around py-2">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        href={item.path}
                        className={`flex flex-col items-center text-xs ${pathname === item.path ? 'text-primary-500' : 'text-gray-400'}`}
                    >
                        <span className="text-xl mb-1">{item.icon}</span>
                        <span>{item.name}</span>
                    </Link>
                ))}
            </div>
        </nav>
    )
}