import { motion } from 'framer-motion'

const Loader = () => {
    return (
        <motion.div
            className="fixed inset-0 z-[9999] bg-[#0A0A0A] flex flex-col items-center justify-center"
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5 }}
        >
            {/* Logo */}
            <motion.div
                className="mb-8 text-center"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <motion.div
                    className="text-6xl mb-4"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                >
                    ⚡
                </motion.div>
                <h1 className="font-display text-3xl font-bold gradient-text tracking-widest uppercase">
                    Anti Gravity Gym
                </h1>
                <p className="text-gray-400 text-sm mt-2 tracking-wider">Loading Your Fitness Journey...</p>
            </motion.div>

            {/* Progress bar */}
            <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                    className="h-full loader-bar rounded-full"
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 2.2, ease: 'easeInOut' }}
                />
            </div>

            {/* Animated dots */}
            <div className="flex gap-3 mt-8">
                {[0, 1, 2].map((i) => (
                    <motion.div
                        key={i}
                        className="w-2 h-2 rounded-full bg-gradient-to-r from-red-500 to-orange-500"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
                    />
                ))}
            </div>
        </motion.div>
    )
}

export default Loader
