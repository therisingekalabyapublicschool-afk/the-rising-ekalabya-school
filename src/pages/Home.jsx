import { Link } from 'react-router-dom'
import {
    FaGraduationCap, FaShieldAlt, FaStar, FaLightbulb,
    FaArrowRight, FaPhone, FaMapMarkerAlt, FaCalendarAlt,
    FaUsers, FaCheckCircle,
} from 'react-icons/fa'
import { classesData } from '../data/classes'
import { eventsData } from '../data/events'
import { leadershipData } from '../data/leadership'
import { iconMap } from '../data/iconMaps.jsx'
import SectionHeader from '../components/SectionHeader'
import Button from '../components/Button'

const highlights = [
    {
        iconKey: FaGraduationCap,
        title: 'Qualified Teachers',
        desc: 'Experienced, caring educators trained in early childhood development who give personal attention to every child.',
        accentBg: 'bg-green-100',
        accentText: 'text-green-700',
    },
    {
        iconKey: FaShieldAlt,
        title: 'Safe Learning Environment',
        desc: 'A secured, child-friendly campus with CCTV monitoring and a nurturing atmosphere parents trust completely.',
        accentBg: 'bg-blue-100',
        accentText: 'text-blue-700',
    },
    {
        iconKey: FaStar,
        title: 'Activity-Based Learning',
        desc: 'Stories, art, music, and hands-on activities ensure children enjoy every school day while building real skills.',
        accentBg: 'bg-amber-100',
        accentText: 'text-amber-700',
    },
    {
        iconKey: FaLightbulb,
        title: 'Early Foundation',
        desc: 'We build strong academic and life foundations — reading, writing, values, and confidence — right from the start.',
        accentBg: 'bg-violet-100',
        accentText: 'text-violet-700',
    },
]

export default function Home() {
    return (
        <div className="pt-[65px]">

            {/* ─── HERO SECTION ─────────────────────────────────────── */}
            <section className="hero-gradient relative overflow-hidden min-h-[92vh] flex items-center">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-white/5 blur-3xl pointer-events-none" />
                <div className="absolute bottom-20 left-0 w-80 h-80 rounded-full bg-yellow-300/10 blur-3xl pointer-events-none" />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
                    <div className="max-w-2xl">

                        <div>
                            {/* Admission Badge */}
                            <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-5 py-2 rounded-full font-bold text-sm mb-8 shadow-md">
                                <FaCalendarAlt size={13} />
                                Admission Open &ndash; Session 2026&ndash;27
                            </div>

                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5">
                                The Rising Ekalabya
                                <span className="block text-yellow-400 mt-1">Public School</span>
                            </h1>

                            <p className="text-green-100 text-lg sm:text-xl leading-relaxed mb-4">
                                Quality early education in Dharamgarh. Nurturing young minds from Pre Nursery to Class 1 with care, creativity, and commitment.
                            </p>

                            <div className="flex items-center gap-2 text-green-200 text-sm mb-8">
                                <FaMapMarkerAlt size={13} />
                                <span>Lineman Colony, Dharamgarh (Backside of St. School)</span>
                            </div>

                            {/* Classes badges */}
                            <div className="flex flex-wrap gap-2 mb-10">
                                {['Pre Nursery', 'Nursery', 'LKG', 'UKG', 'Class 1'].map((cls) => (
                                    <span key={cls} className="px-3 py-1.5 bg-white/15 text-white rounded-lg text-sm font-medium border border-white/20">
                                        {cls}
                                    </span>
                                ))}
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button to="/admissions" variant="secondary" size="lg">
                                    Apply for Admission <FaArrowRight size={13} />
                                </Button>
                                <Button to="/contact" variant="outlineLight" size="lg">
                                    <FaPhone size={13} />
                                    Contact Us
                                </Button>
                            </div>

                            {/* Stats row */}
                            <div className="flex flex-wrap gap-10 mt-14 pt-10 border-t border-white/15">
                                {[
                                    { label: 'Classes', value: '5+' },
                                    { label: 'Years of Trust', value: '5+' },
                                    { label: 'Happy Families', value: '200+' },
                                    { label: 'Expert Faculty', value: '10+' },
                                ].map((stat) => (
                                    <div key={stat.label}>
                                        <div className="text-3xl font-bold text-white">{stat.value}</div>
                                        <div className="text-green-300 text-sm mt-0.5">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 80L60 68C120 56 240 32 360 26.7C480 21.3 600 34.7 720 42.7C840 50.7 960 53.3 1080 50.7C1200 48 1320 40 1380 36L1440 32V80H0Z" fill="white" />
                    </svg>
                </div>
            </section>

            {/* ─── INTRO ────────────────────────────────────────────── */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <SectionHeader
                        badge="Welcome to Our School"
                        title="Where Every Child's Journey Begins"
                    />
                    <p className="text-gray-600 text-lg leading-relaxed mb-8">
                        The Rising Ekalabya Public School is a dedicated early education institution in Dharamgarh, committed to
                        providing a loving, stimulating, and safe environment for children aged 2.5 to 7 years. Our holistic
                        approach combines academic excellence with creative exploration, value education, and personal attention.
                    </p>
                    <Button to="/about" variant="outline">
                        Learn More About Us <FaArrowRight size={13} />
                    </Button>
                </div>
            </section>

            {/* ─── HIGHLIGHTS ───────────────────────────────────────── */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader
                        badge="Why Parents Choose Us"
                        title="What Makes Us Special"
                        subtitle="We go beyond textbooks to build confident, curious, and compassionate young learners."
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {highlights.map((item, i) => (
                            <div key={i} className="card-hover bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                                <div className={`w-12 h-12 rounded-xl ${item.accentBg} ${item.accentText} flex items-center justify-center mb-5`}>
                                    <item.iconKey size={22} />
                                </div>
                                <h3 className="text-gray-900 font-bold text-base mb-2">{item.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── CLASSES TEASER ───────────────────────────────────── */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader
                        badge="Enroll Today"
                        title="Classes We Offer"
                        subtitle="Structured, age-appropriate programs for children from 2.5 to 7 years old."
                    />
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                        {classesData.map((cls) => {
                            const Icon = iconMap[cls.iconKey]
                            return (
                                <div key={cls.id} className={`card-hover p-5 rounded-2xl border ${cls.borderColor} ${cls.bgLight} text-center`}>
                                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cls.color} flex items-center justify-center mx-auto mb-3`}>
                                        {Icon && <Icon className="text-white" size={20} />}
                                    </div>
                                    <h3 className="font-bold text-gray-900 text-sm mb-1">{cls.name}</h3>
                                    <p className="text-xs text-gray-500">{cls.ageGroup}</p>
                                </div>
                            )
                        })}
                    </div>
                    <div className="text-center mt-10">
                        <Button to="/classes" variant="primary">
                            View All Classes <FaArrowRight size={13} />
                        </Button>
                    </div>
                </div>
            </section>

            {/* ─── ADMISSION CTA BANNER ─────────────────────────────── */}
            <section className="py-16 hero-gradient">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-block bg-yellow-400 text-gray-900 px-5 py-1.5 rounded-full font-bold text-sm mb-6">
                        Admission Open for Session 2026&ndash;27
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                        Secure Your Child&apos;s Future Today
                    </h2>
                    <p className="text-green-100 text-lg mb-8 max-w-xl mx-auto">
                        Limited seats available across all classes. Give your child the best early education in Dharamgarh.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button to="/admissions" variant="secondary" size="lg">
                            Apply for Admission <FaArrowRight size={14} />
                        </Button>
                        <Button to="/contact" variant="outlineLight" size="lg">
                            Make an Enquiry
                        </Button>
                    </div>
                </div>
            </section>

            {/* ─── EVENTS TEASER ────────────────────────────────────── */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader
                        badge="School Life"
                        title="Events & Activities"
                        subtitle="We believe learning happens everywhere — in the classroom, on the playground, and on the stage."
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {eventsData.slice(0, 4).map((event) => {
                            const Icon = iconMap[event.iconKey]
                            return (
                                <div key={event.id} className={`card-hover bg-white rounded-2xl border ${event.borderColor} p-6 shadow-sm`}>
                                    <div className={`w-11 h-11 rounded-xl ${event.accent} flex items-center justify-center mb-4`}>
                                        {Icon && <Icon className="text-white" size={18} />}
                                    </div>
                                    <h3 className="font-bold text-gray-900 text-base mb-1">{event.title}</h3>
                                    <p className="text-xs text-gray-400 mb-3 font-medium">{event.date}</p>
                                    <p className="text-gray-500 text-sm leading-relaxed">{event.description}</p>
                                </div>
                            )
                        })}
                    </div>
                    <div className="text-center mt-10">
                        <Button to="/events" variant="outline">
                            View All Events <FaArrowRight size={13} />
                        </Button>
                    </div>
                </div>
            </section>

            {/* ─── LEADERSHIP TEASER ────────────────────────────────── */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader
                        badge="Our Leaders"
                        title="Meet Our Leadership"
                        subtitle="Experienced, passionate educators dedicated to shaping your child's future."
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        {leadershipData.map((leader) => (
                            <div key={leader.id} className="card-hover rounded-2xl border border-gray-100 overflow-hidden bg-white shadow-sm">
                                <div className={`h-28 bg-gradient-to-br ${leader.color} flex items-center justify-center`}>
                                    <div className="w-16 h-16 rounded-full bg-white/20 border-2 border-white/30 flex items-center justify-center">
                                        <span className="text-white font-bold text-xl">{leader.initials}</span>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="font-bold text-gray-900 text-base">{leader.name}</h3>
                                    <p className="text-green-700 font-medium text-sm mb-1">{leader.title}</p>
                                    <p className="text-gray-400 text-xs mb-3">{leader.qualification}</p>
                                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">{leader.message}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-10">
                        <Button to="/heads" variant="outline">
                            Meet Our Full Team <FaArrowRight size={13} />
                        </Button>
                    </div>
                </div>
            </section>

            {/* ─── CONTACT CTA ──────────────────────────────────────── */}
            <section className="py-16 bg-gray-900">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                                Have Questions? We Are Here to Help.
                            </h2>
                            <p className="text-gray-400 text-base">
                                Reach out for admission enquiries, school visits, or any information you need.
                            </p>
                            <div className="flex items-center gap-2 mt-4 text-green-400 text-sm">
                                <FaMapMarkerAlt size={13} />
                                <span>Lineman Colony, Dharamgarh (Backside of St. School)</span>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
                            <Button to="/contact" variant="secondary" size="lg">
                                <FaPhone size={14} />
                                Contact Us
                            </Button>
                            <Button to="/admissions" variant="primary" size="lg">
                                Apply Now <FaArrowRight size={14} />
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}
