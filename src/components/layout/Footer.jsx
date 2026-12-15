import { useState, useEffect } from 'react';
import { FaGithub } from 'react-icons/fa';
import { GoMail } from 'react-icons/go';
import { ArrowUp, ArrowRight, X, ShieldCheck, FileText, MapPin } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';

const TECH_STACK = ['React', 'Vite', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'Lucide React'];

function Footer() {
    const { t } = useLanguage();
    const [activeModal, setActiveModal] = useState(null); // 'privacy' | 'terms' | null
    const year = new Date().getFullYear();

    const modalData = activeModal ? t.footer.legal[activeModal] : null;

    const navItems = [
        { name: t.nav.home, path: '#home' },
        { name: t.nav.about, path: '#about' },
        { name: t.nav.projects, path: '#projects' },
        { name: t.nav.contact, path: '#contact' },
    ];

    useEffect(() => {
        if (!activeModal) return;

        document.body.style.overflow = 'hidden';
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setActiveModal(null);
        };
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [activeModal]);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <>
            <footer className="relative bg-gray-950 text-gray-300 overflow-hidden border-t border-gray-800/80">
                <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-green-500 to-transparent opacity-80" />
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-14">
                        {/* Column 1: Brand & Social */}
                        <div className="lg:col-span-4 space-y-5 text-center md:text-left">
                            <a
                                href="#home"
                                className="inline-block text-3xl font-bold text-white tracking-tight hover:opacity-90 transition-opacity"
                            >
                                Paul<span className="text-green-500"> Portfolio</span>
                            </a>
                            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mx-auto md:mx-0">
                                {t.footer.description}
                            </p>
                            <div className="flex items-center gap-3 justify-center md:justify-start pt-1">
                                <a
                                    href="https://github.com/PurePaul25"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub"
                                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:bg-white hover:text-gray-950 hover:border-white transition-all duration-300 hover:-translate-y-1"
                                >
                                    <FaGithub size={18} />
                                </a>
                                <a
                                    href="mailto:phatlenguyenthanh4@gmail.com"
                                    aria-label={t.footer.email}
                                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:bg-green-600 hover:text-white hover:border-green-500 transition-all duration-300 hover:-translate-y-1"
                                >
                                    <GoMail size={18} />
                                </a>
                            </div>
                        </div>

                        {/* Column 2: Quick Links */}
                        <div className="lg:col-span-2 text-center md:text-left">
                            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-5">
                                {t.footer.quickLinks}
                            </h4>
                            <ul className="space-y-3 flex flex-col items-center md:items-start">
                                {navItems.map((item) => (
                                    <li key={item.path}>
                                        <a
                                            href={item.path}
                                            className="text-sm text-gray-400 hover:text-green-400 transition-colors inline-flex items-center group"
                                        >
                                            <span className="w-0 group-hover:w-2.5 h-px bg-green-400 mr-0 group-hover:mr-2 transition-all duration-300" />
                                            {item.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 3: Tech Stack */}
                        <div className="lg:col-span-3 text-center md:text-left">
                            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-5">
                                {t.footer.techStack}
                            </h4>
                            <div className="flex flex-wrap justify-center md:justify-start gap-2">
                                {TECH_STACK.map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-3 py-1.5 text-xs font-medium rounded-lg bg-gray-900/90 border border-gray-800 text-gray-300 hover:border-green-500/50 hover:text-green-400 transition-colors"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Column 4: Availability Card */}
                        <div className="lg:col-span-3">
                            <div className="p-5 rounded-2xl bg-gray-900/80 border border-gray-800 space-y-4 text-center md:text-left">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                                    </span>
                                    {t.footer.availability.badge}
                                </div>

                                <div>
                                    <h4 className="text-base font-semibold text-white">
                                        {t.footer.availability.title}
                                    </h4>
                                    <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">
                                        {t.footer.availability.desc}
                                    </p>
                                </div>

                                <div className="flex items-center justify-center md:justify-start gap-1.5 text-xs text-gray-500">
                                    <MapPin className="w-3.5 h-3.5 text-green-500 shrink-0" />
                                    <span>{t.footer.availability.location}</span>
                                </div>

                                <a
                                    href="#contact"
                                    className="w-full inline-flex items-center justify-center gap-2 bg-linear-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-all duration-300 shadow-lg shadow-green-600/20 group"
                                >
                                    <span>{t.footer.availability.cta}</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="border-t border-gray-800/80 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <p className="text-gray-500 text-sm text-center sm:text-left">
                            &copy; {year} <span className="text-white font-medium">Pure Paul</span>. {t.footer.rights}
                        </p>

                        <div className="flex items-center gap-5 text-sm text-gray-500">
                            <button
                                type="button"
                                onClick={() => setActiveModal('privacy')}
                                className="hover:text-green-400 transition-colors cursor-pointer"
                            >
                                {t.footer.privacy}
                            </button>
                            <button
                                type="button"
                                onClick={() => setActiveModal('terms')}
                                className="hover:text-green-400 transition-colors cursor-pointer"
                            >
                                {t.footer.terms}
                            </button>
                            <button
                                type="button"
                                onClick={scrollToTop}
                                aria-label={t.footer.backToTop}
                                title={t.footer.backToTop}
                                className="p-2 rounded-lg bg-gray-900 border border-gray-800 text-gray-400 hover:text-green-400 hover:border-green-500/50 transition-colors cursor-pointer"
                            >
                                <ArrowUp className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Modal Privacy Policy & Terms of Service */}
            <AnimatePresence>
                {activeModal && modalData && (
                    <motion.div
                        className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setActiveModal(null)}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="legal-modal-title"
                    >
                        <motion.div
                            className="relative w-full max-w-lg max-h-[85vh] flex flex-col rounded-2xl bg-gray-900 border border-gray-800 shadow-2xl overflow-hidden"
                            initial={{ opacity: 0, scale: 0.94, y: 16 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.94, y: 16 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-green-500/10 text-green-400">
                                        {activeModal === 'privacy' ? (
                                            <ShieldCheck className="w-5 h-5" />
                                        ) : (
                                            <FileText className="w-5 h-5" />
                                        )}
                                    </div>
                                    <div>
                                        <h3 id="legal-modal-title" className="text-lg font-bold text-white">
                                            {modalData.title}
                                        </h3>
                                        <p className="text-xs text-gray-400">{modalData.updated}</p>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setActiveModal(null)}
                                    aria-label={t.footer.legal.close}
                                    className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors cursor-pointer"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="px-6 py-5 space-y-5 overflow-y-auto text-sm text-gray-300 leading-relaxed">
                                {modalData.sections.map((section) => (
                                    <div key={section.heading} className="space-y-1.5">
                                        <h4 className="font-semibold text-white">{section.heading}</h4>
                                        <p className="text-gray-400">{section.body}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="px-6 py-4 border-t border-gray-800 flex justify-end bg-gray-950/50">
                                <button
                                    type="button"
                                    onClick={() => setActiveModal(null)}
                                    className="px-5 py-2 rounded-lg bg-green-600 hover:bg-green-500 text-white text-sm font-medium transition-colors cursor-pointer"
                                >
                                    {t.footer.legal.close}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

export default Footer;
