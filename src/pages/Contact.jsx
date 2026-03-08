import { useState } from 'react'
import SectionHeader from '../components/SectionHeader'
import Button from '../components/Button'
import {
    FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock,
    FaArrowRight, FaWhatsapp, FaCheckCircle,
} from 'react-icons/fa'

const contactInfo = [
    {
        Icon: FaMapMarkerAlt,
        title: 'Our Address',
        lines: ['Lineman Colony (Backside of St. School)', 'Dharamgarh, Kalahandi, Odisha – 766015'],
        accentBg: 'bg-green-100',
        accentText: 'text-green-700',
    },
    {
        Icon: FaPhone,
        title: 'Phone Numbers',
        lines: ['+91 XXXXX XXXXX (Principal)', '+91 XXXXX XXXXX (Office)'],
        accentBg: 'bg-blue-100',
        accentText: 'text-blue-700',
    },
    {
        Icon: FaEnvelope,
        title: 'Email',
        lines: ['info@risingekalabya.edu.in', 'admissions@risingekalabya.edu.in'],
        accentBg: 'bg-violet-100',
        accentText: 'text-violet-700',
    },
    {
        Icon: FaClock,
        title: 'Working Hours',
        lines: ['School: Mon–Sat, 8:00 AM – 1:30 PM', 'Office: Mon–Sat, 9:00 AM – 5:00 PM'],
        accentBg: 'bg-amber-100',
        accentText: 'text-amber-700',
    },
]

export default function Contact() {
    const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' })
    const [submitted, setSubmitted] = useState(false)

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
    const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true) }

    return (
        <div className="pt-[65px]">

            {/* Page Header */}
            <section className="hero-gradient py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 bg-white/20 text-white">
                        Get in Touch
                    </span>
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Contact Us</h1>
                    <p className="text-green-100 text-lg max-w-2xl mx-auto">
                        We are here to answer your questions and help you through the admission process. Reach out today.
                    </p>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 60L1440 60L1440 20C1200 50 960 60 720 55C480 50 240 30 0 20V60Z" fill="white" />
                    </svg>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {contactInfo.map((info, i) => (
                            <div key={i} className="card-hover bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                                <div className={`w-12 h-12 rounded-xl ${info.accentBg} ${info.accentText} flex items-center justify-center mb-4`}>
                                    <info.Icon size={20} />
                                </div>
                                <h3 className="font-bold text-gray-900 mb-3 text-sm">{info.title}</h3>
                                {info.lines.map((line, j) => (
                                    <p key={j} className="text-gray-500 text-sm leading-relaxed">{line}</p>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Form + Map */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                        {/* Contact Form */}
                        <div>
                            <SectionHeader badge="Send a Message" title="Write to Us" subtitle="Fill in the form and we will get back to you within 24 hours." align="left" />
                            {submitted ? (
                                <div className="bg-white border border-gray-100 rounded-2xl p-10 text-center shadow-sm">
                                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
                                        <FaCheckCircle className="text-green-600" size={28} />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent Successfully</h3>
                                    <p className="text-gray-500 mb-6 text-sm">Thank you for contacting us. We will reach out to you very soon.</p>
                                    <Button onClick={() => setSubmitted(false)} variant="primary">Send Another Message</Button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-5">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Name *</label>
                                            <input required name="name" value={form.name} onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                                                placeholder="Full name" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number *</label>
                                            <input required name="phone" value={form.phone} onChange={handleChange} type="tel"
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                                                placeholder="+91 XXXXX XXXXX" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                                        <input name="email" value={form.email} onChange={handleChange} type="email"
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                                            placeholder="your@email.com" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject *</label>
                                        <input required name="subject" value={form.subject} onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                                            placeholder="e.g. Admission Enquiry, School Visit, General Query" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
                                        <textarea required name="message" value={form.message} onChange={handleChange} rows={5}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm resize-none"
                                            placeholder="Write your message here..." />
                                    </div>
                                    <Button type="submit" variant="primary" size="lg" className="w-full">
                                        Send Message <FaArrowRight size={13} />
                                    </Button>
                                </form>
                            )}
                        </div>

                        {/* Map + Directions */}
                        <div>
                            <SectionHeader badge="Find Us" title="Visit Our School" subtitle="We are located in Dharamgarh. Come visit us any working day." align="left" />

                            {/* Map Placeholder */}
                            <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm mb-5">
                                <div className="bg-gray-100 h-64 flex flex-col items-center justify-center">
                                    <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center mb-3">
                                        <FaMapMarkerAlt className="text-green-700" size={22} />
                                    </div>
                                    <p className="text-gray-700 font-semibold text-sm">The Rising Ekalabya Public School</p>
                                    <p className="text-gray-400 text-xs mt-1">Lineman Colony, Dharamgarh</p>
                                    <p className="text-xs text-gray-400 mt-4 px-6 text-center">
                                        Replace this block with a Google Maps embed iframe of the school's location.
                                    </p>
                                </div>
                            </div>

                            {/* Directions */}
                            <div className="bg-green-50 rounded-2xl border border-green-100 p-5 mb-4">
                                <h4 className="font-semibold text-gray-900 text-sm mb-3">How to Find Us</h4>
                                <ul className="space-y-1.5 text-sm text-gray-600">
                                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0" /> Located in Lineman Colony, Dharamgarh</li>
                                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0" /> Behind the St. School building</li>
                                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0" /> Easily accessible from the main road</li>
                                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0" /> Kalahandi District, Odisha</li>
                                </ul>
                            </div>

                            {/* WhatsApp CTA */}
                            <a
                                href="https://wa.me/91XXXXXXXXXX"
                                className="flex items-center gap-4 p-5 bg-green-600 hover:bg-green-700 text-white rounded-2xl transition-colors duration-200 shadow-md"
                            >
                                <FaWhatsapp size={26} />
                                <div>
                                    <p className="font-bold text-sm">Chat on WhatsApp</p>
                                    <p className="text-green-100 text-xs">Quick responses for admission enquiries</p>
                                </div>
                            </a>
                        </div>

                    </div>
                </div>
            </section>

        </div>
    )
}
