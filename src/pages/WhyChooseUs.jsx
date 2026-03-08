import SectionHeader from '../components/SectionHeader'
import Button from '../components/Button'
import { FaArrowRight, FaTrophy, FaSmile, FaRulerCombined, FaUserCheck, FaBrain, FaShieldAlt, FaUsers, FaGraduationCap } from 'react-icons/fa'

const reasons = [
    { Icon: FaTrophy, title: 'Strong Early Education Foundation', desc: 'Our curriculum is crafted by early education specialists to ensure children develop a rock-solid academic base in language, numeracy, and critical thinking from day one.', accentBg: 'bg-amber-100', accentText: 'text-amber-700' },
    { Icon: FaSmile, title: 'Child-Friendly Environment', desc: 'Our school is physically and emotionally designed for young children — bright spaces, age-appropriate furniture, gentle routines, and teachers who truly care.', accentBg: 'bg-pink-100', accentText: 'text-pink-700' },
    { Icon: FaRulerCombined, title: 'Discipline & Strong Values', desc: 'We cultivate respect, honesty, kindness, and self-discipline in children from the very beginning — qualities that shape who they become as adults.', accentBg: 'bg-blue-100', accentText: 'text-blue-700' },
    { Icon: FaUserCheck, title: 'Personal Attention to Every Child', desc: 'With small class sizes and a high teacher-student ratio, no child is left behind. Every child gets the individual attention they need to thrive.', accentBg: 'bg-violet-100', accentText: 'text-violet-700' },
    { Icon: FaBrain, title: 'Activity-Based, Joyful Learning', desc: 'We replace rote learning with hands-on activities, stories, art, and discovery — making every school day an engaging adventure that children look forward to.', accentBg: 'bg-green-100', accentText: 'text-green-700' },
    { Icon: FaShieldAlt, title: 'Safe & Supportive Atmosphere', desc: 'Parents can feel completely at ease knowing their child is in a safe, supervised, and emotionally nurturing environment every single day.', accentBg: 'bg-teal-100', accentText: 'text-teal-700' },
    { Icon: FaUsers, title: 'Strong Parent-School Partnership', desc: "We believe education is a team effort. Through PTMs and open-door policies, we keep parents closely involved in their child's educational journey.", accentBg: 'bg-indigo-100', accentText: 'text-indigo-700' },
    { Icon: FaGraduationCap, title: 'Experienced & Passionate Teachers', desc: 'Our educators bring not just qualifications, but genuine passion for nurturing young minds. They are trained, caring professionals who see teaching as a calling.', accentBg: 'bg-rose-100', accentText: 'text-rose-700' },
]

const testimonials = [
    { quote: 'My daughter was shy before joining TREPS. In just a few months, she became so confident and happy. The teachers are truly wonderful.', name: 'Priya Nayak', child: 'Mother of Nursery student' },
    { quote: "I am very impressed by the school's approach. They treat every child with care and give personal attention. Highly recommended for Dharamgarh parents.", name: 'Ramesh Sahu', child: 'Father of LKG student' },
    { quote: 'The school keeps parents informed about everything. We always know what our child is learning and how they are doing. The transparency is reassuring.', name: 'Sunita Meher', child: 'Mother of UKG student' },
]

export default function WhyChooseUs() {
    return (
        <div className="pt-[65px]">

            {/* Page Header */}
            <section className="hero-gradient py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 bg-white/20 text-white">
                        The TREPS Advantage
                    </span>
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Why Choose Us?</h1>
                    <p className="text-green-100 text-lg max-w-2xl mx-auto">
                        Discover why hundreds of Dharamgarh families trust The Rising Ekalabya Public School for their child's education.
                    </p>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 60L1440 60L1440 20C1200 50 960 60 720 55C480 50 240 30 0 20V60Z" fill="white" />
                    </svg>
                </div>
            </section>

            {/* Reasons */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader badge="8 Great Reasons" title="Why Parents Choose TREPS" subtitle="We are not just a school — we are a community committed to your child's growth." />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {reasons.map((r, i) => (
                            <div key={i} className="card-hover bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                                <div className={`w-12 h-12 rounded-xl ${r.accentBg} ${r.accentText} flex items-center justify-center mb-4`}>
                                    <r.Icon size={20} />
                                </div>
                                <h3 className="font-bold text-gray-900 text-sm mb-2">{r.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{r.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader badge="Parent Voices" title="What Parents Say About Us" subtitle="Nothing speaks louder than the words of families who have trusted us with their children." />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        {testimonials.map((t, i) => (
                            <div key={i} className="card-hover bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                                <div className="w-8 h-1 bg-green-600 rounded-full mb-5" />
                                <p className="text-gray-600 text-sm leading-relaxed italic mb-6">"{t.quote}"</p>
                                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold text-sm">
                                        {t.name[0]}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                                        <p className="text-gray-400 text-xs">{t.child}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 hero-gradient">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">Give Your Child the Best Start</h2>
                    <p className="text-green-100 text-lg mb-8">Join The Rising Ekalabya Public School family today. Admission open for 2026&ndash;27.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button to="/admissions" variant="secondary" size="lg">
                            Apply for Admission <FaArrowRight size={14} />
                        </Button>
                        <Button to="/contact" variant="outlineLight" size="lg">
                            Book a School Visit
                        </Button>
                    </div>
                </div>
            </section>

        </div>
    )
}
