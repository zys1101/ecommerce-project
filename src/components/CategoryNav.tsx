const categories = [
    { name: '手机数码', icon: '📱' },
    { name: '电脑办公', icon: '💻' },
    { name: '家用电器', icon: '🏠' },
    { name: '服饰鞋包', icon: '👗' },
    { name: '美妆护肤', icon: '💄' },
    { name: '食品生鲜', icon: '🍎' },
    { name: '图书文具', icon: '📚' },
    { name: '运动户外', icon: '⚽' },
]

export default function CategoryNav() {
    return (
        <div className="bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-4 py-3">
                <div className="flex overflow-x-auto space-x-6 scrollbar-hide">
                    {categories.map((cat) => (
                        <button
                            key={cat.name}
                            className="flex flex-col items-center min-w-fit hover:text-primary-500 transition-colors text-gray-600"
                        >
                            <span className="text-2xl mb-1">{cat.icon}</span>
                            <span className="text-xs whitespace-nowrap">{cat.name}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}