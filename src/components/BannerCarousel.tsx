'use client'

import { useState, useEffect } from 'react'

const banners = [
    {
        id: 1,
        title: '618年中大促',
        subtitle: '全场低至5折',
        color: 'from-primary-500 to-accent-500',
    },
    {
        id: 2,
        title: '新品首发',
        subtitle: '数码好物抢先购',
        color: 'from-accent-500 to-purple-500',
    },
    {
        id: 3,
        title: '限时秒杀',
        subtitle: '每日10点开抢',
        color: 'from-orange-500 to-red-500',
    },
]

export default function BannerCarousel() {
    const [current, setCurrent] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % banners.length)
        }, 3000)
        return () => clearInterval(timer)
    }, [])

    return (
        <div className="max-w-7xl mx-auto px-4 mt-4">
            <div className={`relative rounded-2xl overflow-hidden h-48 md:h-64 bg-gradient-to-r ${banners[current].color}`}>
                <div className="absolute inset-0 flex flex-col justify-center px-8 text-white">
                    <h2 className="text-2xl md:text-4xl font-bold mb-2">{banners[current].title}</h2>
                    <p className="text-lg md:text-xl opacity-90">{banners[current].subtitle}</p>
                </div>

                {/* 轮播指示器 */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                    {banners.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrent(index)}
                            className={`w-2 h-2 rounded-full transition-all ${index === current ? 'bg-white w-6' : 'bg-white/50'}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}