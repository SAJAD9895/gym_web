import { motion } from 'framer-motion'
import heroGym from '../assets/hero_gym.png'
import strengthImg from '../assets/strength_training.png'
import crossfitImg from '../assets/crossfit_training.png'
import weightImg from '../assets/weight_training.png'
import gymInterior from '../assets/gym_interior.png'

const images = [
    heroGym,
    strengthImg,
    crossfitImg,
    weightImg,
    gymInterior,
]

const InfiniteMarquee = () => {
    return (
        <div className="py-12 bg-black overflow-hidden relative border-y border-white/5">
            {/* Dynamic Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-red-600/10 blur-[120px] rounded-full" />

            <div className="flex whitespace-nowrap">
                {/* Double the images to create a seamless loop */}
                <motion.div
                    className="flex gap-4 px-4"
                    animate={{
                        x: [0, -1580], // (300px width + 16px gap) * 5 images
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                >
                    {images.map((img, index) => (
                        <div key={index} className="w-[300px] h-[200px] rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 border border-white/10 group">
                            <img
                                src={img}
                                alt={`Gym view ${index}`}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                        </div>
                    ))}
                    {/* Repeat set */}
                    {images.map((img, index) => (
                        <div key={`dup-${index}`} className="w-[300px] h-[200px] rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 border border-white/10 group">
                            <img
                                src={img}
                                alt={`Gym view ${index}`}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    )
}

export default InfiniteMarquee;
