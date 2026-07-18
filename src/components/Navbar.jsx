import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartCount, toggleCartDrawer } from '../store/cartSlice';
import { selectWishlistCount } from '../store/wishlistSlice';
import SearchBar from './SearchBar';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const cartCount = useSelector(selectCartCount);
    const wishlistCount = useSelector(selectWishlistCount);
    const dispatch = useDispatch();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
        setIsSearchOpen(false);
    }, [location]);

    const navLinks = [
        { to: '/', label: 'Home' },
        { to: '/shop', label: 'Shop' },
        { to: '/wishlist', label: 'Wishlist' },
        { to: '/contact', label: 'Contact' },
    ];

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                        ? 'py-3 glass shadow-lg shadow-black/20'
                        : 'py-5 bg-transparent'
                    }`}
            >
                <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-20 flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <span className="material-icons text-gold text-3xl transition-transform duration-300 group-hover:rotate-12">
                            watch
                        </span>
                        <div>
                            <h1 className="font-playfair text-xl font-bold tracking-wide text-on-surface">
                                Prime Time
                            </h1>
                            <p className="text-[10px] tracking-[0.2em] text-on-surface-variant font-montserrat uppercase">
                                Horology
                            </p>
                        </div>
                    </Link>

                    {/* Desktop Nav Links */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                className={`relative font-montserrat text-sm tracking-[0.08em] uppercase transition-colors duration-300 ${location.pathname === link.to
                                        ? 'text-gold'
                                        : 'text-on-surface-variant hover:text-gold'
                                    }`}
                            >
                                {link.label}
                                {location.pathname === link.to && (
                                    <span className="absolute -bottom-1 left-0 right-0 h-[1px] bg-gradient-gold" />
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* Desktop Actions */}
                    <div className="hidden lg:flex items-center gap-4">
                        <button
                            onClick={() => setIsSearchOpen(!isSearchOpen)}
                            className="p-2 text-on-surface-variant hover:text-gold transition-colors duration-300"
                            aria-label="Search"
                        >
                            <span className="material-icons text-xl">search</span>
                        </button>
                        <Link
                            to="/wishlist"
                            className="relative p-2 text-on-surface-variant hover:text-gold transition-colors duration-300"
                            aria-label="Wishlist"
                        >
                            <span className="material-icons text-xl">favorite_border</span>
                            {wishlistCount > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gold text-obsidian text-[10px] font-bold rounded-full flex items-center justify-center">
                                    {wishlistCount}
                                </span>
                            )}
                        </Link>
                        <button
                            onClick={() => dispatch(toggleCartDrawer())}
                            className="relative p-2 text-on-surface-variant hover:text-gold transition-colors duration-300"
                            aria-label="Cart"
                        >
                            <span className="material-icons text-xl">shopping_bag</span>
                            {cartCount > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gold text-obsidian text-[10px] font-bold rounded-full flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                        <Link
                            to="/account"
                            className="p-2 text-on-surface-variant hover:text-gold transition-colors duration-300"
                            aria-label="Account"
                        >
                            <span className="material-icons text-xl">person_outline</span>
                        </Link>
                    </div>

                    {/* Mobile Actions */}
                    <div className="flex lg:hidden items-center gap-2">
                        <button
                            onClick={() => setIsSearchOpen(!isSearchOpen)}
                            className="p-2 text-on-surface-variant hover:text-gold transition-colors"
                            aria-label="Search"
                        >
                            <span className="material-icons text-xl">search</span>
                        </button>
                        <button
                            onClick={() => dispatch(toggleCartDrawer())}
                            className="relative p-2 text-on-surface-variant hover:text-gold transition-colors"
                            aria-label="Cart"
                        >
                            <span className="material-icons text-xl">shopping_bag</span>
                            {cartCount > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gold text-obsidian text-[10px] font-bold rounded-full flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="p-2 text-on-surface-variant hover:text-gold transition-colors"
                            aria-label="Menu"
                        >
                            <span className="material-icons text-2xl">
                                {isMobileMenuOpen ? 'close' : 'menu'}
                            </span>
                        </button>
                    </div>
                </div>

                {/* Search Bar Dropdown */}
                {isSearchOpen && (
                    <div className="animate-fade-in-up px-5 md:px-10 lg:px-20 pb-4 pt-2 max-w-[1440px] mx-auto">
                        <SearchBar onClose={() => setIsSearchOpen(false)} />
                    </div>
                )}
            </nav>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-40 lg:hidden">
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => setIsMobileMenuOpen(false)}
                    />
                    <div className="absolute right-0 top-0 h-full w-72 bg-surface-container border-l border-outline-variant/30 p-8 pt-24 animate-slide-in-right">
                        <div className="flex flex-col gap-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className={`font-montserrat text-sm tracking-[0.1em] uppercase transition-colors duration-300 ${location.pathname === link.to
                                            ? 'text-gold'
                                            : 'text-on-surface-variant hover:text-gold'
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="border-t border-outline-variant/30 pt-6 flex flex-col gap-4">
                                <Link
                                    to="/wishlist"
                                    className="flex items-center gap-3 text-on-surface-variant hover:text-gold transition-colors text-sm tracking-wider uppercase"
                                >
                                    <span className="material-icons text-lg">favorite_border</span>
                                    Wishlist
                                    {wishlistCount > 0 && (
                                        <span className="ml-auto w-5 h-5 bg-gold text-obsidian text-[10px] font-bold rounded-full flex items-center justify-center">
                                            {wishlistCount}
                                        </span>
                                    )}
                                </Link>
                                <Link
                                    to="/account"
                                    className="flex items-center gap-3 text-on-surface-variant hover:text-gold transition-colors text-sm tracking-wider uppercase"
                                >
                                    <span className="material-icons text-lg">person_outline</span>
                                    Account
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
