import { motion } from 'framer-motion';
import { HiExternalLink, HiCode } from 'react-icons/hi';
import { portfolioData } from '../data/portfolio';

const Projects = () => {
    const { projects } = portfolioData;

    return (
        <section id="projects" className="bg-white dark:bg-dark-800 transition-colors duration-300">
            <div className="section-container">
                <h2 className="section-title">My Projects</h2>
                <p className="section-subtitle">Take a look at some of my recent work and digital contributions.</p>

                <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8 mt-16">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative overflow-hidden rounded-3xl card p-0 border-0"
                        >
                            <div className="aspect-video overflow-hidden">
                                <img
                                    src={project.img}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 text-white">
                                <span className="text-primary-400 font-bold text-sm mb-2">{project.category}</span>
                                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tags.map((tag, tagIndex) => (
                                        <span key={tagIndex} className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-semibold">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-4">
                                    <a href={project.demo} className="flex items-center gap-2 bg-white text-dark-900 px-4 py-2 rounded-xl font-bold hover:bg-primary-500 hover:text-white transition-colors">
                                        <HiExternalLink size={18} />
                                        Demo
                                    </a>
                                    <a href={project.code} className="flex items-center gap-2 bg-dark-800 text-white px-4 py-2 rounded-xl font-bold border border-white/20 hover:bg-white hover:text-dark-900 transition-colors">
                                        <HiCode size={18} />
                                        Code
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <a href="#" className="btn-outline">
                        View All Projects
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
