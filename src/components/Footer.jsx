import { Link } from 'react-router-dom'
import {
    FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock,
    FaFacebook, FaInstagram, FaWhatsapp, FaYoutube,
} from 'react-icons/fa'

const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Classes Offered', path: '/classes' },
    { name: 'Our Leadership', path: '/heads' },
    { name: 'Events & Activities', path: '/events' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Contact Us', path: '/contact' },
]

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300">
            {/* Gradient top border */}
            <div className="h-1 bg-gradient-to-r from-green-600 via-yellow-400 to-red-600" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

                    {/* School Info */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center shadow">
                                <span className="text-white font-bold text-sm">RE</span>
                            </div>
                            <div>
                                <div className="text-white font-bold text-sm leading-tight">The Rising Ekalabya</div>
                                <div className="text-xs text-gray-400">Public School</div>
                            </div>
                        </div>
                        <p className="text-sm text-gray-400 leading-relaxed mb-5">
                            Nurturing young minds with quality early education in Dharamgarh. Building bright futures since 2020.
                        </p>
                        {/* Social Icons */}
                        <div className="flex items-center gap-3">
                            <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-colors duration-200">
                                <FaFacebook size={16} />
                            </a>
                            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-pink-600 flex items-center justify-center transition-colors duration-200">
                                <FaInstagram size={16} />
                            </a>
                            <a href="#" aria-label="WhatsApp" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-green-600 flex items-center justify-center transition-colors duration-200">
                                <FaWhatsapp size={16} />
                            </a>
                            <a href="#" aria-label="YouTube" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-red-600 flex items-center justify-center transition-colors duration-200">
                                <FaYoutube size={16} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold text-base mb-4 border-b border-gray-700 pb-2">Quick Links</h3>
                        <ul className="space-y-2">
                            {quickLinks.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-sm text-gray-400 hover:text-green-400 transition-colors duration-200 flex items-center gap-2"
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Classes */}
                    <div>
                        <h3 className="text-white font-semibold text-base mb-4 border-b border-gray-700 pb-2">Classes Offered</h3>
                        <ul className="space-y-2">
                            {['Pre Nursery (2.5–3.5 Yrs)', 'Nursery (3.5–4.5 Yrs)', 'LKG (4.5–5.5 Yrs)', 'UKG (5.5–6.5 Yrs)', 'Class 1 (6–7 Yrs)'].map((cls) => (
                                <li key={cls} className="flex items-center gap-2 text-sm text-gray-400">
                                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 flex-shrink-0" />
                                    {cls}
                                </li>
                            ))}
                        </ul>
                        <div className="mt-5 p-3 bg-green-900/40 rounded-lg border border-green-800">
                            <p className="text-green-400 font-semibold text-sm">Admission Open</p>
                            <p className="text-gray-300 text-xs mt-1">Session 2026–27 | Limited Seats</p>
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-semibold text-base mb-4 border-b border-gray-700 pb-2">Contact Us</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3 text-sm text-gray-400">
                                <FaMapMarkerAlt className="mt-0.5 text-green-400 flex-shrink-0" />
                                <span>Lineman Colony (Backside of St. School), Dharamgarh, Odisha</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-gray-400">
                                <FaPhone className="text-green-400 flex-shrink-0" />
                                <span>+91 XXXXX XXXXX</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-gray-400">
                                <FaEnvelope className="text-green-400 flex-shrink-0" />
                                <span>info@risingekalabya.edu.in</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-gray-400">
                                <FaClock className="mt-0.5 text-green-400 flex-shrink-0" />
                                <span>Mon–Sat: 8:00 AM – 1:30 PM<br />Office: 9:00 AM – 5:00 PM</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-gray-800 py-5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
                    <p>© 2025 The Rising Ekalabya Public School, Dharamgarh. All Rights Reserved.</p>
                    <p>Admission Open for Session 2026–27 | Limited Seats Available</p>
                </div>
            </div>
        </footer>
    )
}
