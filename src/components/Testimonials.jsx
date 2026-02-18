import { motion } from 'framer-motion';
import { HiOutlineChatAlt2 } from 'react-icons/hi';

const testimonials = [
    {
        name: 'Sarah Johnson',
        role: 'CEO at StartupFlow',
        content: 'An absolute professional. The attention to detail and ability to translate complex requirements into a beautiful user interface is unmatched.',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop',
    },
    {
        name: 'Michael Chen',
        role: 'CTO at DataPeak',
        content: 'Delivered our project ahead of schedule with exceptional quality. Highly recommend for any full-stack development needs.',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop',
    },
    {
        name: 'Emily Davis',
        role: 'Product Manager',
        content: 'Great communication and technical skills. Helped us scale our React application and improve accessibility significantly.',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop',
    },
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="bg-white dark:bg-dark-800 transition-colors duration-300">
            <div className="section-container">
                <h2 className="section-title">Testimonials</h2>
                <p className="section-subtitle">What common associates and clients say about my work.</p>

                <div className="grid md:grid-cols-3 gap-8 mt-16">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="card p-8 relative"
                        >
                            <div className="absolute top-8 right-8 text-primary-200 dark:text-dark-600">
                                <HiOutlineChatAlt2 size={48} />
                            </div>

                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 rounded-full overflow-hidden">
                                    <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h4 className="font-bold dark:text-white">{testimonial.name}</h4>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">{testimonial.role}</p>
                                </div>
                            </div>

                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed italic">
                                "{testimonial.content}"
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
