import { Link } from 'react-scroll';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white dark:bg-dark-900 py-12 border-t border-slate-100 dark:border-slate-800 transition-colors">
            <div className="section-container text-center">
                <Link
                    to="hero"
                    smooth={true}
                    duration={500}
                    className="text-2xl font-display font-black cursor-pointer inline-block mb-8"
                >
                    <span className="gradient-text">PORTFOLIO.</span>
                </Link>

                <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-10 text-sm leading-relaxed">
                    Building high-quality digital products with focus on usability and performance. Available for freelance opportunities.
                </p>

                <div className="flex flex-wrap justify-center gap-8 mb-10">
                    {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                        <Link
                            key={item}
                            to={item.toLowerCase()}
                            smooth={true}
                            duration={500}
                            className="text-slate-600 dark:text-slate-400 hover:text-primary-500 font-medium cursor-pointer transition-colors"
                        >
                            {item}
                        </Link>
                    ))}
                </div>

                <div className="pt-10 border-t border-slate-50 dark:border-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-slate-400 text-sm">
                        © {currentYear} Personal Portfolio. All rights reserved.
                    </p>
                    <p className="text-slate-400 text-sm">
                        Designed with <span className="text-accent-500">❤️</span> using React & Tailwind.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
