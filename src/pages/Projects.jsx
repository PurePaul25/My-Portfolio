import { Github, ExternalLink } from 'lucide-react';
import { useRef, useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';

import projectMusicPlayer from '../assets/project-music-player.png';
import projectFoodHubClone from '../assets/project-food-hub.png';
import projectQuizMaster from '../assets/project-quiz-master.png';
import projectSakaeEducation from '../assets/project-sakae-education.png';
import projectFreshFoodsOnline from '../assets/project-fresh-foods-online.png';
import projectBusGo from '../assets/project-busgo.png';

// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Projects() {
    const { t } = useLanguage();
    const sliderRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);

    const projects = [
        {
            title: t.projects.sakae.title,
            description: t.projects.sakae.description,
            image: projectSakaeEducation,
            tech: ['Vite', 'React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
            github: 'https://github.com/PurePaul25/Sakae-Japanese-Education-Thu-Duc-Clone',
            demo: 'https://sakae-thuduc.vercel.app/',
        },
        {
            title: t.projects.busgo.title,
            description: t.projects.busgo.description,
            image: projectBusGo,
            tech: ['React', 'TypeScript', 'Tailwind CSS', 'Java', 'Spring Boot', 'PostgreSQL'],
            github: 'https://github.com/busgo-multipass',
            demo: 'https://busgo-pass.vercel.app/',
        },
        {
            title: t.projects.freshFoods.title,
            description: t.projects.freshFoods.description,
            image: projectFreshFoodsOnline,
            tech: ['React', 'Tailwind CSS', 'Vite', 'Node.js', 'MongoDB'],
            github: 'https://github.com/PurePaul25/Fresh-Foods-Online---Market4P',
            demo: 'https://fresh-foods-online-market4p.vercel.app/',
        },
        {
            title: t.projects.musicPlayer.title,
            description: t.projects.musicPlayer.description,
            image: projectMusicPlayer,
            tech: ['JavaScript', 'HTML', 'CSS'],
            github: 'https://github.com/PurePaul25/Phat-Music-Library',
            demo: 'https://purepaul25.github.io/Phat-Music-Library/',
        },
        {
            title: t.projects.foodHub.title,
            description: t.projects.foodHub.description,
            image: projectFoodHubClone,
            tech: ['HTML', 'CSS', 'JavaScript'],
            github: 'https://github.com/PurePaul25/FoodHubWebsite',
            demo: 'https://purepaul25.github.io/FoodHubWebsite/Frontend/',
        },
        {
            title: t.projects.quizMaster.title,
            description: t.projects.quizMaster.description,
            image: projectQuizMaster,
            tech: ['React', 'Node.js', 'MongoDB', 'CSS'],
            github: 'https://github.com/PurePaul25/Quiz-Game-Website',
            demo: 'https://quiz-game-website-six.vercel.app/',
        },
    ];

    const handleMouseDown = (e) => {
        if (!sliderRef.current) return;
        setIsDragging(true);
        // Vị trí bắt đầu của con trỏ so với phần tử
        setStartX(e.pageX - sliderRef.current.offsetLeft);
        // Vị trí scroll hiện tại
        setScrollLeft(sliderRef.current.scrollLeft);
        // Thay đổi con trỏ và ngăn chọn văn bản
        sliderRef.current.style.cursor = 'grabbing';
        sliderRef.current.style.userSelect = 'none';
        // Tắt snap và smooth scroll khi đang kéo để tránh xung đột gây giật
        sliderRef.current.style.scrollBehavior = 'auto';
        sliderRef.current.style.scrollSnapType = 'none';
    };

    const handleMouseLeaveOrUp = () => {
        if (!sliderRef.current || !isDragging) return;
        setIsDragging(false);
        // Trả lại con trỏ và cho phép chọn văn bản
        sliderRef.current.style.cursor = 'grab';
        sliderRef.current.style.removeProperty('user-select');
        // Khôi phục lại snap và smooth scroll để thẻ tự căn chỉnh đẹp mắt khi thả tay
        sliderRef.current.style.removeProperty('scroll-behavior');
        sliderRef.current.style.removeProperty('scroll-snap-type');
    };

    const handleMouseMove = (e) => {
        if (!isDragging || !sliderRef.current) return;
        e.preventDefault();
        const x = e.pageX - sliderRef.current.offsetLeft;
        const walk = (x - startX) * 2; // Tăng tốc độ kéo, có thể điều chỉnh
        sliderRef.current.scrollLeft = scrollLeft - walk;
    };

    return (
        // Thêm hiệu ứng gradient mờ ở hai bên cho khu vực cuộn ngang
        <section className="relative py-28 bg-gray-50 overflow-hidden">
            <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [bg-size:16px_16px]"></div>
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-10">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800">
                        {t.projects.title} <span className="text-green-600">{t.projects.name}</span>
                    </h2>
                    <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">{t.projects.description}</p>
                </div>
                <div className="relative">
                    <motion.div
                        ref={sliderRef}
                        onMouseDown={handleMouseDown}
                        onMouseLeave={handleMouseLeaveOrUp}
                        onMouseUp={handleMouseLeaveOrUp}
                        onMouseMove={handleMouseMove}
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-8 px-8 pt-1 md:mx-2 cursor-grab
                                   [&::-webkit-scrollbar]:h-2
                                   [&::-webkit-scrollbar-track]:rounded-2xl
                                   [&::-webkit-scrollbar-track]:bg-gray-200
                                   [&::-webkit-scrollbar-thumb]:bg-green-600 [&::-webkit-scrollbar-thumb]:rounded-full
                                   [&::-webkit-scrollbar-thumb:hover]:bg-green-700"
                    >
                        {projects.map((p, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                // Thêm tabIndex={0} để thẻ có thể nhận focus khi chạm trên mobile
                                // Thêm group-focus-within để kích hoạt hiệu ứng khi thẻ được focus
                                className="group relative snap-center shrink-0 w-[310px] h-[420px]  md:w-[400px] md:h-[460px] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-50 transition-all duration-500"
                                tabIndex={0}
                            >
                                <img
                                    src={p.image}
                                    alt={p.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110 group-focus-within:scale-110"
                                />
                                {/* Lớp phủ gradient */}
                                <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/60 to-transparent"></div>

                                {/* Nội dung thẻ */}
                                <div className="relative h-full flex flex-col justify-end p-6 text-white transition-all duration-500">
                                    <h3 className="text-2xl font-bold mb-2 transform transition-transform duration-500 ease-in-out group-hover:-translate-y-16 group-focus-within:-translate-y-16">
                                        {p.title}
                                    </h3>

                                    {/* Nội dung ẩn, chỉ hiện khi hover */}
                                    <div className="opacity-0 transform transition-all duration-500 ease-in-out group-hover:opacity-100 group-focus-within:opacity-100 group-hover:-translate-y-16 group-focus-within:-translate-y-16 space-y-4">
                                        <p className="text-gray-200 text-sm">{p.description}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {p.tech.map((t, i) => (
                                                <span
                                                    key={i}
                                                    className="text-xs bg-white/20 backdrop-blur-sm text-white px-2.5 py-1 rounded-full font-semibold"
                                                >
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Các nút bấm */}
                                    <div className="absolute bottom-6 left-6 right-6 flex gap-4 opacity-0 transform translate-y-8 transition-all duration-500 ease-in-out group-hover:opacity-100 group-focus-within:opacity-100 group-hover:translate-y-0 group-focus-within:translate-y-0">
                                        <a
                                            href={p.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 text-center py-1.5 px-3 bg-white/90 text-gray-900 font-semibold rounded-lg hover:bg-white transition-all duration-300 flex items-center justify-center gap-2"
                                        >
                                            <Github size={18} /> GitHub
                                        </a>
                                        <a
                                            href={p.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 text-center py-2.5 px-4 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all duration-300 flex items-center justify-center gap-2"
                                        >
                                            <ExternalLink size={18} /> {t.projects.demo}
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
