import { useState } from 'react'
import { motion } from 'framer-motion'

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' })
    const [submitted, setSubmitted] = useState(false)

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 4000)
        setFormData({ name: '', email: '', message: '' })
    }

    const contactInfo = [
        {
            icon: '📧',
            label: 'Email Us',
            value: 'abcgym@gmail.com',
            href: 'mailto:abcgym@gmail.com',
        },
        {
            icon: '📱',
            label: 'Call Us',
            value: '+91 987654321',
            href: 'tel:+91987654321',
        },
        {
            icon: '📍',
            label: 'Find Us',
            value: 'Mumbai, Maharashtra, India',
            href: '#',
        },
        {
            icon: '🕐',
            label: 'Opening Hours',
            value: 'Mon–Sat: 5AM – 10PM',
            href: '#',
        },
    ]

    return (
        <section id="contact" className="py-24 px-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0505] to-black" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-900/10 rounded-full blur-3xl" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <span className="text-orange-500 text-sm font-semibold tracking-[0.3em] uppercase mb-3 block">
                        Get In Touch
                    </span>
                    <h2 className="section-title text-white mb-6">
                        Contact <span className="gradient-text">Us</span>
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto mb-8 rounded-full" />
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Have questions? Want to join? We'd love to hear from you.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact info */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <h3 className="font-display text-2xl font-bold text-white mb-8">
                            Reach Us Directly
                        </h3>

                        <div className="space-y-6">
                            {contactInfo.map((info, i) => (
                                <motion.a
                                    key={info.label}
                                    href={info.href}
                                    className="flex items-center gap-5 glass-card p-5 group hover:border-orange-500/40 transition-all duration-300 block"
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1, duration: 0.5 }}
                                    whileHover={{ x: 6 }}
                                >
                                    <motion.div
                                        className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-600/30 to-orange-600/30 border border-red-500/30 flex items-center justify-center text-2xl flex-shrink-0"
                                        whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                                        transition={{ duration: 0.4 }}
                                    >
                                        {info.icon}
                                    </motion.div>
                                    <div>
                                        <div className="text-gray-500 text-xs tracking-wider uppercase mb-1">{info.label}</div>
                                        <div className="text-white font-semibold group-hover:text-orange-400 transition-colors">{info.value}</div>
                                    </div>
                                </motion.a>
                            ))}
                        </div>

                        {/* Social icons */}
                        <div className="mt-8">
                            <p className="text-gray-500 text-sm mb-4 tracking-wider uppercase">Follow Us</p>
                            <div className="flex gap-4">
                                {[
                                    { icon: '📘', label: 'Facebook', color: 'hover:border-blue-500/60' },
                                    { icon: '📸', label: 'Instagram', color: 'hover:border-pink-500/60' },
                                    { icon: '🐦', label: 'Twitter', color: 'hover:border-sky-500/60' },
                                    { icon: '▶️', label: 'YouTube', color: 'hover:border-red-500/60' },
                                ].map((s) => (
                                    <motion.a
                                        key={s.label}
                                        href="#"
                                        aria-label={s.label}
                                        className={`w-11 h-11 rounded-xl glass-card border ${s.color} flex items-center justify-center text-lg transition-all duration-300`}
                                        whileHover={{ scale: 1.15, y: -3 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        {s.icon}
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact form */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="glass-card p-8 border border-white/10 hover:border-red-500/20 transition-all duration-300">
                            <h3 className="font-display text-2xl font-bold text-white mb-6">Send Us a Message</h3>

                            {submitted ? (
                                <motion.div
                                    className="text-center py-12"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                >
                                    <div className="text-5xl mb-4">✅</div>
                                    <h4 className="font-display text-xl text-white mb-2">Message Sent!</h4>
                                    <p className="text-gray-400">We'll get back to you within 24 hours.</p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div>
                                        <label htmlFor="contact-name" className="block text-gray-400 text-sm mb-2 tracking-wider uppercase">
                                            Your Name
                                        </label>
                                        <input
                                            id="contact-name"
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            placeholder="John Doe"
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 focus:bg-orange-500/5 transition-all duration-300"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="contact-email" className="block text-gray-400 text-sm mb-2 tracking-wider uppercase">
                                            Email Address
                                        </label>
                                        <input
                                            id="contact-email"
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            placeholder="john@example.com"
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 focus:bg-orange-500/5 transition-all duration-300"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="contact-message" className="block text-gray-400 text-sm mb-2 tracking-wider uppercase">
                                            Message
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={5}
                                            placeholder="I'm interested in joining Anti Gravity Gym..."
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 focus:bg-orange-500/5 transition-all duration-300 resize-none"
                                        />
                                    </div>

                                    <motion.button
                                        id="contact-submit-btn"
                                        type="submit"
                                        className="neon-btn w-full py-4 font-display tracking-wider text-lg"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <span>Send Message 🚀</span>
                                    </motion.button>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default Contact
