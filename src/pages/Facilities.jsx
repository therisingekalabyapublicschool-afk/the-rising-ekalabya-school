import SectionHeader from '../components/SectionHeader'
import Button from '../components/Button'
import { facilitiesData } from '../data/facilities'
import { iconMap } from '../data/iconMaps.jsx'
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa'

const safetyPoints = [
    'CCTV monitoring across all campus areas',
    'Child-safe furniture and infrastructure',
    'Screened and verified staff members',
    'No-stranger-entry security policy',
    'Emergency parent contact system',
    'Regular cleanliness and hygiene inspections',
]

export default function Facilities() {
    return (
        <div className="pt-[65px]">

            {/* Page Header */}
            <section className="hero-gradient py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 bg-white/20 text-white">
                        Infrastructure
                    </span>
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Our Facilities</h1>
                    <p className="text-green-100 text-lg max-w-2xl mx-auto">
                        A safe, well-equipped, and child-friendly campus designed to support the best possible learning experience.
                    </p>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 60L1440 60L1440 20C1200 50 960 60 720 55C480 50 240 30 0 20V60Z" fill="white" />
                    </svg>
                </div>
            </section>

            {/* Facilities Grid */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader
                        badge="Our Campus"
                        title="Facilities for Little Learners"
                        subtitle="Every facility at TREPS is thoughtfully designed with the safety, comfort, and learning needs of young children in mind."
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {facilitiesData.map((facility) => {
                            const Icon = iconMap[facility.iconKey]
                            return (
                                <div key={facility.id} className={`card-hover rounded-2xl border ${facility.borderColor} p-8 ${facility.bgLight} bg-white shadow-sm`}>
                                    <div className={`w-14 h-14 rounded-xl ${facility.accent} flex items-center justify-center mb-5`}>
                                        {Icon && <Icon className="text-white" size={24} />}
                                    </div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-3">{facility.title}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed">{facility.description}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Safety Promise */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-10">
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center mx-auto mb-5">
                                <FaCheckCircle className="text-green-700" size={28} />
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Our Safety Promise to Parents</h2>
                            <p className="text-gray-500 max-w-xl mx-auto text-sm">
                                We understand that entrusting your child to any school is an act of deep trust. At The Rising Ekalabya Public School, we take that responsibility very seriously.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {safetyPoints.map((item, i) => (
                                <div key={i} className="flex items-start gap-3 p-4 bg-green-50 rounded-xl border border-green-100">
                                    <FaCheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={15} />
                                    <span className="text-gray-700 text-sm">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-14 hero-gradient">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Come Visit Our Campus</h2>
                    <p className="text-green-100 mb-8">We welcome parents for a campus tour. See our facilities and meet our team in person.</p>
                    <Button to="/contact" variant="secondary" size="lg">
                        Schedule a Visit <FaArrowRight size={14} />
                    </Button>
                </div>
            </section>

        </div>
    )
}
