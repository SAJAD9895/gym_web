import { motion, useScroll, useTransform } from 'framer-motion'
import strengthImg from '../assets/strength_training.png'
import crossfitImg from '../assets/crossfit_training.png'
import personalImg from '../assets/personal_training.png'

const FloatingImages = () => {
    const { scrollY } = useScroll();

    const y1 = useTransform(scrollY, [0, 500], [0, -150]);
    const y2 = useTransform(scrollY, [0, 500], [0, -250]);
    const y3 = useTransform(scrollY, [0, 500], [0, -100]);

    return (
        <div className="absolute inset-0 z-5 pointer-events-none hidden lg:block overflow-hidden">
            {/* Image 1 - Top Left */}
            <motion.div
                style={{ y: y1 }}
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 0.4 }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="absolute top-[20%] left-[5%] w-64 h-80 rounded-3xl overflow-hidden border border-white/10 rotate-[-10deg]"
            >
                <img src={strengthImg} alt="Strength" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/80 to-transparent" />
            </motion.div>

            {/* Image 2 - Top Right */}
            <motion.div
                style={{ y: y2 }}
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 0.4 }}
                transition={{ duration: 1.5, delay: 0.7 }}
                className="absolute top-[15%] right-[5%] w-72 h-96 rounded-3xl overflow-hidden border border-white/10 rotate-[8deg]"
            >
                <img src={crossfitImg} alt="Crossfit" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-tl from-black/80 to-transparent" />
            </motion.div>

            {/* Image 3 - Bottom Left */}
            <motion.div
                style={{ y: y3 }}
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 0.3 }}
                transition={{ duration: 1.5, delay: 1 }}
                className="absolute bottom-[10%] left-[15%] w-48 h-64 rounded-2xl overflow-hidden border border-white/10 rotate-[5deg]"
            >
                <img src={personalImg} alt="Personal" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            </motion.div>
        </div>
    )
}

export default FloatingImages;
