import { useState, useEffect, useMemo } from 'react';
import { Menu, X } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';
import LanguageSelector from './LanguageSelector';

function Navbar({ shouldAnimate = false }) {
    const [isOpen, setIsOpen] = useState(false);
    const [hasAnimated, setHasAnimated] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    const { language, changeLanguage, t } = useLanguage();

    const navItems = useMemo(
        () => [
            { name: t.nav.home, path: '#home' },
            { name: t.nav.about, path: '#about' },
            { name: t.nav.projects, path: '#projects' },
            { name: t.nav.contact, path: '#contact' },
        ],
        [t],
    );

    useEffect(() => {
        if (shouldAnimate && !hasAnimated) {
            setHasAnimated(true);
        }
    }, [shouldAnimate, hasAnimated]);

    useEffect(() => {
        const handleScroll = () => {
            const sections = navItems.map((item) => document.getElementById(item.path.substring(1)));
            const scrollPosition = window.scrollY + 150;

            for (const section of sections) {
                if (
                    section &&
                    scrollPosition >= section.offsetTop &&
                    scrollPosition < section.offsetTop + section.offsetHeight
                ) {
                    setActiveSection(section.id);
                    break;
                }
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [navItems]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.12,
                delayChildren: 0.65,
            },
        },
    };

    const logoVariants = {
        hidden: { opacity: 0, y: -15 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: 'easeOut',
                delay: 0.65,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: -15 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.4,
                ease: 'easeOut',
            },
        },
    };

    return (
        <>
            <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-2xl shadow-sm z-50 transition-all duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Logo - Left */}
                        <motion.a
                            href="#home"
                            className="text-2xl font-bold text-green-600 hover:opacity-80 transition-opacity"
                            variants={logoVariants}
                            initial="hidden"
                            animate={hasAnimated ? 'visible' : 'hidden'}
                        >
                            Paul<span className="text-gray-800"> Portfolio</span>
                        </motion.a>

                        {/* Container cho Desktop Menu và Action buttons */}
                        <div className="flex items-center gap-2 md:gap-4">
                            <motion.div
                                className="hidden md:flex items-center space-x-2"
                                variants={containerVariants}
                                initial="hidden"
                                animate={hasAnimated ? 'visible' : 'hidden'}
                            >
                                {navItems.map((item) => (
                                    <motion.div key={item.path} className="relative py-2" variants={itemVariants}>
                                        <a
                                            href={item.path}
                                            className={`px-3 py-2 font-medium transition-colors duration-300 ${
                                                activeSection === item.path.substring(1)
                                                    ? 'text-green-600'
                                                    : 'text-gray-700 hover:text-green-600'
                                            }`}
                                        >
                                            {item.name}
                                        </a>
                                        {activeSection === item.path.substring(1) && (
                                            <motion.span
                                                className="absolute bottom-0 left-3 right-3 h-0.5 bg-green-600"
                                                layoutId="underline"
                                                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                            />
                                        )}
                                    </motion.div>
                                ))}
                            </motion.div>

                            {/* Language Selector mới */}
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                                <LanguageSelector language={language} onChange={changeLanguage} />
                            </motion.div>

                            {/* Mobile Menu Button - Right */}
                            <button
                                className="md:hidden p-1 text-gray-800 hover:text-green-600 transition-colors duration-300 cursor-pointer"
                                onClick={() => setIsOpen(!isOpen)}
                                aria-label="Toggle menu"
                            >
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.div
                                        key={isOpen ? 'close' : 'open'}
                                        initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                                        animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                        exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                                        transition={{ duration: 0.15 }}
                                    >
                                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                                    </motion.div>
                                </AnimatePresence>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Menu mobile */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        className="fixed top-16 left-0 w-full bg-white shadow-lg md:hidden z-40"
                    >
                        <ul className="flex flex-col items-center px-4 py-4 space-y-1">
                            {navItems.map((item) => (
                                <li key={item.path} className="w-full">
                                    <a
                                        href={item.path}
                                        onClick={() => setIsOpen(false)}
                                        className={`block w-full text-center md:text-lg font-medium py-3 rounded-md transition-colors duration-300 ${
                                            activeSection === item.path.substring(1)
                                                ? 'bg-green-100 text-green-700'
                                                : 'text-gray-700 hover:bg-gray-100'
                                        }`}
                                    >
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

export default Navbar;
