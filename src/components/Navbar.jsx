import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { HiMenuAlt3, HiX, HiMoon, HiSun } from 'react-icons/hi';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { darkMode, toggleDarkMode } = useTheme();
    const { personal, navLinks } = portfolioData;

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${scrolled
                ? 'py-4 bg-white/80 dark:bg-dark-900/80 backdrop-blur-md shadow-lg'
                : 'py-6 bg-transparent'
                }`}
        >
            <div className="section-container flex justify-between items-center">
                <Link
                    to="hero"
                    smooth={true}
                    duration={500}
                    className="text-2xl font-display font-black cursor-pointer"
                >
                    <span className="gradient-text">{personal.name}</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            spy={true}
                            smooth={true}
                            offset={-80}
                            duration={500}
                            className="font-medium text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 cursor-pointer transition-colors"
                            activeClass="text-primary-500 font-bold"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <button
                        onClick={toggleDarkMode}
                        className="p-2 rounded-xl bg-slate-100 dark:bg-dark-800 text-slate-800 dark:text-slate-200 hover:scale-110 transition-transform"
                        aria-label="Toggle Theme"
                    >
                        {darkMode ? <HiSun size={20} /> : <HiMoon size={20} />}
                    </button>
                </div>

                {/* Mobile Toggle */}
                <div className="flex md:hidden items-center gap-4">
                    <button
                        onClick={toggleDarkMode}
                        className="p-2 rounded-xl bg-slate-100 dark:bg-dark-800 text-slate-800 dark:text-slate-200"
                    >
                        {darkMode ? <HiSun size={20} /> : <HiMoon size={20} />}
                    </button>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-slate-800 dark:text-slate-200"
                    >
                        {isOpen ? <HiX size={28} /> : <HiMenuAlt3 size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white dark:bg-dark-800 border-t border-slate-100 dark:border-slate-700 overflow-hidden"
                    >
                        <div className="flex flex-col p-4 gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    spy={true}
                                    smooth={true}
                                    offset={-80}
                                    duration={500}
                                    className="px-4 py-2 font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-dark-700 rounded-lg cursor-pointer"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
