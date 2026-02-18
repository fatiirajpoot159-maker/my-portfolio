import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const Experience = () => {
    const { experiences } = portfolioData;

    return (
        <section id="experience" className="bg-slate-50 dark:bg-dark-900 transition-colors duration-300">
            <div className="section-container">
                <h2 className="section-title">Experience</h2>
                <p className="section-subtitle">My professional journey and the companies that helped me grow.</p>

                <div className="max-w-4xl mx-auto mt-16 relative">
                    {/* Vertical Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-dark-700 transform md:-translate-x-1/2"></div>

                    <div className="space-y-12">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`flex flex-col md:flex-row items-center gap-12 group ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''
                                    }`}
                            >
                                {/* Content */}
                                <div className={`flex-1 w-full pl-20 md:pl-0 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                                    <div className="card p-8 group-hover:border-primary-500 transition-all duration-300 shadow-sm hover:shadow-xl dark:shadow-none">
                                        <span className="inline-block px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-bold mb-4 italic">
                                            {exp.period}
                                        </span>
                                        <h3 className="text-xl font-bold mb-1 dark:text-white">{exp.role}</h3>
                                        <p className="text-primary-500 font-semibold mb-4">{exp.company}</p>
                                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm lg:text-base">
                                            {exp.desc}
                                        </p>
                                    </div>
                                </div>

                                {/* Dot */}
                                <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-primary-500 border-4 border-white dark:border-dark-900 z-10 transform -translate-x-1/2 group-hover:scale-150 transition-transform duration-300 shadow-[0_0_15px_rgba(139,92,246,0.5)]"></div>

                                {/* Empty Space for alignment */}
                                <div className="flex-1 hidden md:block"></div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
