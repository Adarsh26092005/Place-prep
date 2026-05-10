import { Link, useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

function Navbar() {
    const navigate = useNavigate()
    const user = JSON.parse(localStorage.getItem('user') || 'null')
    const { dark, setDark } = useTheme()

    const logout = () => {
        localStorage.removeItem('user')
        navigate('/')
        window.location.reload()
    }

    const links = [
        { path: '/', label: 'Home', icon: '🏠' },
        { path: '/dashboard', label: 'Dashboard', icon: '📊' },
        { path: '/resume', label: 'Resume', icon: '📄' },
        { path: '/jobs', label: 'Jobs', icon: '💼' },
        { path: '/interview', label: 'Interview', icon: '🎤' },
        { path: '/dsa', label: 'DSA', icon: '💻' },
        { path: '/aptitude', label: 'Aptitude', icon: '🧠' },
        { path: '/showcase', label: 'Showcase', icon: '🚀' },
        { path: '/companies', label: 'Companies', icon: '🏢' },
        { path: '/resume-feedback', label: 'AI Resume', icon: '🤖' },
    ]

    return (
        <nav className="bg-white shadow-sm px-8 py-3 flex justify-between items-center sticky top-0 z-50">
            <Link to="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-purple-700 rounded-lg flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="20" height="20">
                        <polygon points="18,4 10,18 16,18 14,28 22,14 16,14" fill="white" />
                    </svg>
                </div>
                <span className="text-xl font-bold text-purple-700">PlacePrep</span>
            </Link>

            <div className="flex gap-1 text-sm text-gray-600">
                {links.map(link => (
                    <Link key={link.path} to={link.path}
                        className="flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-purple-50 hover:text-purple-700 transition-all">
                        <span className="text-base">{link.icon}</span>
                        <span>{link.label}</span>
                    </Link>
                ))}
            </div>

            <div className="flex items-center gap-3">
                {/* Dark/Light Toggle */}
                <button
                    onClick={() => setDark(!dark)}
                    className="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all"
                    title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                    {dark ? '☀️' : '🌙'}
                </button>

                {user ? (
                    <>
                        <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-xs font-bold">
                            {user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                        </div>
                        <span className="text-sm text-gray-600">{user.name.split(' ')[0]}</span>
                        <button onClick={logout}
                            className="text-sm text-red-500 border border-red-200 px-3 py-1.5 rounded-lg hover:bg-red-50">
                            Logout
                        </button>
                    </>
                ) : (
                    <Link to="/login" className="bg-purple-700 text-white px-4 py-2 rounded-lg text-sm hover:bg-purple-800">
                        Get Started
                    </Link>
                )}
            </div>
        </nav>
    )
}

export default Navbar