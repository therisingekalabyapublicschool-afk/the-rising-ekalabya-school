export default function SectionHeader({ badge, title, subtitle, align = 'center', light = false }) {
    return (
        <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>
            {badge && (
                <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 ${light
                        ? 'bg-white/20 text-white'
                        : 'bg-green-100 text-green-700'
                    }`}>
                    {badge}
                </span>
            )}
            <h2 className={`text-3xl sm:text-4xl font-bold leading-tight mb-4 ${light ? 'text-white' : 'text-gray-900'
                }`}>
                {title}
            </h2>
            {subtitle && (
                <p className={`text-base sm:text-lg max-w-2xl ${align === 'center' ? 'mx-auto' : ''} leading-relaxed ${light ? 'text-green-100' : 'text-gray-600'
                    }`}>
                    {subtitle}
                </p>
            )}
            <div className={`mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-green-600 to-yellow-400 ${align === 'center' ? 'mx-auto' : ''
                }`} />
        </div>
    )
}
