import { useState } from 'react'
import SectionHeader from '../components/SectionHeader'
import Button from '../components/Button'
import {
    FaCheckCircle, FaArrowRight, FaExclamationTriangle, FaFileAlt,
} from 'react-icons/fa'

const steps = [
    { step: '01', title: 'Submit Enquiry', desc: 'Contact us by phone, visit our office, or fill out the online inquiry form on this page.' },
    { step: '02', title: 'Schedule a School Visit', desc: 'Visit our campus at a scheduled time to meet our staff, see classrooms, and understand our program.' },
    { step: '03', title: 'Fill Admission Form', desc: 'Complete the official admission form available at the school office.' },
    { step: '04', title: 'Submit Documents', desc: 'Submit all required documents along with the admission form and registration fee.' },
    { step: '05', title: 'Admission Confirmed', desc: "Receive your child's admission confirmation letter. Welcome to The Rising Ekalabya family!" },
]

const documents = [
    'Birth Certificate (Original + Photocopy)',
    'Aadhaar Card of Child (Photocopy)',
    'Aadhaar Card of Parents (Photocopy)',
    '4 Recent Passport-Size Photographs of the Child',
    'Previous School Transfer Certificate (if applicable)',
    'Medical or Vaccination Record',
    'Address Proof (Electricity Bill or Ration Card)',
]

const classes = [
    { name: 'Pre Nursery', age: '2.5 – 3.5 Years' },
    { name: 'Nursery', age: '3.5 – 4.5 Years' },
    { name: 'LKG', age: '4.5 – 5.5 Years' },
    { name: 'UKG', age: '5.5 – 6.5 Years' },
    { name: 'Class 1', age: '6 – 7 Years' },
]

export default function Admissions() {
    const [form, setForm] = useState({ parentName: '', childName: '', childAge: '', classApplied: '', phone: '', email: '', message: '' })
    const [submitted, setSubmitted] = useState(false)

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
    const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true) }

    return (
        <div className="pt-[65px]">

            {/* Page Header */}
            <section className="hero-gradient py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-block bg-yellow-400 text-gray-900 px-5 py-1.5 rounded-full font-bold text-sm mb-5">
                        Admission Open &ndash; Session 2026&ndash;27
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Apply for Admission</h1>
                    <p className="text-green-100 text-lg max-w-2xl mx-auto">
                        Secure your child's place at The Rising Ekalabya Public School today. Limited seats available.
                    </p>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 60L1440 60L1440 20C1200 50 960 60 720 55C480 50 240 30 0 20V60Z" fill="white" />
                    </svg>
                </div>
            </section>

            {/* Limited Seats Notice */}
            <section className="py-5 bg-amber-50 border-b border-amber-200">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3 justify-center text-amber-800">
                        <FaExclamationTriangle className="flex-shrink-0 text-amber-600" size={15} />
                        <p className="font-semibold text-sm">
                            Limited seats available for Session 2026&ndash;27. Early admission is strongly encouraged.
                        </p>
                    </div>
                </div>
            </section>

            {/* Classes Available */}
            <section className="py-16 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader badge="Open for Enrollment" title="Classes Available" />
                    <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-green-700 text-white">
                                    <th className="px-6 py-4 text-left font-semibold text-sm">Class</th>
                                    <th className="px-6 py-4 text-left font-semibold text-sm">Age Group</th>
                                    <th className="px-6 py-4 text-center font-semibold text-sm">Seat Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {classes.map((cls, i) => (
                                    <tr key={cls.name} className={`border-b border-gray-100 ${i % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-green-50 transition-colors`}>
                                        <td className="px-6 py-4 font-semibold text-gray-900 text-sm">{cls.name}</td>
                                        <td className="px-6 py-4 text-gray-600 text-sm">{cls.age}</td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="inline-block px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-semibold">
                                                Limited
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Admission Process */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader badge="How to Apply" title="Admission Process" subtitle="Follow these simple steps to enroll your child." />
                    <div className="space-y-5">
                        {steps.map((s, i) => (
                            <div key={i} className="flex gap-5 items-start">
                                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-green-700 text-white flex items-center justify-center font-bold text-sm shadow-md z-10">
                                    {s.step}
                                </div>
                                <div className="flex-grow bg-white rounded-2xl border border-gray-100 p-5 shadow-sm card-hover">
                                    <h3 className="font-bold text-gray-900 text-base mb-1">{s.title}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Documents Required */}
            <section className="py-16 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader badge="Be Prepared" title="Documents Required" subtitle="Please keep these documents ready before submitting your admission form." />
                    <div className="bg-green-50 border border-green-100 rounded-2xl p-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {documents.map((doc, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <FaCheckCircle className="text-green-600 mt-0.5 flex-shrink-0" size={15} />
                                    <span className="text-gray-700 text-sm">{doc}</span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-6 pt-5 border-t border-green-200 flex items-start gap-3">
                            <FaFileAlt className="text-amber-600 mt-0.5 flex-shrink-0" size={14} />
                            <p className="text-sm text-gray-600">
                                <strong className="text-gray-800">Note:</strong> All photocopies must be self-attested.
                                Original documents must be presented at the time of verification. Office hours: Mon–Sat, 9:00 AM – 5:00 PM.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Inquiry Form */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader badge="Get in Touch" title="Admission Enquiry Form" subtitle="Fill in the details below and we will contact you within 24 hours." />

                    {submitted ? (
                        <div className="bg-white border border-green-200 rounded-2xl p-10 text-center shadow-sm">
                            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
                                <FaCheckCircle className="text-green-600" size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Enquiry Submitted Successfully</h3>
                            <p className="text-gray-500 mb-6 text-sm">
                                Thank you for your interest. Our team will contact you within 24 hours to discuss admission details.
                            </p>
                            <Button onClick={() => setSubmitted(false)} variant="primary">Submit Another Enquiry</Button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Parent / Guardian Name *</label>
                                    <input required name="parentName" value={form.parentName} onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                                        placeholder="Your full name" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Child's Name *</label>
                                    <input required name="childName" value={form.childName} onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                                        placeholder="Child's full name" />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Child's Age *</label>
                                    <input required name="childAge" value={form.childAge} onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                                        placeholder="e.g. 4 years 2 months" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Class Applying For *</label>
                                    <select required name="classApplied" value={form.classApplied} onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm bg-white">
                                        <option value="">Select class</option>
                                        {classes.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number *</label>
                                    <input required name="phone" value={form.phone} onChange={handleChange} type="tel"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                                        placeholder="+91 XXXXX XXXXX" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                                    <input name="email" value={form.email} onChange={handleChange} type="email"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                                        placeholder="your@email.com" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Additional Message</label>
                                <textarea name="message" value={form.message} onChange={handleChange} rows={4}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm resize-none"
                                    placeholder="Any questions or information you would like to share..." />
                            </div>
                            <Button type="submit" variant="primary" size="lg" className="w-full">
                                Submit Enquiry <FaArrowRight size={14} />
                            </Button>
                            <p className="text-xs text-gray-400 text-center">We respect your privacy. Your information will only be used for admission purposes.</p>
                        </form>
                    )}
                </div>
            </section>

        </div>
    )
}
