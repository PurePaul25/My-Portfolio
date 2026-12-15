import { useState, useEffect, useLayoutEffect, useRef, useId } from 'react';
import '../../index.css';

const LANGUAGES = [
    {
        code: 'en',
        short: 'EN',
        label: 'English',
        htmlLang: 'en',
    },
    {
        code: 'vi',
        short: 'VI',
        label: 'Tiếng Việt',
        displayLabel: 'Tiếng Việt',
        htmlLang: 'vi',
    },
    {
        code: 'ja',
        short: 'JA',
        label: '日本語',
        htmlLang: 'ja',
    },
];

export default function LanguageSelector({ language, onChange }) {
    const [isOpen, setIsOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const [outgoingLabel, setOutgoingLabel] = useState(null);
    const [animateInKey, setAnimateInKey] = useState(0);
    const [liveText, setLiveText] = useState('');

    const uid = useId();
    const wrapperRef = useRef(null);
    const btnRef = useRef(null);
    const listRef = useRef(null);
    const labelBoxRef = useRef(null);
    const activeLabelRef = useRef(null);
    const globeRef = useRef(null);
    const outTimerRef = useRef(null);

    const currentIndex = Math.max(
        0,
        LANGUAGES.findIndex((item) => item.code === language),
    );
    const currentLang = LANGUAGES[currentIndex];

    // Tự động co giãn chiều rộng nút theo chữ ngôn ngữ hiện tại
    const fitWidth = () => {
        if (labelBoxRef.current && activeLabelRef.current) {
            labelBoxRef.current.style.width = `${activeLabelRef.current.offsetWidth}px`;
        }
    };

    useLayoutEffect(() => {
        fitWidth();
    }, [language]);

    useEffect(() => {
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(fitWidth);
        }
        return () => clearTimeout(outTimerRef.current);
    }, []);

    // Đóng khi click ra ngoài
    useEffect(() => {
        const handleOutside = (e) => {
            if (isOpen && wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('pointerdown', handleOutside, true);
        return () => document.removeEventListener('pointerdown', handleOutside, true);
    }, [isOpen]);

    const openMenu = () => {
        setIsOpen(true);
        setActiveIndex(currentIndex);
        requestAnimationFrame(() => listRef.current?.focus({ preventScroll: true }));
    };

    const closeMenu = (returnFocus = false) => {
        setIsOpen(false);
        if (returnFocus) {
            btnRef.current?.focus({ preventScroll: true });
        }
    };

    const triggerGlobeSpin = () => {
        const el = globeRef.current;
        if (!el) return;
        el.classList.remove('is-spin');
        void el.offsetWidth; // Force reflow để chạy lại animation
        el.classList.add('is-spin');
    };

    const pickLanguage = (idx) => {
        const next = LANGUAGES[idx];
        closeMenu(true);
        if (!next || next.code === language) return;

        // Hiệu ứng trượt chữ cũ ra & chữ mới vào
        setOutgoingLabel({ label: currentLang.label, htmlLang: currentLang.htmlLang });
        setAnimateInKey((k) => k + 1);
        clearTimeout(outTimerRef.current);
        outTimerRef.current = setTimeout(() => setOutgoingLabel(null), 420);

        triggerGlobeSpin();
        setLiveText(`Language: ${next.label}`);
        onChange(next.code);
    };

    const handleButtonKeyDown = (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            openMenu();
        }
    };

    const handleListKeyDown = (e) => {
        const len = LANGUAGES.length;
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActiveIndex((prev) => (prev + 1) % len);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActiveIndex((prev) => (prev - 1 + len) % len);
        } else if (e.key === 'Home') {
            e.preventDefault();
            setActiveIndex(0);
        } else if (e.key === 'End') {
            e.preventDefault();
            setActiveIndex(len - 1);
        } else if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            pickLanguage(activeIndex);
        } else if (e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            closeMenu(true);
        } else if (e.key === 'Tab') {
            closeMenu(false);
        }
    };

    const clipId = `${uid}-clip`;
    const listId = `${uid}-list`;

    return (
        <div className={`lang-ux ${isOpen ? 'is-open' : ''}`} ref={wrapperRef}>
            <button
                ref={btnRef}
                type="button"
                className="lang-btn"
                aria-haspopup="listbox"
                aria-expanded={isOpen}
                aria-controls={listId}
                aria-label="Select language"
                onClick={() => (isOpen ? closeMenu(false) : openMenu())}
                onKeyDown={handleButtonKeyDown}
            >
                <span className="lang-globe" ref={globeRef} aria-hidden="true">
                    <svg viewBox="0 0 22 22">
                        <defs>
                            <clipPath id={clipId}>
                                <circle cx="11" cy="11" r="8.6" />
                            </clipPath>
                        </defs>
                        <circle cx="11" cy="11" r="8.6" />
                        <g clipPath={`url(#${clipId})`}>
                            <g className="mer">
                                <path d="M-13 2.4c-4.2 2.6-4.2 14.6 0 17.2M-13 2.4c4.2 2.6 4.2 14.6 0 17.2M-5 2.4c-4.2 2.6-4.2 14.6 0 17.2M-5 2.4c4.2 2.6 4.2 14.6 0 17.2M3 2.4c-4.2 2.6-4.2 14.6 0 17.2M3 2.4c4.2 2.6 4.2 14.6 0 17.2M11 2.4c-4.2 2.6-4.2 14.6 0 17.2M11 2.4c4.2 2.6 4.2 14.6 0 17.2M19 2.4c-4.2 2.6-4.2 14.6 0 17.2M19 2.4c4.2 2.6 4.2 14.6 0 17.2M27 2.4c-4.2 2.6-4.2 14.6 0 17.2M27 2.4c4.2 2.6 4.2 14.6 0 17.2" />
                            </g>
                            <path d="M2.6 8.2h16.8M2.6 13.8h16.8" />
                        </g>
                    </svg>
                </span>

                <span className="lang-label" ref={labelBoxRef}>
                    {outgoingLabel && (
                        <span className="is-out" lang={outgoingLabel.htmlLang} aria-hidden="true">
                            {outgoingLabel.label}
                        </span>
                    )}
                    <span
                        key={animateInKey}
                        ref={activeLabelRef}
                        lang={currentLang.htmlLang}
                        className={animateInKey > 0 ? 'is-in' : ''}
                    >
                        <span className="hidden sm:inline">{currentLang.label}</span>

                        <span className="sm:hidden">{currentLang.short}</span>
                    </span>
                </span>

                <svg className="lang-chevron" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M3 4.6 6 7.6l3-3" />
                </svg>
            </button>

            <ul
                id={listId}
                ref={listRef}
                className="lang-panel"
                role="listbox"
                aria-label="Language"
                aria-activedescendant={isOpen ? `${uid}-opt-${activeIndex}` : undefined}
                tabIndex={-1}
                onKeyDown={handleListKeyDown}
            >
                {LANGUAGES.map((item, idx) => (
                    <li
                        key={item.code}
                        id={`${uid}-opt-${idx}`}
                        role="option"
                        lang={item.htmlLang}
                        aria-selected={item.code === language}
                        className={`lang-opt ${isOpen && activeIndex === idx ? 'is-act' : ''}`}
                        style={{ '--i': idx }}
                        onClick={() => pickLanguage(idx)}
                        onPointerEnter={() => isOpen && setActiveIndex(idx)}
                    >
                        <span>{item.label}</span>
                        <em>{item.short}</em>
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                            <path d="M3.5 8.5l3 3 6-6.5" />
                        </svg>
                    </li>
                ))}
            </ul>

            <p className="lang-live" role="status">
                {liveText}
            </p>
        </div>
    );
}
