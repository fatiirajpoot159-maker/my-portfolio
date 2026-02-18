import {
    SiReact, SiNextdotjs, SiTailwindcss, SiFramer,
    SiNodedotjs, SiExpress, SiMongodb, SiPostgresql,
    SiFigma, SiAdobexd, SiGit, SiDocker,
    SiPython, SiCplusplus, SiArduino, SiOpenai
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';
import { TbBrandCSharp } from 'react-icons/tb';
import { RiFileExcelFill, RiFileWordFill, RiFilePptFill } from 'react-icons/ri';
import profileImage from '../assets/profile.jpg';

export const portfolioData = {
    personal: {
        name: "HAYA FATIMA",
        fullName: "Haya Fatima",
        role: "Artificial Intelligence Student",
        tagline: "Applying AI to solve real-world problems.",
        bio: "I am a passionate Artificial Intelligence student currently pursuing a post-graduate degree in AI at Mansehra College. I am eager to learn and apply AI technologies to solve real-world problems and create innovative solutions.",
        aboutBio1: "I am a passionate Artificial Intelligence student currently pursuing a post-graduate degree in AI at Mansehra College. I am dedicated to exploring the vast potential of machine learning and data science to build smarter applications.",
        aboutBio2: "Currently interning at Digisync Technologies as a Web Development Intern, I am gaining hands-on experience in full-stack development while integrating my AI knowledge into modern digital solutions.",
        profileImage: profileImage,
        email: "haya.fatima@example.com",
        location: "Mansehra, Pakistan",
        socials: [
            { name: 'GitHub', link: '#', icon: 'FaGithub' },
            { name: 'LinkedIn', link: '#', icon: 'FaLinkedin' },
            { name: 'Twitter', link: '#', icon: 'FaTwitter' },
        ],
        stats: [
            { label: 'Projects Completed', value: '4+' },
            { label: 'Courses Done', value: '10+' },
            { label: 'Internships', value: '1' },
        ]
    },

    navLinks: [
        { name: 'About', to: 'about' },
        { name: 'Experience', to: 'experience' },
        { name: 'Projects', to: 'projects' },
        { name: 'Skills', to: 'skills' },
        { name: 'Testimonials', to: 'testimonials' },
        { name: 'Contact', to: 'contact' },
    ],

    experiences: [
        {
            role: 'Web Development Intern',
            company: 'Digisync Technologies',
            period: '2024 - Present',
            desc: 'Working on real-world projects and gaining hands-on experience in full-stack development. Contributing to the development and maintenance of various client applications.',
        },
        {
            role: 'Postgraduate Student (AI)',
            company: 'Mansehra College',
            period: '2023 - Present',
            desc: 'Studying advanced topics in Artificial Intelligence, including Machine Learning, Neural Networks, and Data Analysis.',
        },
        {
            role: 'Cybersecurity Student',
            company: 'PFTP (Online)',
            period: '3 Months',
            desc: 'Completed a comprehensive 3-month online course covering the fundamentals of cybersecurity, network security, and ethical hacking.',
        },
    ],

    projects: [
        {
            title: 'Smart Glasses for Visually Impaired',
            category: 'AI & IoT',
            img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop', // Placeholder for IoT
            tags: ['Arduino Nano', 'Ultrasonic Sensors', 'IoT'],
            demo: '#',
            code: '#',
        },
        {
            title: 'ATM Simulation',
            category: 'Python Desktop',
            img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop', // Placeholder for ATM
            tags: ['Python', 'Authentication', 'Logic'],
            demo: '#',
            code: '#',
        },
        {
            title: 'Hotel Management System',
            category: 'Software Architecture',
            img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop', // Placeholder for Hotel
            tags: ['C++', 'Data Structures', 'OOP'],
            demo: '#',
            code: '#',
        },
        {
            title: 'Shopping Center Management System',
            category: 'System Programming',
            img: 'https://images.unsplash.com/photo-1534452203294-49c8913721b2?q=80&w=2070&auto=format&fit=crop', // Placeholder for Shopping
            tags: ['C', 'File Handling', 'Inventory'],
            demo: '#',
            code: '#',
        },
    ],

    skillCategories: [
        {
            title: 'Programming Languages',
            skills: [
                { name: 'C', icon: VscCode, color: '#A8B9CC' },
                { name: 'C++', icon: SiCplusplus, color: '#00599C' },
                { name: 'Python', icon: SiPython, color: '#3776AB' },
                { name: 'C#', icon: TbBrandCSharp, color: '#239120' },
            ],
        },
        {
            title: 'Development & Security',
            skills: [
                { name: 'Full Stack Dev', icon: SiReact, color: '#61DAFB' },
                { name: 'Cybersecurity', icon: SiGit, color: '#F05032' }, // Placeholder icon for security
                { name: 'Web Technologies', icon: SiTailwindcss, color: '#06B6D4' },
                { name: 'Data Handling', icon: SiMongodb, color: '#47A248' },
            ],
        },
        {
            title: 'Tools & AI',
            skills: [
                { name: 'MS Excel', icon: RiFileExcelFill, color: '#217346' },
                { name: 'MS Word', icon: RiFileWordFill, color: '#2B579A' },
                { name: 'MS PowerPoint', icon: RiFilePptFill, color: '#B7472A' },
                { name: 'AI Tools', icon: SiOpenai, color: '#412991' },
            ],
        },
    ],

    testimonials: [
        {
            name: 'Academic Supervisor',
            role: 'Mansehra College',
            content: 'Haya is an exceptional student with a deep interest in AI applications. Her project on Smart Glasses shows great innovation.',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop',
        },
        {
            name: 'Internship Lead',
            role: 'Digisync Technologies',
            content: 'Haya has been a quick learner during her internship. Her ability to grasp complex web development concepts is impressive.',
            image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop',
        },
    ]
};

