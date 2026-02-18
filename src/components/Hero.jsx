import { motion } from 'framer-motion';
import { HiArrowNarrowRight } from 'react-icons/hi';
import { Link } from 'react-scroll';
import { portfolioData } from '../data/portfolio';

const Hero = () => {
    const { personal } = portfolioData;

    return (
        <section id="hero" className="min-h-screen flex items-center pt-20 overflow-hidden">
            <div className="section-container relative">
                {/* Background blobs */}
                <div className="absolute top-0 -left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-[100px] animate-pulse-slow"></div>
                <div className="absolute bottom-0 -right-10 w-96 h-96 bg-accent-500/10 rounded-full blur-[120px] animate-pulse"></div>

                <div className="max-w-3xl relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-semibold text-sm mb-6 border border-primary-200 dark:border-primary-800">
                            Welcome to my portfolio
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl sm:text-7xl font-display font-extrabold mb-6 leading-[1.1]"
                    >
                        {personal.tagline.split(' ').map((word, i) => (
                            word === 'Experiences' ? <span key={i} className="gradient-text">{word} </span> : word + ' '
                        ))}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl leading-relaxed"
                    >
                        {personal.bio}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <Link
                            to="projects"
                            smooth={true}
                            duration={500}
                            offset={-80}
                            className="btn-primary cursor-pointer"
                        >
                            View My Work
                            <HiArrowNarrowRight className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            to="contact"
                            smooth={true}
                            duration={500}
                            offset={-80}
                            className="btn-outline cursor-pointer"
                        >
                            Let's Talk
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
