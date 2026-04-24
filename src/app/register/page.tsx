'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function RegisterPage() {
    const router = useRouter()

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [errors, setErrors] = useState({ username: '', password: '', confirmPassword: '' })
    const [apiError, setApiError] = useState('')
    const [successMsg, setSuccessMsg] = useState('')

    const validateForm = () => {
        let isValid = true
        const newErrors = { username: '', password: '', confirmPassword: '' }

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

        if (!confirmPassword) {
            newErrors.confirmPassword = '请确认密码'
            isValid = false
        } else if (confirmPassword !== password) {
            newErrors.confirmPassword = '两次输入的密码不一致'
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
        setSuccessMsg('')

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8080'}/api/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            })

            const data = await res.json()

            if (res.ok && data.code === 200) {
                setSuccessMsg('注册成功！即将跳转到登录页...')
                setTimeout(() => {
                    router.push('/login')
                }, 1500)
            } else {
                setApiError(data.message || '注册失败，请重试')
            }
        } catch (error) {
            console.error('注册请求出错:', error)
            setApiError('网络错误，无法连接到服务器')
        } finally {
            setIsLoading(false)
        }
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

                {/* 注册卡片 */}
                <div className="glass-card rounded-3xl overflow-hidden shadow-2xl fade-in">
                    {/* 头部 */}
                    <div className="p-8 text-center">
                        <div className="relative inline-block mb-6">
                            <div className="w-20 h-20 rounded-full bg-gradient-to-r from-accent-400 to-primary-400 flex items-center justify-center">
                                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                                </svg>
                            </div>
                            <div className="absolute inset-0 rounded-full border-2 border-white/20 pulse-ring"></div>
                        </div>
                        <h1 className="text-3xl font-bold text-white mb-2">创建账户</h1>
                        <p className="text-white/70">注册后即可开始购物</p>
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
                                        type="password"
                                        className="input-glass w-full py-3 pl-10 pr-4 rounded-xl text-white placeholder-white/50 focus:outline-none"
                                        placeholder="密码"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>
                                {errors.password && <p className="mt-1 text-red-300 text-sm">{errors.password}</p>}
                            </div>

                            {/* 确认密码 */}
                            <div className="mb-6">
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <svg className="w-5 h-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                        </svg>
                                    </div>
                                    <input
                                        type="password"
                                        className="input-glass w-full py-3 pl-10 pr-4 rounded-xl text-white placeholder-white/50 focus:outline-none"
                                        placeholder="确认密码"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        required
                                    />
                                </div>
                                {errors.confirmPassword && <p className="mt-1 text-red-300 text-sm">{errors.confirmPassword}</p>}
                            </div>

                            {/* 后端错误提示 */}
                            {apiError && (
                                <div className="mb-4 p-3 bg-red-500/20 border border-red-400/30 rounded-xl">
                                    <p className="text-red-300 text-sm text-center">{apiError}</p>
                                </div>
                            )}

                            {/* 成功提示 */}
                            {successMsg && (
                                <div className="mb-4 p-3 bg-green-500/20 border border-green-400/30 rounded-xl">
                                    <p className="text-green-300 text-sm text-center">{successMsg}</p>
                                </div>
                            )}

                            {/* 注册按钮 */}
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
                                    '注册'
                                )}
                            </button>
                        </form>
                    </div>

                    {/* 底部登录入口 */}
                    <div className="px-8 py-4 bg-white/5 text-center">
                        <p className="text-white/50 text-sm">
                            已有账户？
                            <Link href="/login" className="text-white font-medium hover:underline ml-1">
                                立即登录
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}