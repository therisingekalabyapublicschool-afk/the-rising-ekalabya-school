import { Link } from 'react-router-dom'

export default function Button({
    children,
    to,
    href,
    onClick,
    variant = 'primary',
    size = 'md',
    className = '',
    type = 'button',
}) {
    const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 cursor-pointer'

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-sm sm:text-base',
        lg: 'px-8 py-4 text-base sm:text-lg',
    }

    const variants = {
        primary:
            'bg-green-700 hover:bg-green-800 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5',
        secondary:
            'bg-yellow-400 hover:bg-yellow-500 text-gray-900 shadow-md hover:shadow-lg hover:-translate-y-0.5',
        accent:
            'bg-red-600 hover:bg-red-700 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5',
        outline:
            'border-2 border-green-700 text-green-700 hover:bg-green-700 hover:text-white',
        outlineLight:
            'border-2 border-white text-white hover:bg-white hover:text-green-800',
        ghost:
            'text-green-700 hover:bg-green-50',
    }

    const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`

    if (to) return <Link to={to} className={cls}>{children}</Link>
    if (href) return <a href={href} className={cls}>{children}</a>
    return (
        <button type={type} onClick={onClick} className={cls}>
            {children}
        </button>
    )
}
