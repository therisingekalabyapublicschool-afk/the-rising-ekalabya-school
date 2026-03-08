import SectionHeader from '../components/SectionHeader'
import Button from '../components/Button'
import { leadershipData } from '../data/leadership'
import { FaArrowRight, FaQuoteLeft } from 'react-icons/fa'

export default function Heads() {
    return (
        <div className="pt-[65px]">

            {/* Page Header */}
            <section className="hero-gradient py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 bg-white/20 text-white">
                        Our Team
                    </span>
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">School Leadership</h1>
                    <p className="text-green-100 text-lg max-w-2xl mx-auto">
                        Meet the dedicated educators and visionaries who lead The Rising Ekalabya Public School with passion and purpose.
                    </p>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 60L1440 60L1440 20C1200 50 960 60 720 55C480 50 240 30 0 20V60Z" fill="white" />
                    </svg>
                </div>
            </section>

            {/* Leadership Cards */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader
                        badge="Leadership"
                        title="Our Heads & Management"
                        subtitle="Experienced leaders united by a shared commitment to excellence in early education."
                    />
                    <div className="space-y-10">
                        {leadershipData.map((leader, i) => (
                            <div
                                key={leader.id}
                                className={`rounded-2xl shadow-sm border border-gray-100 overflow-hidden card-hover flex flex-col ${i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
                            >
                                {/* Profile side */}
                                <div className={`lg:w-1/3 bg-gradient-to-br ${leader.color} p-10 flex flex-col items-center justify-center text-center`}>
                                    <div className="w-24 h-24 rounded-full bg-white/20 border-4 border-white/30 flex items-center justify-center mb-4 shadow-lg">
                                        <span className="text-white font-bold text-2xl">{leader.initials}</span>
                                    </div>
                                    <h3 className="text-white font-bold text-xl mb-1">{leader.name}</h3>
                                    <p className="text-white/90 font-semibold text-sm mb-1">{leader.title}</p>
                                    <p className="text-white/70 text-xs mb-4">{leader.subtitle}</p>
                                    <div className="flex flex-col gap-2">
                                        <span className="px-4 py-1.5 bg-white/20 text-white rounded-lg text-xs font-medium">{leader.qualification}</span>
                                        <span className="px-4 py-1.5 bg-white/20 text-white rounded-lg text-xs font-medium">{leader.experience}</span>
                                    </div>
                                </div>

                                {/* Message side */}
                                <div className="flex-1 bg-white p-10 flex flex-col justify-center">
                                    <div className="w-10 h-10 rounded-xl bg-green-50 border border-green-100 flex items-center justify-center mb-6">
                                        <FaQuoteLeft className="text-green-600" size={16} />
                                    </div>
                                    <h4 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">
                                        Message from the {leader.title}
                                    </h4>
                                    <p className="text-gray-700 text-base leading-relaxed italic mb-6">
                                        &ldquo;{leader.message}&rdquo;
                                    </p>
                                    <div className="h-px w-16 bg-gradient-to-r from-green-600 to-yellow-400 mb-4" />
                                    <p className="text-gray-900 font-bold text-sm">{leader.name}</p>
                                    <p className="text-green-700 text-xs">{leader.title}, The Rising Ekalabya Public School</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Want to Meet Our Team?</h2>
                    <p className="text-gray-500 mb-8 max-w-xl mx-auto">
                        We welcome parents to visit our school, meet our leadership, and see our facilities firsthand. Schedule a visit by contacting us today.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button to="/contact" variant="primary">
                            Schedule a Visit <FaArrowRight size={13} />
                        </Button>
                        <Button to="/admissions" variant="secondary">
                            Apply for Admission
                        </Button>
                    </div>
                </div>
            </section>

        </div>
    )
}
