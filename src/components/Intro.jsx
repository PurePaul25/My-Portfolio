import { useEffect, useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

function Intro({ onFinish }) {
    const { t } = useLanguage();
    const [displayedText, setDisplayedText] = useState('');
    const [lineIndex, setLineIndex] = useState(0);
    const [isDoneTyping, setIsDoneTyping] = useState(false);

    const lines = [t.intro.welcome, t.intro.explore];
    const currentLine = lines[lineIndex] || '';

    // Khóa cuộn trang khi Intro đang chạy + cho phép nhấn Esc để bỏ qua
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onFinish();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [onFinish]);

    // Typing animation (nhanh và gọn hơn)
    useEffect(() => {
        if (displayedText.length < currentLine.length) {
            const timer = setTimeout(() => {
                setDisplayedText(currentLine.slice(0, displayedText.length + 1));
            }, 35);
            return () => clearTimeout(timer);
        }

        if (lineIndex < lines.length - 1) {
            const timer = setTimeout(() => {
                setLineIndex((prev) => prev + 1);
                setDisplayedText('');
            }, 350);
            return () => clearTimeout(timer);
        }

        const timer = setTimeout(() => {
            setIsDoneTyping(true);
        }, 200);
        return () => clearTimeout(timer);
    }, [displayedText, lineIndex, currentLine, lines.length]);

    // Tự động thoát sau khi hoàn tất
    useEffect(() => {
        if (!isDoneTyping) return;
        const timer = setTimeout(() => {
            onFinish();
        }, 800);
        return () => clearTimeout(timer);
    }, [isDoneTyping, onFinish]);

    return (
        <motion.div
            className="fixed inset-0 flex items-center justify-center z-9999 bg-linear-to-br from-emerald-500 to-emerald-700"
            exit={{ y: '-100vh', opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
            {/* Content box */}
            <motion.div
                className="relative bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl px-8 py-10 md:px-12 md:py-12 max-w-md md:max-w-2xl w-11/12 text-center overflow-hidden"
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
            >
                {/* Khu vực chữ cố định chiều cao để không bị giật layout */}
                <div className="min-h-28 flex flex-col justify-center">
                    <h1 className="text-3xl md:text-4xl font-bold leading-relaxed pb-1 bg-linear-to-r from-emerald-500 to-emerald-700 bg-clip-text text-transparent">
                        {lineIndex === 0 ? displayedText : lines[0]}
                        {lineIndex === 0 && displayedText.length < currentLine.length && (
                            <span className="inline-block ml-0.5 text-emerald-600 animate-pulse">|</span>
                        )}
                    </h1>

                    {/* Giữ sẵn chỗ cho dòng 2 (min-h-7) để h1 không bị đẩy lên khi dòng 2 xuất hiện */}
                    <p className="text-base md:text-lg text-gray-600 font-medium min-h-7 mt-2">
                        {lineIndex >= 1 && (
                            <>
                                {displayedText}
                                {!isDoneTyping && displayedText.length < currentLine.length && (
                                    <span className="inline-block ml-0.5 text-emerald-600 animate-pulse">|</span>
                                )}
                            </>
                        )}
                    </p>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default Intro;
