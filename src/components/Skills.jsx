import { motion } from 'framer-motion';
import {
    SiReact, SiNextdotjs, SiTailwindcss, SiFramer,
    SiNodedotjs, SiExpress, SiMongodb, SiPostgresql,
    SiFigma, SiAdobexd, SiGit, SiDocker
} from 'react-icons/si';
import { portfolioData } from '../data/portfolio';

const Skills = () => {
    const { skillCategories } = portfolioData;

    return (
        <section id="skills" className="bg-slate-50 dark:bg-dark-900 transition-colors duration-300">
            <div className="section-container">
                <h2 className="section-title">Skills & Expertises</h2>
                <p className="section-subtitle">The tools and technologies I use to bring ideas to life.</p>

                <div className="grid md:grid-cols-3 gap-8 mt-16">
                    {skillCategories.map((category, catIndex) => (
                        <motion.div
                            key={catIndex}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                            className="card p-8"
                        >
                            <h3 className="text-xl font-bold mb-8 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-4">
                                {category.title}
                            </h3>
                            <div className="grid grid-cols-2 gap-6">
                                {category.skills.map((skill, skillIndex) => (
                                    <div key={skillIndex} className="flex flex-col items-center group">
                                        <div className="p-4 rounded-2xl bg-white dark:bg-dark-800 shadow-sm group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-300 border border-slate-100 dark:border-slate-700">
                                            <skill.icon size={30} style={{ color: skill.color }} />
                                        </div>
                                        <span className="mt-3 text-xs font-bold text-slate-600 dark:text-slate-400 group-hover:text-primary-500 transition-colors">
                                            {skill.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
