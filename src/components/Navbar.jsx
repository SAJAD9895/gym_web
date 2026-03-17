import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Offer', href: '#offer' },
    { label: 'Programs', href: '#programs' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
]

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const handleLinkClick = (href) => {
        setMenuOpen(false)
        const el = document.querySelector(href)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <motion.header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? 'bg-black/90 backdrop-blur-md border-b border-red-900/30 py-3'
                    : 'bg-transparent py-5'
                }`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                {/* Logo */}
                <motion.a
                    href="#home"
                    className="flex items-center gap-3 group"
                    onClick={(e) => { e.preventDefault(); handleLinkClick('#home') }}
                    whileHover={{ scale: 1.03 }}
                >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center text-white font-display font-bold text-lg shadow-[0_0_15px_rgba(255,26,26,0.6)]">
                        AG
                    </div>
                    <span className="font-display text-xl font-bold text-white tracking-widest group-hover:gradient-text transition-all">
                        ANTI GRAVITY
                    </span>
                </motion.a>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link, i) => (
                        <motion.a
                            key={link.label}
                            href={link.href}
                            onClick={(e) => { e.preventDefault(); handleLinkClick(link.href) }}
                            className="text-gray-300 hover:text-white text-sm font-medium tracking-wider uppercase transition-colors relative group"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08 }}
                        >
                            {link.label}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 group-hover:w-full transition-all duration-300" />
                        </motion.a>
                    ))}
                    <motion.a
                        href="#offer"
                        onClick={(e) => { e.preventDefault(); handleLinkClick('#offer') }}
                        className="neon-btn text-sm py-2.5 px-6"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        <span>Join Now</span>
                    </motion.a>
                </nav>

                {/* Mobile hamburger */}
                <motion.button
                    className="md:hidden text-white p-2"
                    onClick={() => setMenuOpen(!menuOpen)}
                    whileTap={{ scale: 0.9 }}
                    id="mobile-menu-toggle"
                    aria-label="Toggle Mobile Menu"
                >
                    {menuOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
                </motion.button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        className="md:hidden bg-black/95 backdrop-blur-md border-t border-red-900/30"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="px-6 py-6 flex flex-col gap-4">
                            {navLinks.map((link, i) => (
                                <motion.a
                                    key={link.label}
                                    href={link.href}
                                    onClick={(e) => { e.preventDefault(); handleLinkClick(link.href) }}
                                    className="text-gray-300 hover:text-white text-base font-medium tracking-wider uppercase py-2 border-b border-gray-800"
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: i * 0.07 }}
                                >
                                    {link.label}
                                </motion.a>
                            ))}
                            <motion.a
                                href="#offer"
                                onClick={(e) => { e.preventDefault(); handleLinkClick('#offer') }}
                                className="neon-btn text-center mt-2"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                            >
                                <span>Join Now ₹1599</span>
                            </motion.a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    )
}

export default Navbar
