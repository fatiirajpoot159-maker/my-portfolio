import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const About = () => {
    const { personal } = portfolioData;
    const [isLocked, setIsLocked] = useState(true);
    const [name, setName] = useState(personal.fullName);
    const [bio1, setBio1] = useState(personal.aboutBio1);
    const [bio2, setBio2] = useState(personal.aboutBio2);
    const [profileImage, setProfileImage] = useState(personal.profileImage);
    const [stats, setStats] = useState(personal.stats);
    const [unlockClicks, setUnlockClicks] = useState(0);
    const fileInputRef = useRef(null);

    // Load from localStorage on mount
    useEffect(() => {
        const savedData = localStorage.getItem('haya_portfolio_about');
        if (savedData) {
            const parsed = JSON.parse(savedData);
            // If the name in localStorage is the old placeholder name, ignore it and use hardcoded
            if (parsed.name === "PORTFOLIO." || parsed.name === "Haya Fatima") {
                setName(personal.fullName);
                setBio1(personal.aboutBio1);
                setBio2(personal.aboutBio2);
                setProfileImage(personal.profileImage);
                setStats(personal.stats);
            } else {
                setName(parsed.name || personal.fullName);
                setBio1(parsed.bio1 || personal.aboutBio1);
                setBio2(parsed.bio2 || personal.aboutBio2);
                setProfileImage(parsed.profileImage || personal.profileImage);
                setStats(parsed.stats || personal.stats);
            }
            setIsLocked(parsed.isLocked ?? true);
        }
    }, [personal]);

    const handleReset = () => {
        if (window.confirm("Reset to default profile information?")) {
            localStorage.removeItem('haya_portfolio_about');
            window.location.reload();
        }
    };

    const handleSaveAndLock = () => {
        const dataToSave = {
            name,
            bio1,
            bio2,
            profileImage,
            stats,
            isLocked: true
        };
        localStorage.setItem('haya_portfolio_about', JSON.stringify(dataToSave));
        setIsLocked(true);
        setUnlockClicks(0);
        alert("Your data has been locked! Future changes are disabled.");
    };

    const handleUnlock = () => {
        const clicks = unlockClicks + 1;
        setUnlockClicks(clicks);
        if (clicks >= 5) {
            setIsLocked(false);
            setUnlockClicks(0);
            alert("Edit mode unlocked!");
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfileImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const updateStat = (index, field, value) => {
        const newStats = [...stats];
        newStats[index] = { ...newStats[index], [field]: value };
        setStats(newStats);
    };

    return (
        <section id="about" className="bg-white dark:bg-dark-800 transition-colors duration-300 relative">
            <div className="section-container">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="order-2 lg:order-1"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h2
                                className={`section-title text-left mb-0 outline-none ${!isLocked ? 'border-b-2 border-primary-500' : ''}`}
                                contentEditable={!isLocked}
                                onBlur={(e) => setName(e.target.innerText)}
                                suppressContentEditableWarning={true}
                            >
                                {isLocked ? `About ${name.split(' ')[0]}` : name}
                            </h2>
                            {!isLocked && (
                                <button
                                    onClick={handleSaveAndLock}
                                    className="px-4 py-2 bg-primary-600 text-white rounded-lg font-bold text-sm hover:bg-primary-700 transition-colors shadow-lg"
                                >
                                    Save & Lock
                                </button>
                            )}
                        </div>

                        <div
                            className={`text-lg text-slate-600 dark:text-slate-400 mb-6 leading-relaxed outline-none ${!isLocked ? 'bg-slate-50 dark:bg-dark-700 p-4 rounded-xl' : ''}`}
                            contentEditable={!isLocked}
                            onBlur={(e) => setBio1(e.target.innerText)}
                            suppressContentEditableWarning={true}
                        >
                            {bio1}
                        </div>
                        <div
                            className={`text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed outline-none ${!isLocked ? 'bg-slate-50 dark:bg-dark-700 p-4 rounded-xl' : ''}`}
                            contentEditable={!isLocked}
                            onBlur={(e) => setBio2(e.target.innerText)}
                            suppressContentEditableWarning={true}
                        >
                            {bio2}
                        </div>

                        <div className="grid grid-cols-3 gap-6">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center p-4 rounded-2xl bg-slate-50 dark:bg-dark-700/50">
                                    <div
                                        className="text-3xl font-display font-bold text-primary-600 dark:text-primary-400 mb-1 outline-none"
                                        contentEditable={!isLocked}
                                        onBlur={(e) => updateStat(index, 'value', e.target.innerText)}
                                        suppressContentEditableWarning={true}
                                    >
                                        {stat.value}
                                    </div>
                                    <div
                                        className="text-sm text-slate-500 dark:text-slate-400 font-medium outline-none"
                                        contentEditable={!isLocked}
                                        onBlur={(e) => updateStat(index, 'label', e.target.innerText)}
                                        suppressContentEditableWarning={true}
                                    >
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="order-1 lg:order-2"
                    >
                        <div className="relative">
                            <div
                                className="aspect-square rounded-3xl overflow-hidden shadow-2xl cursor-pointer group"
                                onClick={() => !isLocked && fileInputRef.current.click()}
                            >
                                <img
                                    src={profileImage}
                                    alt={name}
                                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                                />
                                {!isLocked && (
                                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span className="text-white font-bold">Change Photo</span>
                                    </div>
                                )}
                            </div>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleImageChange}
                                className="hidden"
                                accept="image/*"
                            />
                            {/* Secret area to unlock */}
                            <div
                                className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent-500 rounded-2xl -z-10 animate-float cursor-default"
                                onClick={handleUnlock}
                                title={isLocked ? "Double click decorative elements to interact" : "Unlocked"}
                            ></div>
                            <div className="absolute -top-6 -right-6 w-32 h-32 border-4 border-primary-500 rounded-2xl -z-10 animate-float" style={{ animationDelay: '2s' }}></div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;

