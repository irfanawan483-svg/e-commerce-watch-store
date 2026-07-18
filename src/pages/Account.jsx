import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Account() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [success, setSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSuccess(true);
        setTimeout(() => setSuccess(false), 5000);
    };

    return (
        <div className="min-h-screen pt-28 pb-16 flex items-center justify-center px-5 relative overflow-hidden">
            {/* Background accents */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full filter blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/5 rounded-full filter blur-3xl" />

            {/* Auth Card */}
            <div className="relative z-10 w-full max-w-md glass rounded-2xl p-8 border border-outline-variant/30 text-center space-y-6 shadow-2xl">
                {/* Brand */}
                <div className="space-y-1">
                    <h1 className="font-playfair text-3xl font-extrabold text-on-surface">Prime Time</h1>
                    <p className="text-gold font-montserrat text-xs tracking-[0.25em] uppercase">
                        Horological Excellence
                    </p>
                </div>

                {success && (
                    <div className="p-3 bg-gold/10 border border-gold/30 text-gold text-xs font-montserrat rounded">
                        {isLogin ? 'Successfully items synchronized.' : 'Registration request filed successfully.'}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                    {!isLogin && (
                        <div>
                            <label className="text-outline text-[11px] uppercase tracking-wider block mb-1 font-montserrat font-semibold">
                                Full Name
                            </label>
                            <input
                                required
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-surface-container border border-outline-variant/40 rounded py-2 px-3 text-on-surface font-montserrat text-sm focus:outline-none focus:border-gold"
                            />
                        </div>
                    )}

                    <div>
                        <label className="text-outline text-[11px] uppercase tracking-wider block mb-1 font-montserrat font-semibold">
                            Email Address
                        </label>
                        <input
                            required
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-surface-container border border-outline-variant/40 rounded py-2 px-3 text-on-surface font-montserrat text-sm focus:outline-none focus:border-gold"
                        />
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <label className="text-outline text-[11px] uppercase tracking-wider block font-montserrat font-semibold">
                                Password
                            </label>
                            {isLogin && (
                                <a
                                    href="#"
                                    onClick={(e) => e.preventDefault()}
                                    className="text-xs text-outline hover:text-gold transition-colors font-montserrat font-semibold"
                                >
                                    Forgot password?
                                </a>
                            )}
                        </div>
                        <input
                            required
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-surface-container border border-outline-variant/40 rounded py-2 px-3 text-on-surface font-montserrat text-sm focus:outline-none focus:border-gold"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gold hover:bg-gold-light text-obsidian py-3 mt-2 font-montserrat text-xs tracking-wider uppercase font-bold transition-all rounded-sm shadow-md"
                    >
                        {isLogin ? 'Client Access' : 'Create Account'}
                    </button>
                </form>

                {/* Toggle */}
                <div className="text-xs font-montserrat text-on-surface-variant pt-2 border-t border-outline-variant/15 flex flex-col gap-2 justify-center">
                    <p>
                        {isLogin ? "Not part of the collector's circle? " : 'Existing account holder? '}
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-gold font-semibold hover:underline inline ml-1"
                        >
                            {isLogin ? 'Register Here' : 'Log In'}
                        </button>
                    </p>
                    <p className="text-[10px] text-outline pt-2 leading-relaxed">
                        By creating an account, you agree to Prime Time&apos;s{' '}
                        <Link to="/contact" className="underline hover:text-gold">
                            Terms of Service
                        </Link>{' '}
                        and{' '}
                        <Link to="/contact" className="underline hover:text-gold">
                            Privacy Policy
                        </Link>
                        .
                    </p>
                    <p className="text-[10px] text-outline pt-3">
                        Need assistance?{' '}
                        <Link to="/contact" className="text-gold hover:underline">
                            Contact our Concierge
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
