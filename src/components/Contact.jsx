import { motion } from 'framer-motion';
import { HiOutlineMail, HiOutlineLocationMarker, HiOutlinePhone } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" className="bg-slate-50 dark:bg-dark-900 transition-colors duration-300">
            <div className="section-container">
                <h2 className="section-title">Get In Touch</h2>
                <p className="section-subtitle">Have a project in mind or just want to say hi? Feel free to message me.</p>

                <div className="grid lg:grid-cols-3 gap-12 mt-16">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="lg:col-span-1 space-y-8"
                    >
                        <div className="card p-8 flex items-start gap-4">
                            <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400">
                                <HiOutlineMail size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold mb-1 dark:text-white">Email</h4>
                                <p className="text-slate-600 dark:text-slate-400 text-sm">hello@example.com</p>
                            </div>
                        </div>

                        <div className="card p-8 flex items-start gap-4">
                            <div className="p-3 rounded-xl bg-accent-100 dark:bg-accent-900/30 text-accent-600 dark:text-accent-400">
                                <HiOutlineLocationMarker size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold mb-1 dark:text-white">Location</h4>
                                <p className="text-slate-600 dark:text-slate-400 text-sm">San Francisco, CA</p>
                            </div>
                        </div>

                        <div className="card p-8">
                            <h4 className="font-bold mb-6 dark:text-white">Follow Me</h4>
                            <div className="flex gap-4">
                                {[
                                    { icon: FaGithub, link: '#' },
                                    { icon: FaLinkedin, link: '#' },
                                    { icon: FaTwitter, link: '#' },
                                ].map((social, i) => (
                                    <a
                                        key={i}
                                        href={social.link}
                                        className="p-3 rounded-xl bg-white dark:bg-dark-700 text-slate-600 dark:text-slate-400 hover:bg-primary-500 hover:text-white transition-all duration-300"
                                    >
                                        <social.icon size={20} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="lg:col-span-2"
                    >
                        <form className="card p-8 sm:p-12 space-y-6">
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Name</label>
                                    <input
                                        type="text"
                                        className="w-full px-5 py-3 rounded-xl bg-slate-50 dark:bg-dark-800 border border-slate-200 dark:border-slate-700 focus:border-primary-500 focus:outline-none transition-colors dark:text-white"
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Email</label>
                                    <input
                                        type="email"
                                        className="w-full px-5 py-3 rounded-xl bg-slate-50 dark:bg-dark-800 border border-slate-200 dark:border-slate-700 focus:border-primary-500 focus:outline-none transition-colors dark:text-white"
                                        placeholder="your@email.com"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Subject</label>
                                <input
                                    type="text"
                                    className="w-full px-5 py-3 rounded-xl bg-slate-50 dark:bg-dark-800 border border-slate-200 dark:border-slate-700 focus:border-primary-500 focus:outline-none transition-colors dark:text-white"
                                    placeholder="What's this about?"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Message</label>
                                <textarea
                                    rows="5"
                                    className="w-full px-5 py-3 rounded-xl bg-slate-50 dark:bg-dark-800 border border-slate-200 dark:border-slate-700 focus:border-primary-500 focus:outline-none transition-colors dark:text-white"
                                    placeholder="Tell me more..."
                                ></textarea>
                            </div>
                            <button type="submit" className="btn-primary w-full justify-center">
                                Send Message
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
