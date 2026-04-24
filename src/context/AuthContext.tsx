'use client'

import { createContext, useContext, useState, useEffect, useCallback } from 'react'

interface User {
    id: number
    username: string
    email?: string
}

interface AuthContextType {
    user: User | null
    token: string | null
    login: (username: string, password: string) => Promise<{ success: boolean; message?: string }>
    register: (username: string, password: string) => Promise<{ success: boolean; message?: string }>
    logout: () => void
    fetchUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [token, setToken] = useState<string | null>(null)

    const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8080'

    // 获取当前用户信息（需要 token）
    const fetchUser = useCallback(async () => {
        const storedToken = localStorage.getItem('token')
        if (!storedToken) return

        try {
            const res = await fetch(`${API_BASE}/api/user/me`, {
                headers: { Authorization: `Bearer ${storedToken}` },
            })
            if (res.ok) {
                const data = await res.json()
                if (data.code === 200) {
                    setUser(data.data)
                    setToken(storedToken)
                } else {
                    // token 无效
                    localStorage.removeItem('token')
                    setUser(null)
                    setToken(null)
                }
            }
        } catch (error) {
            console.error('获取用户信息失败', error)
        }
    }, [API_BASE])

    // 登录方法
    const login = async (username: string, password: string) => {
        try {
            const res = await fetch(`${API_BASE}/api/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            })
            const data = await res.json()
            if (res.ok && data.code === 200) {
                const newToken = data.data.token
                localStorage.setItem('token', newToken)
                setToken(newToken)
                // 登录成功后立即获取用户信息
                const userRes = await fetch(`${API_BASE}/api/user/me`, {
                    headers: { Authorization: `Bearer ${newToken}` },
                })
                if (userRes.ok) {
                    const userData = await userRes.json()
                    if (userData.code === 200) setUser(userData.data)
                }
                return { success: true }
            } else {
                return { success: false, message: data.message || '登录失败' }
            }
        } catch (error) {
            return { success: false, message: '网络错误' }
        }
    }

    // 注册方法
    const register = async (username: string, password: string) => {
        try {
            const res = await fetch(`${API_BASE}/api/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            })
            const data = await res.json()
            if (res.ok && data.code === 200) {
                return { success: true }
            } else {
                return { success: false, message: data.message || '注册失败' }
            }
        } catch (error) {
            return { success: false, message: '网络错误' }
        }
    }

    const logout = () => {
        localStorage.removeItem('token')
        setUser(null)
        setToken(null)
    }

    // 应用启动时自动尝试获取用户信息
    useEffect(() => {
        fetchUser()
    }, [fetchUser])

    return (
        <AuthContext.Provider value={{ user, token, login, register, logout, fetchUser }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) throw new Error('useAuth must be used within AuthProvider')
    return context
}