import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { HiMenu, HiX } from 'react-icons/hi'

const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Classes', path: '/classes' },
    { name: 'Heads', path: '/heads' },
    { name: 'Events', path: '/events' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        setIsOpen(false)
        window.scrollTo(0, 0)
    }, [location.pathname])

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-white/95 shadow-sm'
                }`}
        >
            {/* Top accent bar */}
            <div className="h-1 bg-gradient-to-r from-green-700 via-yellow-400 to-red-600" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center shadow-md group-hover:shadow-green-200 transition-shadow duration-300">
                            <span className="text-white font-bold text-sm leading-none text-center">RE</span>
                        </div>
                        <div className="hidden sm:block">
                            <div className="font-bold text-green-800 text-sm leading-tight">The Rising Ekalabya</div>
                            <div className="text-xs text-gray-500">Public School, Dharamgarh</div>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${location.pathname === link.path
                                        ? 'bg-green-700 text-white'
                                        : 'text-gray-700 hover:bg-green-50 hover:text-green-700'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            to="/admissions"
                            className="ml-2 px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold rounded-lg text-sm transition-all duration-200 shadow-sm hover:shadow-md"
                        >
                            Apply Now
                        </Link>
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-green-50 transition-colors"
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            <div
                className={`lg:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className="bg-white border-t border-gray-100 px-4 py-3 space-y-1 shadow-lg">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${location.pathname === link.path
                                    ? 'bg-green-700 text-white'
                                    : 'text-gray-700 hover:bg-green-50 hover:text-green-700'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        to="/admissions"
                        className="block px-4 py-2.5 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold rounded-lg text-sm text-center transition-all duration-200 mt-2"
                    >
                        Apply for Admission
                    </Link>
                </div>
            </div>
        </nav>
    )
}
