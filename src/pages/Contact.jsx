import { useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';

export default function Contact() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        subject: 'General Inquiry',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setForm({ name: '', email: '', subject: 'General Inquiry', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
    };

    return (
        <div className="pt-28 pb-20">
            <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-20">
                {/* Breadcrumb */}
                <div className="mb-8">
                    <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />
                </div>

                {/* Heading */}
                <div className="mb-16">
                    <h1 className="font-playfair text-4xl md:text-5xl font-bold text-on-surface">
                        Connect with Excellence
                    </h1>
                    <p className="text-on-surface-variant font-montserrat mt-2 max-w-xl text-sm md:text-base leading-relaxed">
                        Whether you are seeking a rare vintage timepiece or require expert servicing for your collection, our specialists are at your disposal.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    {/* Info Details Left Column */}
                    <div className="lg:col-span-5 space-y-12">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Concierge details */}
                            <div className="space-y-4">
                                <h3 className="font-playfair text-xl font-semibold text-on-surface">Global Concierge</h3>
                                <div className="font-montserrat text-sm text-on-surface-variant space-y-2">
                                    <p>
                                        <span className="text-gold block font-semibold text-xs tracking-wider uppercase mb-1">Telephone</span>
                                        +1 (800) PRIME-TIME
                                    </p>
                                    <p>
                                        <span className="text-gold block font-semibold text-xs tracking-wider uppercase mb-1">Email</span>
                                        concierge@primetime.com
                                    </p>
                                    <p>
                                        <span className="text-gold block font-semibold text-xs tracking-wider uppercase mb-1">Service Hours</span>
                                        Mon – Sat: 10:00 – 19:00
                                    </p>
                                </div>
                            </div>

                            {/* Showrooms */}
                            <div className="space-y-4">
                                <h3 className="font-playfair text-xl font-semibold text-on-surface">Find a Showroom</h3>
                                <div className="font-montserrat text-sm text-on-surface-variant space-y-3">
                                    <div>
                                        <span className="text-gold block font-semibold text-xs tracking-wider uppercase mb-1">New York Flagship</span>
                                        Fifth Avenue, Manhattan
                                    </div>
                                    <div>
                                        <span className="text-gold block font-semibold text-xs tracking-wider uppercase mb-1">Geneva Atelier</span>
                                        Rue du Rhône, Switzerland
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Social details */}
                        <div className="space-y-4">
                            <h3 className="font-playfair text-xl font-semibold text-on-surface">Follow the Heritage</h3>
                            <div className="flex gap-4">
                                {[
                                    { label: 'Instagram', icon: 'public' },
                                    { label: 'YouTube', icon: 'video_library' },
                                    { label: 'LinkedIn', icon: 'article' },
                                ].map((social) => (
                                    <a
                                        key={social.label}
                                        href="#"
                                        onClick={(e) => e.preventDefault()}
                                        className="flex items-center gap-2 px-4 py-2 border border-outline-variant/35 rounded-lg text-sm font-montserrat text-on-surface-variant hover:text-gold hover:border-gold/50 transition-colors"
                                    >
                                        <span className="material-icons text-base text-gold">{social.icon}</span>
                                        {social.label}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Form Inquiry Box Column */}
                    <div className="lg:col-span-7">
                        <div className="glass rounded-xl p-8 space-y-6">
                            <h3 className="font-playfair text-2xl font-bold text-on-surface">Inquiry Form</h3>

                            {submitted && (
                                <div className="p-4 bg-gold/10 border border-gold/40 text-gold rounded font-montserrat text-sm text-center">
                                    Thank you. Your message has been routed to our global curators team. We will call you within 2 business hours.
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-outline text-xs uppercase tracking-wider block mb-2 font-montserrat font-semibold">Your Name</label>
                                        <input
                                            required
                                            type="text"
                                            value={form.name}
                                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                                            className="w-full bg-surface-container border border-outline-variant/30 rounded py-2.5 px-3 text-on-surface font-montserrat text-sm focus:outline-none focus:border-gold"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-outline text-xs uppercase tracking-wider block mb-2 font-montserrat font-semibold">Email</label>
                                        <input
                                            required
                                            type="email"
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                            className="w-full bg-surface-container border border-outline-variant/30 rounded py-2.5 px-3 text-on-surface font-montserrat text-sm focus:outline-none focus:border-gold"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-outline text-xs uppercase tracking-wider block mb-2 font-montserrat font-semibold">Subject</label>
                                    <select
                                        value={form.subject}
                                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                                        className="w-full bg-surface-container border border-outline-variant/30 rounded py-2.5 px-3 text-on-surface font-montserrat text-sm focus:outline-none focus:border-gold"
                                    >
                                        <option>General Inquiry</option>
                                        <option>Bespoke Customization</option>
                                        <option>Antique Restoration</option>
                                        <option>Private Showroom Viewing</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="text-outline text-xs uppercase tracking-wider block mb-2 font-montserrat font-semibold font-montserrat font-semibold">Inquiry details</label>
                                    <textarea
                                        required
                                        rows="5"
                                        value={form.message}
                                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                                        className="w-full bg-surface-container border border-outline-variant/30 rounded py-2.5 px-3 text-on-surface font-montserrat text-sm focus:outline-none focus:border-gold resize-none"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-gold hover:bg-gold-light text-obsidian py-3.5 font-montserrat text-xs tracking-wider uppercase font-bold transition-colors rounded-sm"
                                >
                                    Send Inquiry
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
