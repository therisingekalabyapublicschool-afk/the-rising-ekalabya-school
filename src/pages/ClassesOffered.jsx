import SectionHeader from '../components/SectionHeader'
import Button from '../components/Button'
import { classesData } from '../data/classes'
import { iconMap } from '../data/iconMaps.jsx'
import { FaArrowRight } from 'react-icons/fa'

export default function ClassesOffered() {
    return (
        <div className="pt-[65px]">

            {/* Page Header */}
            <section className="hero-gradient py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 bg-white/20 text-white">
                        Academic Programs
                    </span>
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Classes We Offer</h1>
                    <p className="text-green-100 text-lg max-w-2xl mx-auto">
                        Age-appropriate programs designed to nurture every child's natural curiosity and love for learning.
                    </p>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 60L1440 60L1440 20C1200 50 960 60 720 55C480 50 240 30 0 20V60Z" fill="white" />
                    </svg>
                </div>
            </section>

            {/* Classes List */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader
                        badge="All Programs"
                        title="Structured Learning for Every Stage"
                        subtitle="Carefully designed programs for each stage of early childhood development."
                    />
                    <div className="space-y-8">
                        {classesData.map((cls, i) => {
                            const Icon = iconMap[cls.iconKey]
                            return (
                                <div key={cls.id} className={`rounded-2xl border ${cls.borderColor} overflow-hidden card-hover bg-white shadow-sm`}>
                                    <div className={`flex flex-col lg:flex-row ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                                        {/* Colored Panel */}
                                        <div className={`lg:w-1/4 bg-gradient-to-br ${cls.color} flex items-center justify-center p-10`}>
                                            <div className="text-center">
                                                <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-4">
                                                    {Icon && <Icon className="text-white" size={36} />}
                                                </div>
                                                <h3 className="text-white font-bold text-xl">{cls.name}</h3>
                                                <div className="mt-2 px-3 py-1 bg-white/20 text-white/90 rounded-full text-sm">
                                                    {cls.ageGroup}
                                                </div>
                                            </div>
                                        </div>
                                        {/* Content */}
                                        <div className={`flex-1 p-8 lg:p-10 ${cls.bgLight}`}>
                                            <div className="mb-5">
                                                <h4 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">About This Class</h4>
                                                <p className="text-gray-700 leading-relaxed">{cls.description}</p>
                                            </div>
                                            <div className="mb-7">
                                                <h4 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Learning Focus Areas</h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {cls.learningFocus.map((focus) => (
                                                        <span key={focus} className={`px-3 py-1.5 bg-white rounded-lg text-sm font-medium text-gray-700 border ${cls.borderColor} shadow-sm`}>
                                                            {focus}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="flex flex-col sm:flex-row gap-3">
                                                <Button to="/admissions" variant="primary">
                                                    Enquire Now <FaArrowRight size={13} />
                                                </Button>
                                                <Button to="/contact" variant="outline">
                                                    Contact Us
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 hero-gradient">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">Ready to Enroll Your Child?</h2>
                    <p className="text-green-100 text-lg mb-8">Admission Open for Session 2026&ndash;27. Limited seats available.</p>
                    <Button to="/admissions" variant="secondary" size="lg">
                        Apply for Admission <FaArrowRight size={14} />
                    </Button>
                </div>
            </section>

        </div>
    )
}
