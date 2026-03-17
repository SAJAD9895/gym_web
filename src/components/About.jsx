import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import strengthImg from '../assets/strength_training.png'
import coachingImg from '../assets/personal_coaching.png'
import cardioImg from '../assets/cardio_programs.png'

const features = [
    {
        img: strengthImg,
        title: 'Strength Training',
        desc: 'Build raw power and muscle mass with our professional-grade barbell platforms, squat racks, and free weights guided by expert coaches.',
        icon: '🏋️',
        color: 'from-red-900/40 to-red-800/10',
        border: 'border-red-500/20 hover:border-red-500/60',
    },
    {
        img: coachingImg,
        title: 'Personal Coaching',
        desc: 'Get a customized fitness plan tailored to your goals with 1-on-1 attention from our certified personal trainers.',
        icon: '🎯',
        color: 'from-orange-900/40 to-orange-800/10',
        border: 'border-orange-500/20 hover:border-orange-500/60',
    },
    {
        img: cardioImg,
        title: 'Cardio Programs',
        desc: 'Burn fat and boost endurance with our advanced cardio zone featuring treadmills, bikes, and HIIT circuits.',
        icon: '🔥',
        color: 'from-yellow-900/40 to-yellow-800/10',
        border: 'border-yellow-500/20 hover:border-yellow-500/60',
    },
]

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.2,
        },
    },
}

const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

const About = () => {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section id="about" className="py-24 px-4 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0d0505] to-black" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-red-900/10 rounded-full blur-3xl" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <span className="text-orange-500 text-sm font-semibold tracking-[0.3em] uppercase mb-3 block">Who We Are</span>
                    <h2 className="section-title text-white mb-6">
                        About <span className="gradient-text">Anti Gravity</span>
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto mb-8 rounded-full" />
                    <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
                        <span className="text-white font-semibold">Anti Gravity Gym</span> helps you transform your body and mind with
                        professional trainers, modern equipment, and powerful training programs.
                        We believe every rep counts. Every set matters. Every drop of sweat brings you closer to greatness.
                    </p>
                </motion.div>

                {/* Feature cards */}
                <motion.div
                    ref={ref}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    {features.map((feature) => (
                        <motion.div
                            key={feature.title}
                            className={`glass-card ${feature.border} bg-gradient-to-b ${feature.color} overflow-hidden group cursor-pointer transition-all duration-500`}
                            variants={cardVariants}
                            whileHover={{ y: -8, scale: 1.02 }}
                        >
                            {/* Card image */}
                            <div className="relative h-52 overflow-hidden">
                                <img
                                    src={feature.img}
                                    alt={feature.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />
                                <div className="absolute top-4 right-4 text-3xl">{feature.icon}</div>
                            </div>

                            {/* Card content */}
                            <div className="p-6">
                                <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:gradient-text transition-all">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                                    {feature.desc}
                                </p>
                                <div className="mt-5 flex items-center gap-2 text-orange-400 text-sm font-semibold group-hover:gap-4 transition-all">
                                    <span>Learn more</span>
                                    <span>→</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}

export default About
