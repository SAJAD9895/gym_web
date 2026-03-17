import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const calculateTimeLeft = () => {
    const endDate = new Date()
    endDate.setDate(endDate.getDate() + 7)
    endDate.setHours(0, 0, 0, 0)

    const diff = endDate - new Date()
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }

    return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
    }
}

const CountdownUnit = ({ value, label }) => (
    <div className="flex flex-col items-center">
        <motion.div
            className="countdown-digit w-16 sm:w-20 h-16 sm:h-20 flex items-center justify-center"
            key={value}
            animate={{ scale: [1.1, 1] }}
            transition={{ duration: 0.3 }}
        >
            <span className="font-display text-3xl sm:text-4xl font-bold gradient-text">
                {String(value).padStart(2, '0')}
            </span>
        </motion.div>
        <span className="text-gray-500 text-xs tracking-widest uppercase mt-2">{label}</span>
    </div>
)

const Offer = () => {
    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft())

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft())
        }, 1000)
        return () => clearInterval(timer)
    }, [])

    const handleJoin = () => {
        const contact = document.querySelector('#contact')
        if (contact) contact.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section id="offer" className="py-24 px-4 relative overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-[#1a0505]/80 to-black" />
            <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
                style={{
                    background: 'radial-gradient(circle, rgba(255,26,26,0.12) 0%, transparent 70%)',
                }}
                animate={{ scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 4, repeat: Infinity }}
            />

            <div className="max-w-4xl mx-auto relative z-10 text-center">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="inline-block mb-6"
                >
                    <span className="text-5xl">🔥</span>
                </motion.div>

                <motion.h2
                    className="section-title text-white mb-4"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    Limited <span className="gradient-text">Time Offer</span>
                </motion.h2>

                <motion.p
                    className="text-gray-300 text-lg mb-12 max-w-2xl mx-auto"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                >
                    Join Anti Gravity Gym this month and start your fitness journey today.
                    Don't miss this exclusive limited-time deal!
                </motion.p>

                {/* Offer ends in */}
                <motion.p
                    className="text-gray-400 text-sm tracking-widest uppercase mb-6"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    Offer Ends In:
                </motion.p>

                {/* Countdown */}
                <motion.div
                    className="flex justify-center items-center gap-4 sm:gap-8 mb-12"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                >
                    <CountdownUnit value={timeLeft.days} label="Days" />
                    <span className="font-display text-3xl gradient-text font-bold mb-6">:</span>
                    <CountdownUnit value={timeLeft.hours} label="Hours" />
                    <span className="font-display text-3xl gradient-text font-bold mb-6">:</span>
                    <CountdownUnit value={timeLeft.minutes} label="Minutes" />
                    <span className="font-display text-3xl gradient-text font-bold mb-6">:</span>
                    <CountdownUnit value={timeLeft.seconds} label="Seconds" />
                </motion.div>

                {/* Price box */}
                <motion.div
                    className="inline-block relative mb-10"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    animate={{ boxShadow: ['0 0 30px rgba(255,26,26,0.3)', '0 0 60px rgba(255,107,0,0.5)', '0 0 30px rgba(255,26,26,0.3)'] }}
                >
                    <div className="glass-card px-12 py-8 border border-red-500/40 animate-glow-pulse">
                        <div className="text-gray-400 text-sm line-through mb-1">Regular: ₹4999/month</div>
                        <div className="font-display text-6xl sm:text-7xl font-bold gradient-text">₹1599</div>
                        <div className="text-gray-300 text-sm mt-2 tracking-wider">/ month — Full Access</div>

                        {/* Features included */}
                        <div className="mt-6 flex flex-col gap-2 text-left">
                            {['Unlimited Gym Access', 'Personal Trainer Session', 'Diet Consultation', 'Locker & Shower'].map((item) => (
                                <div key={item} className="flex items-center gap-2 text-gray-300 text-sm">
                                    <span className="text-orange-500">✓</span> {item}
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                >
                    <motion.button
                        id="offer-join-btn"
                        className="neon-btn text-xl px-14 py-5 font-display tracking-wider"
                        onClick={handleJoin}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <span>🚀 CLAIM THIS OFFER NOW</span>
                    </motion.button>
                    <p className="text-gray-600 text-sm mt-4">* Offer valid till end of month. T&C apply.</p>
                </motion.div>
            </div>
        </section>
    )
}

export default Offer
