import { useState } from 'react';
import { Mail, MapPin, Phone, User, MessageSquare, LoaderCircle, Send, Copy, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { useLanguage } from '../hooks/useLanguage';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const MY_EMAIL = 'phatlenguyenthanh4@gmail.com';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Contact() {
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleCopyEmail = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        try {
            await navigator.clipboard.writeText(MY_EMAIL);
            setCopied(true);
            toast.success('Đã sao chép email!');
            setTimeout(() => setCopied(false), 2000);
        } catch {
            toast.error('Không thể sao chép email');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch(`https://formsubmit.co/ajax/${MY_EMAIL}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    _subject: `[Portfolio] Tin nhắn mới từ ${formData.name}`,
                    _template: 'table',
                    _captcha: 'false',
                }),
            });

            const result = await response.json();

            if (!response.ok || result.success === 'false') {
                throw new Error(result.message || 'Send failed');
            }

            toast.success(t.contact.success);
            setFormData({ name: '', email: '', message: '' });
        } catch (error) {
            console.error('Contact form error:', error);
            toast.error(t.contact.error || 'Gửi thất bại, vui lòng thử lại sau!');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="relative py-20 px-4 md:px-6 bg-gray-950 text-white overflow-hidden">
            {/* Background Grid & Ambient Glow */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-size-[28px_28px]" />
            <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-green-500/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl" />

            <div className="relative z-10 max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-green-500">
                        {t.contact.title} <span className="text-white">{t.contact.lastTitle}</span>
                    </h2>
                    <p className="md:text-lg text-gray-400 mt-4 max-w-2xl mx-auto">{t.contact.description}</p>
                </div>

                <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                    {/* LEFT: Info Cards */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        className="lg:col-span-5 space-y-6"
                    >
                        <motion.p
                            variants={itemVariants}
                            className="text-gray-300 md:text-lg leading-relaxed text-center"
                        >
                            {t.contact.infoText}
                        </motion.p>

                        <motion.div variants={itemVariants} className="space-y-4">
                            {/* Email Card + Copy Button */}
                            <a
                                href={`mailto:${MY_EMAIL}`}
                                className="group flex items-center justify-between gap-3 p-4 rounded-xl bg-gray-900/70 border border-gray-800 hover:border-green-500/50 hover:bg-gray-900 transition-all duration-300"
                            >
                                <div className="flex items-center gap-4 min-w-0">
                                    <div className="p-3 rounded-lg bg-green-500/10 text-green-400 group-hover:bg-green-500 group-hover:text-white transition-colors shrink-0">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-xs uppercase tracking-wider text-gray-400">Email</p>
                                        <p className="text-sm sm:text-base font-medium text-gray-100 break-all">
                                            {MY_EMAIL}
                                        </p>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleCopyEmail}
                                    title="Copy email"
                                    className="p-2 rounded-lg text-gray-400 hover:text-green-400 hover:bg-gray-800 transition-colors cursor-pointer shrink-0"
                                    aria-label="Copy email"
                                >
                                    {copied ? (
                                        <Check className="w-4 h-4 text-green-400" />
                                    ) : (
                                        <Copy className="w-4 h-4" />
                                    )}
                                </button>
                            </a>

                            {/* Phone Card */}
                            <a
                                href="tel:+84902738705"
                                className="group flex items-center gap-4 p-4 rounded-xl bg-gray-900/70 border border-gray-800 hover:border-green-500/50 hover:bg-gray-900 transition-all duration-300"
                            >
                                <div className="p-3 rounded-lg bg-green-500/10 text-green-400 group-hover:bg-green-500 group-hover:text-white transition-colors shrink-0">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-wider text-gray-400">Phone</p>
                                    <p className="text-sm sm:text-base font-medium text-gray-100">+84 902 738 705</p>
                                </div>
                            </a>

                            {/* Location Card */}
                            <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-900/70 border border-gray-800">
                                <div className="p-3 rounded-lg bg-green-500/10 text-green-400 shrink-0">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-wider text-gray-400">Location</p>
                                    <p className="text-sm sm:text-base font-medium text-gray-100">
                                        Ho Chi Minh City, Vietnam
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* RIGHT: Contact Form */}
                    <motion.form
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="lg:col-span-7 bg-gray-900/80 backdrop-blur-md p-4 sm:p-8 rounded-2xl shadow-2xl border border-gray-800 space-y-5"
                    >
                        <div className="grid sm:grid-cols-2 gap-5">
                            {/* Name */}
                            <div className="space-y-2">
                                <label htmlFor="name" className="block text-sm font-medium text-gray-300">
                                    {t.contact.yourName}
                                </label>
                                <div className="relative group">
                                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-green-400 transition-colors" />
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Nguyen Van A"
                                        className="w-full bg-gray-950/70 text-white placeholder:text-gray-600 pl-11 pr-4 py-3 rounded-xl border border-gray-700/80 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="space-y-2">
                                <label htmlFor="email" className="block text-sm font-medium text-gray-300">
                                    {t.contact.yourEmail}
                                </label>
                                <div className="relative group">
                                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-green-400 transition-colors" />
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="example@email.com"
                                        className="w-full bg-gray-950/70 text-white placeholder:text-gray-600 pl-11 pr-4 py-3 rounded-xl border border-gray-700/80 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Message */}
                        <div className="space-y-2">
                            <label htmlFor="message" className="block text-sm font-medium text-gray-300">
                                {t.contact.message}
                            </label>
                            <div className="relative group">
                                <MessageSquare className="absolute left-3.5 top-3.5 w-5 h-5 text-gray-500 group-focus-within:text-green-400 transition-colors" />
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="5"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="..."
                                    className="w-full bg-gray-950/70 text-white placeholder:text-gray-600 pl-11 pr-4 py-3 rounded-xl border border-gray-700/80 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all resize-none"
                                    required
                                />
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full flex items-center justify-center gap-2 bg-linear-to-r from-green-600 to-emerald-600 text-white cursor-pointer font-semibold py-3.5 rounded-xl transition-all duration-300 hover:from-green-500 hover:to-emerald-500 hover:shadow-lg hover:shadow-green-600/25 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-green-500 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? (
                                <>
                                    <LoaderCircle className="w-5 h-5 animate-spin" />
                                    <span>{t.contact.sending}</span>
                                </>
                            ) : (
                                <>
                                    <Send className="w-4 h-4" />
                                    <span>{t.contact.send}</span>
                                </>
                            )}
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
}
