import SectionHeader from '../components/SectionHeader'
import { eventsData } from '../data/events'
import { iconMap } from '../data/iconMaps.jsx'

const activityTags = ['Creative Arts', 'Sports & Play', 'Reading Sessions', 'Drama & Performance', 'Discovery Activities', 'Music & Rhymes']

const schoolPhotos = [
    { src: '/images/1.jpeg', caption: 'Annual Function Dance', tag: 'Events' },
    { src: '/images/2.jpeg', caption: 'Group Dance Practice', tag: 'Events' },
    { src: '/images/3.jpeg', caption: 'Cultural Performance', tag: 'Events' },
    { src: '/images/4.jpeg', caption: 'Classroom Learning', tag: 'Academics' },
    { src: '/images/5.jpeg', caption: 'Outdoor Play Time', tag: 'Activities' },
    { src: '/images/6.jpeg', caption: 'Festive Celebrations', tag: 'Events' },
    { src: '/images/7.jpeg', caption: "Teachers' Day Tribute", tag: 'Events' },
    { src: '/images/8.jpeg', caption: 'Sports & Fun Games', tag: 'Activities' },
    { src: '/images/9.jpeg', caption: 'Classroom Activities', tag: 'Academics' },
]

export default function Events() {
    return (
        <div className="pt-[65px]">

            {/* Page Header */}
            <section className="hero-gradient py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 bg-white/20 text-white">
                        School Life
                    </span>
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Events &amp; Activities</h1>
                    <p className="text-green-100 text-lg max-w-2xl mx-auto">
                        A vibrant school life where learning meets celebration. Every day is an opportunity to create lasting memories.
                    </p>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 60L1440 60L1440 20C1200 50 960 60 720 55C480 50 240 30 0 20V60Z" fill="white" />
                    </svg>
                </div>
            </section>

            {/* Events Grid */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader
                        badge="At Our School"
                        title="What Happens at TREPS"
                        subtitle="From academic milestones to festive celebrations, every event shapes our children's character."
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {eventsData.map((event) => {
                            const Icon = iconMap[event.iconKey]
                            return (
                                <div key={event.id} className={`card-hover rounded-2xl border ${event.borderColor} bg-white shadow-sm overflow-hidden`}>
                                    <div className={`h-1.5 ${event.accent}`} />
                                    <div className="p-6">
                                        <div className={`w-11 h-11 rounded-xl ${event.accent} flex items-center justify-center mb-4`}>
                                            {Icon && <Icon className="text-white" size={18} />}
                                        </div>
                                        <div className="inline-block px-2.5 py-1 bg-gray-100 rounded-lg text-xs font-medium text-gray-500 mb-3">
                                            {event.date}
                                        </div>
                                        <h3 className="font-bold text-gray-900 text-base mb-2">{event.title}</h3>
                                        <p className="text-gray-500 text-sm leading-relaxed">{event.description}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Photo Strip — Real School Moments */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader
                        badge="Real Moments"
                        title="Life at School"
                        subtitle="Glimpses of the joyful activities, celebrations, and learning happening every day at TREPS."
                    />
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {schoolPhotos.map((photo, i) => (
                            <div key={i} className="group relative rounded-2xl overflow-hidden shadow-sm aspect-square border border-gray-100">
                                <img
                                    src={photo.src}
                                    alt={photo.caption}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                    <div>
                                        <p className="text-white font-semibold text-sm leading-tight">{photo.caption}</p>
                                        <span className="text-green-300 text-xs">{photo.tag}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Highlight Banner */}
            <section className="py-16 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-gradient-to-br from-green-700 to-green-900 rounded-3xl p-10 text-center">
                        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                            Every Day is a Learning Adventure
                        </h2>
                        <p className="text-green-100 text-base max-w-2xl mx-auto mb-8">
                            At The Rising Ekalabya Public School, children learn best when they are happy, engaged, and excited.
                            Our enriching activities develop the whole child — mind, body, and character.
                        </p>
                        <div className="flex flex-wrap justify-center gap-3">
                            {activityTags.map(tag => (
                                <span key={tag} className="px-4 py-2 bg-white/15 text-white rounded-lg text-sm font-medium border border-white/20">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}
