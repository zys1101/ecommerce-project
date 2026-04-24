'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'

export default function LoginPage() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [rememberMe, setRememberMe] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [errors, setErrors] = useState({ username: '', password: '' })
    const [apiError, setApiError] = useState('')
    const { login } = useAuth()
    const router = useRouter()

    const validateForm = () => {
        let isValid = true
        const newErrors = { username: '', password: '' }

        if (!username) {
            newErrors.username = '请输入用户名'
            isValid = false
        } else if (username.length < 3) {
            newErrors.username = '用户名至少需要3个字符'
            isValid = false
        }

        if (!password) {
            newErrors.password = '请输入密码'
            isValid = false
        } else if (password.length < 6) {
            newErrors.password = '密码至少需要6个字符'
            isValid = false
        }

        setErrors(newErrors)
        return isValid
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!validateForm()) return

        setIsLoading(true)
        setApiError('')

        const result = await login(username, password)
        if (result.success) {
            router.push('/')   // 登录成功跳转首页
        } else {
            setApiError(result.message || '登录失败')
        }
        setIsLoading(false)
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-md relative">
                {/* 背景装饰 */}
                <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 floating"></div>
                <div
                    className="absolute -bottom-20 -right-20 w-40 h-40 bg-accent-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 floating"
                    style={{ animationDelay: '1s' }}
                ></div>

                {/* 登录卡片 */}
                <div className="glass-card rounded-3xl overflow-hidden shadow-2xl fade-in">
                    {/* 头像区域 */}
                    <div className="p-8 text-center">
                        <div className="relative inline-block mb-6">
                            <div className="w-20 h-20 rounded-full bg-gradient-to-r from-primary-400 to-accent-400 flex items-center justify-center">
                                {/* 用户图标 */}
                                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>
                            <div className="absolute inset-0 rounded-full border-2 border-white/20 pulse-ring"></div>
                        </div>
                        <h1 className="text-3xl font-bold text-white mb-2">欢迎回来</h1>
                        <p className="text-white/70">请登录您的账户</p>
                    </div>

                    {/* 表单 */}
                    <div className="px-8 pb-8">
                        <form onSubmit={handleSubmit}>
                            {/* 用户名 */}
                            <div className="mb-6">
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <svg className="w-5 h-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </div>
                                    <input
                                        type="text"
                                        className="input-glass w-full py-3 pl-10 pr-4 rounded-xl text-white placeholder-white/50 focus:outline-none"
                                        placeholder="用户名"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        required
                                    />
                                </div>
                                {errors.username && <p className="mt-1 text-red-300 text-sm">{errors.username}</p>}
                            </div>

                            {/* 密码 */}
                            <div className="mb-6">
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <svg className="w-5 h-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                        </svg>
                                    </div>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        className="input-glass w-full py-3 pl-10 pr-10 rounded-xl text-white placeholder-white/50 focus:outline-none"
                                        placeholder="密码"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="text-white/50 hover:text-white focus:outline-none"
                                        >
                                            {showPassword ? (
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M15 12a3 3 0 01-3 3m0 0a3 3 0 01-3-3m3 3v4m0-4a3 3 0 013-3m-3 3v4m-7-6a9.97 9.97 0 0113.518-4.345" />
                                                </svg>
                                            ) : (
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                </svg>
                                            )}
                                        </button>
                                    </div>
                                </div>
                                {errors.password && <p className="mt-1 text-red-300 text-sm">{errors.password}</p>}
                            </div>

                            {/* 记住我 & 忘记密码 */}
                            <div className="flex justify-between items-center mb-6">
                                <label className="flex items-center text-white/70 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="w-4 h-4 rounded border-white/30 bg-white/10 text-primary-500 focus:ring-primary-500/50"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                    />
                                    <span className="ml-2 text-sm">记住我</span>
                                </label>
                                <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">
                                    忘记密码？
                                </a>
                            </div>
                            {/* 后端错误提示 */}
                            {apiError && (
                                <div className="mb-4 p-3 bg-red-500/20 border border-red-400/30 rounded-xl">
                                    <p className="text-red-300 text-sm text-center">{apiError}</p>
                                </div>
                            )}
                            {/* 登录按钮 */}
                            <button
                                type="submit"
                                className="btn-gradient w-full py-3 px-4 rounded-xl text-white font-medium focus:outline-none disabled:opacity-70 disabled:cursor-not-allowed"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    处理中...
                  </span>
                                ) : (
                                    '登录'
                                )}
                            </button>

                            {/* 第三方登录 */}
                            <div className="mt-6">
                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-white/10"></div>
                                    </div>
                                    <div className="relative flex justify-center text-sm">
                                        <span className="px-2 text-white/50">或使用以下方式登录</span>
                                    </div>
                                </div>

                                <div className="mt-6 grid grid-cols-3 gap-3">
                                    <button type="button" className="input-glass py-2 px-4 rounded-xl flex justify-center items-center hover:bg-white/10 transition-colors">
                                        <span className="text-white text-xl font-bold">微</span>
                                    </button>
                                    <button type="button" className="input-glass py-2 px-4 rounded-xl flex justify-center items-center hover:bg-white/10 transition-colors">
                                        <span className="text-white text-xl font-bold">Q</span>
                                    </button>
                                    <button type="button" className="input-glass py-2 px-4 rounded-xl flex justify-center items-center hover:bg-white/10 transition-colors">
                                        <span className="text-white text-xl font-bold">微</span>
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>

                    {/* 底部注册入口 */}
                    <div className="px-8 py-4 bg-white/5 text-center">
                        <p className="text-white/50 text-sm">
                            还没有账户？
                            <Link href="/register" className="text-white font-medium hover:underline ml-1">
                                立即注册
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}