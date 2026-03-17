import { motion } from 'framer-motion'

const footerLinks = {
    'Quick Links': ['Home', 'About', 'Programs', 'Gallery', 'Contact'],
    'Programs': ['Weight Training', 'Cardio', 'CrossFit', 'Personal Training'],
    'Support': ['FAQs', 'Privacy Policy', 'Terms & Conditions', 'Refund Policy'],
}

const Footer = () => {
    const scrollTo = (id) => {
        const el = document.querySelector(id)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <footer className="relative bg-black border-t border-white/5 overflow-hidden">
            {/* Decorative glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-40 bg-red-900/10 blur-3xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Top section */}
                <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <motion.div
                            className="flex items-center gap-3 mb-6"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                        >
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center text-white font-display font-bold text-xl shadow-[0_0_20px_rgba(255,26,26,0.6)]">
                                AG
                            </div>
                            <div>
                                <div className="font-display text-lg font-bold text-white tracking-widest">ANTI GRAVITY</div>
                                <div className="text-orange-500 text-xs tracking-widest">GYM</div>
                            </div>
                        </motion.div>

                        <p className="text-gray-500 text-sm leading-relaxed mb-6">
                            Where champions are built. Push beyond your limits with our world-class facilities and expert trainers.
                        </p>

                        {/* Social icons */}
                        <div className="flex gap-3">
                            {[
                                { icon: '📘', label: 'Facebook' },
                                { icon: '📸', label: 'Instagram' },
                                { icon: '🐦', label: 'Twitter' },
                                { icon: '▶️', label: 'YouTube' },
                            ].map((social) => (
                                <motion.a
                                    key={social.label}
                                    href="#"
                                    aria-label={social.label}
                                    className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:border-orange-500/40 hover:bg-orange-500/10 flex items-center justify-center text-sm transition-all duration-300"
                                    whileHover={{ scale: 1.15, y: -3 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Footer link columns */}
                    {Object.entries(footerLinks).map(([title, links], colIdx) => (
                        <motion.div
                            key={title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: colIdx * 0.1 }}
                        >
                            <h4 className="font-display font-semibold text-white text-sm tracking-wider uppercase mb-5 relative">
                                {title}
                                <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 rounded-full" />
                            </h4>
                            <ul className="space-y-3 mt-4">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            onClick={(e) => {
                                                e.preventDefault()
                                                const id = link.toLowerCase().replace(' training', '').replace(' ', '')
                                                scrollTo(`#${id === 'home' || id === 'about' || id === 'programs' || id === 'gallery' || id === 'contact' ? id : 'home'}`)
                                            }}
                                            className="text-gray-500 hover:text-orange-400 text-sm transition-colors duration-200 hover:pl-2 inline-block"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Newsletter bar */}
                <motion.div
                    className="py-8 border-t border-white/5 flex flex-col sm:flex-row gap-4 items-center justify-between"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <div>
                        <p className="text-white font-semibold mb-1">Subscribe to our newsletter</p>
                        <p className="text-gray-500 text-sm">Get fitness tips and exclusive offers!</p>
                    </div>
                    <div className="flex gap-3 w-full sm:w-auto">
                        <input
                            id="newsletter-email"
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 sm:w-64 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 text-sm transition-all"
                        />
                        <motion.button
                            id="newsletter-subscribe-btn"
                            className="neon-btn py-3 px-6 text-sm shrink-0"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span>Subscribe</span>
                        </motion.button>
                    </div>
                </motion.div>

                {/* Bottom bar */}
                <div className="py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-gray-600 text-sm">
                        © {new Date().getFullYear()} <span className="text-gray-400">Anti Gravity Gym</span>. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                        <span>Made with</span>
                        <motion.span
                            animate={{ scale: [1, 1.3, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                        >
                            ❤️
                        </motion.span>
                        <span>for fitness lovers</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
