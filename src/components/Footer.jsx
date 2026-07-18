import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Footer() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email.trim()) {
            setSubscribed(true);
            setEmail('');
            setTimeout(() => setSubscribed(false), 3000);
        }
    };

    return (
        <footer className="bg-surface-container-lowest border-t border-outline-variant/20">
            <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-20 py-16 lg:py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <span className="material-icons text-gold text-2xl">watch</span>
                            <span className="font-playfair text-lg font-bold text-on-surface">
                                Prime Time
                            </span>
                        </Link>
                        <p className="text-on-surface-variant text-sm leading-relaxed font-montserrat">
                            The ultimate destination for horological enthusiasts and collectors of fine mechanics. Precision is our passion.
                        </p>
                    </div>

                    {/* Brand Story */}
                    <div>
                        <h4 className="font-montserrat text-xs tracking-[0.1em] uppercase text-gold mb-6 font-semibold">
                            Brand Story
                        </h4>
                        <ul className="space-y-3">
                            {['Heritage', 'Craftsmanship', 'Innovation', 'Boutiques'].map((item) => (
                                <li key={item}>
                                    <Link
                                        to="/shop"
                                        className="text-on-surface-variant text-sm font-montserrat hover:text-gold transition-colors duration-300"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-montserrat text-xs tracking-[0.1em] uppercase text-gold mb-6 font-semibold">
                            Quick Links
                        </h4>
                        <ul className="space-y-3">
                            {[
                                { label: 'Service', to: '/contact' },
                                { label: 'Warranty', to: '/contact' },
                                { label: 'Boutiques', to: '/contact' },
                                { label: 'Our Collection', to: '/shop' },
                            ].map((item) => (
                                <li key={item.label}>
                                    <Link
                                        to={item.to}
                                        className="text-on-surface-variant text-sm font-montserrat hover:text-gold transition-colors duration-300"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-montserrat text-xs tracking-[0.1em] uppercase text-gold mb-6 font-semibold">
                            Newsletter Signup
                        </h4>
                        <p className="text-on-surface-variant text-sm mb-4 font-montserrat">
                            Join our private circle for early access to limited edition releases.
                        </p>
                        <form onSubmit={handleSubscribe} className="flex gap-2">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                className="flex-1 bg-surface-container border-b border-outline-variant/40 py-2 px-3
                  text-on-surface text-sm font-montserrat placeholder:text-outline
                  focus:outline-none focus:border-gold transition-colors"
                            />
                            <button
                                type="submit"
                                className="px-4 py-2 bg-gold text-obsidian font-montserrat text-xs tracking-wider uppercase font-semibold
                  hover:bg-gold-light transition-colors duration-300 rounded-sm"
                            >
                                {subscribed ? '✓' : 'Join'}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-16 pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-outline text-xs font-montserrat">
                        © 2024 Prime Time Horology. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        {['Privacy', 'Terms', 'Ethics'].map((item) => (
                            <Link
                                key={item}
                                to="/contact"
                                className="text-outline text-xs font-montserrat hover:text-gold transition-colors duration-300"
                            >
                                {item}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
