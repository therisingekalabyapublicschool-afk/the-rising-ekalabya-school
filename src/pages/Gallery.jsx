import { useState } from 'react'
import SectionHeader from '../components/SectionHeader'
import { galleryData } from '../data/gallery'

const categories = ['All', 'Academics', 'Events', 'Activities']

export default function Gallery() {
    const [active, setActive] = useState('All')

    const filtered =
        active === 'All' ? galleryData : galleryData.filter((g) => g.category === active)

    return (
        <div className="pt-[65px]">

            {/* Page Header */}
            <section className="hero-gradient py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 bg-white/20 text-white">
                        Our Memories
                    </span>
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">School Gallery</h1>
                    <p className="text-green-100 text-lg max-w-2xl mx-auto">
                        A glimpse into the vibrant, joyful, and enriching life at The Rising Ekalabya Public School.
                    </p>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 60L1440 60L1440 20C1200 50 960 60 720 55C480 50 240 30 0 20V60Z" fill="white" />
                    </svg>
                </div>
            </section>

            {/* Gallery */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader
                        badge="Photo Gallery"
                        title="Moments That Matter"
                        subtitle="Real moments from our classrooms, celebrations, and activities."
                    />

                    {/* Filter */}
                    <div className="flex flex-wrap justify-center gap-3 mb-12">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActive(cat)}
                                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${active === cat
                                    ? 'bg-green-700 text-white shadow-sm'
                                    : 'bg-gray-100 text-gray-600 hover:bg-green-50 hover:text-green-700'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
                        {filtered.map((item) => (
                            <div key={item.id} className="group relative rounded-2xl overflow-hidden shadow-sm card-hover aspect-square border border-gray-100">
                                <img
                                    src={item.image}
                                    alt={item.caption}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                {/* Caption overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                    <div>
                                        <p className="text-white font-semibold text-sm leading-tight">{item.caption}</p>
                                        <span className="text-green-300 text-xs">{item.category}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

        </div>
    )
}
