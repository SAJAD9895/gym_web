import { motion } from 'framer-motion'
import heroGym from '../assets/hero_gym.png'
import strengthImg from '../assets/strength_training.png'
import crossfitImg from '../assets/crossfit_training.png'
import gymInterior from '../assets/gym_interior.png'
import galleryLifting from '../assets/gallery_lifting.png'
import personalImg from '../assets/personal_training.png'
import cardioImg from '../assets/cardio_programs.png'
import weightImg from '../assets/weight_training.png'

const galleryItems = [
    { img: heroGym, label: 'The Gym Floor' },
    { img: galleryLifting, label: 'Group Lifting Session' },
    { img: gymInterior, label: 'Free Weights Zone' },
    { img: crossfitImg, label: 'CrossFit Arena' },
    { img: cardioImg, label: 'Cardio Zone' },
    { img: strengthImg, label: 'Strength Training' },
    { img: personalImg, label: 'Personal Training' },
    { img: weightImg, label: 'Deadlift Zone' },
]

const Gallery = () => {
    return (
        <section id="gallery" className="py-24 px-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0d0505] to-black" />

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
                        Inside The Gym
                    </span>
                    <h2 className="section-title text-white mb-6">
                        Our <span className="gradient-text">Gallery</span>
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto mb-8 rounded-full" />
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Take a tour of our world-class facilities and see where champions are made.
                    </p>
                </motion.div>

                {/* Masonry-style grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {galleryItems.map((item, i) => (
                        <motion.div
                            key={i}
                            className={`gallery-item relative overflow-hidden rounded-xl cursor-pointer ${i === 0 ? 'col-span-2 row-span-2 md:col-span-2' : ''
                                }`}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                            whileHover={{ scale: 1.03 }}
                        >
                            <div className={`overflow-hidden rounded-xl perspective-1000 ${i === 0 ? 'h-80 md:h-full min-h-[300px]' : 'h-48 md:h-56'}`}>
                                <motion.img
                                    src={item.img}
                                    alt={item.label}
                                    className="w-full h-full object-cover"
                                    whileHover={{
                                        scale: 1.1,
                                        rotateY: 10,
                                        rotateX: -5
                                    }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                />
                            </div>

                            {/* Overlay label */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-xl flex items-end p-4">
                                <div>
                                    <span className="text-white font-semibold text-sm block">{item.label}</span>
                                    <span className="text-orange-400 text-xs">Anti Gravity Gym</span>
                                </div>
                            </div>

                            {/* Corner accent */}
                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100">
                                <div className="w-6 h-6 rounded-full bg-orange-500/80 flex items-center justify-center text-xs text-white">
                                    ↗
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Gallery
