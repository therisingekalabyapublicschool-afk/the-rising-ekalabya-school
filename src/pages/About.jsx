import SectionHeader from '../components/SectionHeader'
import Button from '../components/Button'
import { FaArrowRight, FaEye, FaBullseye, FaBook, FaHandshake, FaHeart, FaPaintBrush, FaChartLine, FaShieldAlt } from 'react-icons/fa'

const values = [
    { Icon: FaBook, title: 'Excellence in Learning', desc: 'We set high but achievable standards, helping every child realize their full academic potential.', accentBg: 'bg-blue-100', accentText: 'text-blue-700' },
    { Icon: FaHandshake, title: 'Discipline & Respect', desc: 'We teach children to respect themselves, their peers, and their elders through consistent, caring guidance.', accentBg: 'bg-green-100', accentText: 'text-green-700' },
    { Icon: FaHeart, title: 'Compassion & Care', desc: 'Every child is treated with warmth, empathy, and unconditional encouragement in our school community.', accentBg: 'bg-rose-100', accentText: 'text-rose-700' },
    { Icon: FaPaintBrush, title: 'Creativity', desc: 'Art, music, storytelling, and play are essential parts of our curriculum that spark imagination.', accentBg: 'bg-amber-100', accentText: 'text-amber-700' },
    { Icon: FaChartLine, title: 'Growth Mindset', desc: 'We foster resilience, curiosity, and a love of learning that goes far beyond the classroom.', accentBg: 'bg-violet-100', accentText: 'text-violet-700' },
    { Icon: FaShieldAlt, title: 'Safety & Trust', desc: 'Parents can be confident their child is in a safe, monitored, and supportive environment every day.', accentBg: 'bg-teal-100', accentText: 'text-teal-700' },
]

export default function About() {
    return (
        <div className="pt-[65px]">

            {/* Page Header */}
            <section className="hero-gradient py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 bg-white/20 text-white">
                        About Us
                    </span>
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Our Story & Purpose</h1>
                    <p className="text-green-100 text-lg max-w-2xl mx-auto">
                        A school built on love, learning, and a vision for every child's bright future.
                    </p>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 60L1440 60L1440 20C1200 50 960 60 720 55C480 50 240 30 0 20V60Z" fill="white" />
                    </svg>
                </div>
            </section>

            {/* School Introduction */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <SectionHeader
                                badge="Who We Are"
                                title="About The Rising Ekalabya Public School"
                                align="left"
                            />
                            <p className="text-gray-600 leading-relaxed mb-5">
                                The Rising Ekalabya Public School, located in Lineman Colony, Dharamgarh, was established
                                with a passionate commitment to making quality early childhood education accessible to every
                                family in our community. We serve children from Pre Nursery through Class 1.
                            </p>
                            <p className="text-gray-600 leading-relaxed mb-5">
                                Our school is named in honor of Ekalabya — the legendary self-taught archer from Indian mythology,
                                who represents dedication, courage, and the relentless pursuit of excellence. These values are at
                                the heart of everything we do.
                            </p>
                            <p className="text-gray-600 leading-relaxed mb-8">
                                With a team of dedicated teachers, a child-safe campus, and a curriculum that balances structured
                                learning with creative exploration, we are proud to be Dharamgarh's most trusted name in early education.
                            </p>
                            <Button to="/admissions" variant="primary">
                                Apply for Admission <FaArrowRight size={13} />
                            </Button>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { label: 'Founded', value: '2020', accentBg: 'bg-green-100', accentText: 'text-green-700', Icon: FaBook },
                                { label: 'Students', value: '200+', accentBg: 'bg-blue-100', accentText: 'text-blue-700', Icon: FaHeart },
                                { label: 'Teachers', value: '10+', accentBg: 'bg-amber-100', accentText: 'text-amber-700', Icon: FaHandshake },
                                { label: 'Classes', value: '5', accentBg: 'bg-violet-100', accentText: 'text-violet-700', Icon: FaChartLine },
                            ].map((stat) => (
                                <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-6 text-center card-hover shadow-sm">
                                    <div className={`w-12 h-12 rounded-xl ${stat.accentBg} ${stat.accentText} flex items-center justify-center mx-auto mb-3`}>
                                        <stat.Icon size={20} />
                                    </div>
                                    <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                                    <div className="text-gray-500 text-sm">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader
                        badge="Our Direction"
                        title="Vision & Mission"
                        subtitle="Guided by a clear purpose that shapes every decision we make."
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white rounded-2xl border border-green-100 p-8 shadow-sm card-hover">
                            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center mb-5">
                                <FaEye className="text-green-700" size={20} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Our Vision</h3>
                            <p className="text-gray-600 leading-relaxed mb-5">
                                To be Dharamgarh's most trusted and respected institution for early childhood education,
                                where every child discovers their unique potential, grows with confidence, and develops
                                the values that will guide them throughout their lives.
                            </p>
                            <div className="pt-5 border-t border-gray-100">
                                <p className="text-green-700 font-medium italic text-sm">
                                    "Every child is a rising star — we just help them shine."
                                </p>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl border border-blue-100 p-8 shadow-sm card-hover">
                            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-5">
                                <FaBullseye className="text-blue-700" size={20} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
                            <p className="text-gray-600 leading-relaxed mb-5">
                                To provide a safe, nurturing, and stimulating environment where young children receive
                                personalized attention, engaging activity-based learning, and a strong academic foundation.
                                We partner with families to raise curious, compassionate, and capable learners.
                            </p>
                            <div className="pt-5 border-t border-gray-100">
                                <p className="text-blue-700 font-medium italic text-sm">
                                    "Educating minds, nurturing hearts, building futures."
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader
                        badge="What We Stand For"
                        title="Our Core Values"
                        subtitle="These principles guide every interaction, activity, and decision at our school."
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {values.map((v, i) => (
                            <div key={i} className="card-hover p-7 rounded-2xl border border-gray-100 bg-white shadow-sm flex gap-5">
                                <div className={`w-12 h-12 rounded-xl ${v.accentBg} ${v.accentText} flex items-center justify-center flex-shrink-0`}>
                                    <v.Icon size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-base mb-2">{v.title}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    )
}
