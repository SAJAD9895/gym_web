import { motion } from 'framer-motion'
import heroGym from '../assets/hero_gym.png'
import FloatingImages from './FloatingImages'

const Hero = () => {
    const handleJoinNow = () => {
        const offerSection = document.querySelector('#offer')
        if (offerSection) offerSection.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section id="home" className="relative w-full h-screen flex items-center justify-center overflow-hidden">
            {/* Background image with slow zoom */}
            <motion.div
                className="absolute inset-0 z-0"
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 8, ease: 'easeOut' }}
            >
                <img
                    src={heroGym}
                    alt="Anti Gravity Gym Interior"
                    className="w-full h-full object-cover"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/90" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
            </motion.div>

            <FloatingImages />

            {/* Animated particles */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 rounded-full bg-orange-500/40"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [-20, 20, -20],
                            opacity: [0.2, 0.8, 0.2],
                            scale: [1, 1.5, 1],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 4,
                            repeat: Infinity,
                            delay: Math.random() * 3,
                        }}
                    />
                ))}
            </div>

            {/* Hero content */}
            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                {/* Special offer banner */}
                <motion.div
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-red-600/30 to-orange-600/30 border border-red-500/50 backdrop-blur-sm mb-8"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                >
                    <span className="animate-pulse text-orange-400">🔥</span>
                    <span className="text-orange-300 font-semibold text-sm tracking-wider uppercase">
                        This Month Special Offer — Only <span className="text-white font-bold">₹1599</span>
                    </span>
                    <span className="animate-pulse text-orange-400">🔥</span>
                </motion.div>

                {/* Main title */}
                <motion.h1
                    className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-white leading-none mb-4"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <span className="block">ANTI</span>
                    <span className="block gradient-text neon-text">GRAVITY</span>
                    <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl mt-2">GYM</span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    className="text-xl sm:text-2xl md:text-3xl text-gray-300 font-light tracking-widest uppercase mt-6 mb-10"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    Push Beyond Your Limits
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                >
                    <motion.button
                        id="hero-join-now-btn"
                        className="neon-btn text-lg px-10 py-4 font-display tracking-wider"
                        onClick={handleJoinNow}
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <span>JOIN NOW — ₹1599</span>
                    </motion.button>

                    <motion.button
                        id="hero-learn-more-btn"
                        className="px-10 py-4 rounded-full border-2 border-white/30 text-white font-semibold tracking-wider text-lg backdrop-blur-sm hover:border-orange-500 hover:text-orange-400 transition-all duration-300"
                        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Explore Programs
                    </motion.button>
                </motion.div>

                {/* Stats */}
                <motion.div
                    className="flex justify-center gap-12 mt-14"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.2 }}
                >
                    {[
                        { value: '500+', label: 'Members' },
                        { value: '10+', label: 'Trainers' },
                        { value: '5★', label: 'Rating' },
                    ].map((stat) => (
                        <div key={stat.label} className="text-center">
                            <div className="font-display text-3xl font-bold gradient-text">{stat.value}</div>
                            <div className="text-gray-400 text-xs tracking-widest uppercase mt-1">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
            >
                <span className="text-gray-400 text-xs tracking-widest uppercase">Scroll Down</span>
                <motion.div
                    className="w-6 h-10 rounded-full border-2 border-gray-600 flex justify-center pt-2"
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    <motion.div
                        className="w-1 h-2 rounded-full bg-gradient-to-b from-red-500 to-orange-500"
                        animate={{ opacity: [1, 0.3, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    />
                </motion.div>
            </motion.div>
        </section>
    )
}

export default Hero
