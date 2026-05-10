import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
    const [isLogin, setIsLogin] = useState(true)
    const [form, setForm] = useState({ name: '', email: '', password: '', college: '' })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const update = e => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = async () => {
        setError('')
        setLoading(true)
        const url = isLogin ? 'http://localhost:5000/api/login' : 'http://localhost:5000/api/register'
        const body = isLogin ? { email: form.email, password: form.password } : form
        try {
            const res = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            })
            const data = await res.json()
            if (!res.ok) {
                setError(data.error)
            } else {
                localStorage.setItem('user', JSON.stringify(data.user))
                navigate('/dashboard')
            }
        } catch (err) {
            setError('Server error. Make sure backend is running.')
        }
        setLoading(false)
    }

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 w-full max-w-md">

                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">
                        {isLogin ? 'Welcome back' : 'Create your account'}
                    </h2>
                    <p className="text-gray-500 text-sm mt-1">
                        {isLogin ? 'Login to continue your prep' : 'Start your placement journey free'}
                    </p>
                </div>

                <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
                    <button onClick={() => { setIsLogin(true); setError('') }}
                        className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${isLogin ? 'bg-white text-purple-700 shadow-sm' : 'text-gray-500'}`}>
                        Login
                    </button>
                    <button onClick={() => { setIsLogin(false); setError('') }}
                        className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${!isLogin ? 'bg-white text-purple-700 shadow-sm' : 'text-gray-500'}`}>
                        Register
                    </button>
                </div>

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl mb-4">
                        ⚠️ {error}
                    </div>
                )}

                <div className="space-y-4">
                    {!isLogin && (
                        <div>
                            <label className="text-sm text-gray-600 mb-1 block">Full name</label>
                            <input name="name" type="text" placeholder="Kumar Adarsh" onChange={update}
                                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-purple-400" />
                        </div>
                    )}
                    <div>
                        <label className="text-sm text-gray-600 mb-1 block">Email</label>
                        <input name="email" type="email" placeholder="you@college.edu" onChange={update}
                            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-purple-400" />
                    </div>
                    <div>
                        <label className="text-sm text-gray-600 mb-1 block">Password</label>
                        <input name="password" type="password" placeholder="••••••••" onChange={update}
                            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-purple-400" />
                    </div>
                    {!isLogin && (
                        <div>
                            <label className="text-sm text-gray-600 mb-1 block">College name</label>
                            <input name="college" type="text" placeholder="e.g. CMRIT Bengaluru" onChange={update}
                                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-purple-400" />
                        </div>
                    )}

                    <button onClick={handleSubmit} disabled={loading}
                        className="w-full bg-purple-700 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-purple-800 transition-all disabled:opacity-50 mt-2">
                        {loading ? 'Please wait...' : isLogin ? 'Login' : 'Create Account'}
                    </button>
                </div>

                <p className="text-center text-sm text-gray-500 mt-4">
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <button onClick={() => { setIsLogin(!isLogin); setError('') }} className="text-purple-700 font-medium">
                        {isLogin ? 'Register free' : 'Login'}
                    </button>
                </p>

            </div>
        </div>
    )
}

export default Login