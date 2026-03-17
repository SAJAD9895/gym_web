import { motion } from 'framer-motion'
import weightImg from '../assets/weight_training.png'
import cardioImg from '../assets/cardio_programs.png'
import crossfitImg from '../assets/crossfit_training.png'
import personalImg from '../assets/personal_training.png'

const programs = [
    {
        img: weightImg,
        title: 'Weight Training',
        desc: 'Build strength and muscle with structured weight training programs designed for all fitness levels.',
        tags: ['Beginners', 'Advanced', 'Powerlifting'],
        gradient: 'from-red-900 to-black',
        iconBg: 'bg-red-500/20 text-red-400',
        icon: '🏋️‍♂️',
    },
    {
        img: cardioImg,
        title: 'Cardio Training',
        desc: 'Maximize fat loss and cardiovascular fitness with our intensive cardio and HIIT programs.',
        tags: ['Fat Loss', 'Endurance', 'HIIT'],
        gradient: 'from-orange-900 to-black',
        iconBg: 'bg-orange-500/20 text-orange-400',
        icon: '🏃‍♀️',
    },
    {
        img: crossfitImg,
        title: 'CrossFit',
        desc: 'Challenge your limits with high-intensity functional movements that build total-body fitness.',
        tags: ['Functional', 'Competitive', 'Group'],
        gradient: 'from-yellow-900 to-black',
        iconBg: 'bg-yellow-500/20 text-yellow-400',
        icon: '⚡',
    },
    {
        img: personalImg,
        title: 'Personal Training',
        desc: 'Get 1-on-1 coaching from expert trainers with custom programs tailored to your specific goals.',
        tags: ['Custom Plan', '1-on-1', 'Goal-Based'],
        gradient: 'from-rose-900 to-black',
        iconBg: 'bg-rose-500/20 text-rose-400',
        icon: '🎯',
    },
]

const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, delay: i * 0.15, ease: 'easeOut' },
    }),
}

const Programs = () => {
    return (
        <section id="programs" className="py-24 px-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-black" />

            {/* Decorative elements */}
            <div className="absolute top-20 right-0 w-72 h-72 bg-orange-900/10 rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-0 w-72 h-72 bg-red-900/10 rounded-full blur-3xl" />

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
                        Train Hard
                    </span>
                    <h2 className="section-title text-white mb-6">
                        Our <span className="gradient-text">Programs</span>
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto mb-8 rounded-full" />
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Choose from our expertly designed training programs and start your transformation today.
                    </p>
                </motion.div>

                {/* Program cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {programs.map((program, i) => (
                        <motion.div
                            key={program.title}
                            className="relative group rounded-2xl overflow-hidden cursor-pointer"
                            custom={i}
                            variants={cardVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.04, y: -6 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        >
                            {/* Background image */}
                            <div className="relative h-72 overflow-hidden">
                                <img
                                    src={program.img}
                                    alt={program.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-115"
                                />
                                <div className={`absolute inset-0 bg-gradient-to-t ${program.gradient} opacity-80`} />
                            </div>

                            {/* Content overlay */}
                            <div className="absolute inset-0 p-6 flex flex-col justify-end">
                                {/* Icon */}
                                <div className={`w-10 h-10 rounded-xl ${program.iconBg} flex items-center justify-center text-xl mb-3 backdrop-blur-sm`}>
                                    {program.icon}
                                </div>

                                {/* Title */}
                                <h3 className="font-display text-2xl font-bold text-white mb-2 group-hover:gradient-text transition-all">
                                    {program.title}
                                </h3>

                                {/* Desc - shows on hover */}
                                <motion.p
                                    className="text-gray-300 text-sm leading-relaxed mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-h-0 group-hover:max-h-24 overflow-hidden"
                                >
                                    {program.desc}
                                </motion.p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2">
                                    {program.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="text-xs px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-gray-300 border border-white/10"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Neon border on hover */}
                            <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-orange-500/50 transition-all duration-300" />
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    className="text-center mt-14"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <button
                        id="programs-cta-btn"
                        className="neon-btn text-base px-10 py-4 font-display tracking-wider"
                        onClick={() => document.querySelector('#offer')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        <span>Start Your Program Today</span>
                    </button>
                </motion.div>
            </div>
        </section>
    )
}

export default Programs
