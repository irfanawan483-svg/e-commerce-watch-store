import { Link } from 'react-router-dom';
import products from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Home() {
    // Select a few featured watches for the home page recommendations
    const featuredWatches = products.filter(p => p.featured).slice(0, 4);

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-5 md:px-10 lg:px-20 py-20">
                {/* Background Image / Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1622434641406-a158123450f9?w=1600&h=900&fit=crop"
                        alt="Luxury Watch Background"
                        className="w-full h-full object-cover opacity-30 transform scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-obsidian/90 via-obsidian/70 to-obsidian" />
                </div>

                {/* Content */}
                <div className="relative z-10 max-w-[1000px] w-full text-center space-y-6 animate-fade-in-up">
                    <span className="font-montserrat text-xs tracking-[0.25em] uppercase text-gold font-semibold">
                        ESTABLISHED 1884
                    </span>
                    <h1 className="font-playfair text-5xl md:text-7xl font-bold leading-tight text-on-surface">
                        Timeless Craftsmanship
                    </h1>
                    <p className="font-montserrat text-base md:text-lg text-on-surface-variant max-w-xl mx-auto leading-relaxed">
                        Discover the New Collection. Where traditional horological expertise meets modern avant-garde design. Precision in every second.
                    </p>
                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            to="/shop"
                            className="px-8 py-4 bg-gold text-obsidian font-montserrat text-sm tracking-wider uppercase font-bold
                hover:bg-gold-light transition-all duration-300 rounded-sm w-full sm:w-auto"
                        >
                            Explore Collection
                        </Link>
                        <Link
                            to="/contact"
                            className="px-8 py-4 border border-gold/40 text-gold font-montserrat text-sm tracking-wider uppercase font-bold
                hover:bg-gold/10 transition-all duration-300 rounded-sm w-full sm:w-auto text-center"
                        >
                            Request Viewing
                        </Link>
                    </div>
                </div>
            </section>

            {/* Special Acquisition Event Banner */}
            <section className="bg-surface-container py-12 border-y border-outline-variant/20">
                <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-20 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="space-y-2">
                        <h3 className="font-playfair text-xl md:text-2xl font-semibold text-on-surface">
                            Special Acquisition Event
                        </h3>
                        <p className="text-on-surface-variant text-sm font-montserrat">
                            Complimentary luxury leather travel case with every premier horology watch addition.
                        </p>
                    </div>
                    <Link
                        to="/shop"
                        className="flex items-center gap-2 text-gold font-montserrat text-sm tracking-wider uppercase font-semibold
              hover:text-gold-light transition-colors group"
                    >
                        View Offer
                        <span className="material-icons text-sm transition-transform duration-300 group-hover:translate-x-1">
                            arrow_forward
                        </span>
                    </Link>
                </div>
            </section>

            {/* Category Collections Section */}
            <section className="py-20 px-5 md:px-10 lg:px-20 max-w-[1440px] mx-auto">
                <div className="text-center mb-16">
                    <span className="font-montserrat text-xs tracking-[0.2em] uppercase text-outline mb-2 block">
                        Curated Categories
                    </span>
                    <h2 className="font-playfair text-3xl md:text-4xl font-bold text-on-surface">
                        Select Your Lifestyle
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            title: 'Luxury',
                            desc: 'Precious metals & jewels',
                            img: 'https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=600&h=400&fit=crop',
                            to: '/shop?category=luxury',
                        },
                        {
                            title: 'Sport',
                            desc: 'Engineered for endurance',
                            img: 'https://images.unsplash.com/photo-1509941943102-10c232535736?w=600&h=400&fit=crop',
                            to: '/shop?category=sport',
                        },
                        {
                            title: 'Classic',
                            desc: 'Timeless dress watches',
                            img: 'https://images.unsplash.com/photo-1604242692760-2f7b0c26856d?w=600&h=400&fit=crop',
                            to: '/shop?category=classic',
                        },
                    ].map((cat, idx) => (
                        <Link
                            key={idx}
                            to={cat.to}
                            className="relative group h-96 overflow-hidden rounded-xl border border-outline-variant/20 block"
                        >
                            <img
                                src={cat.img}
                                alt={cat.title}
                                className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
                            <div className="absolute bottom-6 left-6 right-6">
                                <span className="font-montserrat text-xs tracking-widest text-gold uppercase block mb-1">
                                    Collection
                                </span>
                                <h3 className="font-playfair text-2xl font-semibold text-on-surface group-hover:text-gold transition-colors">
                                    {cat.title}
                                </h3>
                                <p className="text-on-surface-variant text-sm font-montserrat mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    {cat.desc}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Horological Recommendations Section */}
            <section className="py-20 bg-surface-container/30 px-5 md:px-10 lg:px-20 border-t border-outline-variant/10">
                <div className="max-w-[1440px] mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                        <div>
                            <span className="font-montserrat text-xs tracking-[0.2em] uppercase text-gold mb-2 block">
                                Featured Masters
                            </span>
                            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-on-surface">
                                Horological Recommendations
                            </h2>
                        </div>
                        <Link
                            to="/shop"
                            className="flex items-center gap-2 text-gold font-montserrat text-sm tracking-wider uppercase font-semibold
                hover:text-gold-light transition-colors group"
                        >
                            All Timepieces
                            <span className="material-icons text-sm transition-transform duration-300 group-hover:translate-x-1">
                                arrow_forward
                            </span>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {featuredWatches.map((product, index) => (
                            <ProductCard key={product.id} product={product} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Legacy and Heritage Section */}
            <section className="py-20 px-5 md:px-10 lg:px-20 max-w-[1440px] mx-auto border-t border-outline-variant/10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-6">
                        <span className="font-montserrat text-xs tracking-[0.25em] uppercase text-gold font-semibold">
                            OUR LEGACY OF PRECISION
                        </span>
                        <h2 className="font-playfair text-3xl md:text-5xl font-bold leading-tight text-on-surface">
                            Crafting Excellence Since 1884
                        </h2>
                        <p className="text-on-surface-variant font-montserrat text-base leading-relaxed">
                            Every single timepiece is subjected to a rigorous 500-hour testing phase before it earns the right to be hand-delivered to its custodian. We preserve the art of traditional watchmaking while leading the industry with innovative titanium materials and skeletonized complications.
                        </p>
                        <div className="grid grid-cols-2 gap-8 pt-6">
                            <div className="border-l-2 border-gold pl-4">
                                <p className="font-playfair text-4xl font-bold text-gold">12</p>
                                <p className="text-on-surface-variant text-xs font-montserrat uppercase tracking-wider mt-1">
                                    Global Boutiques
                                </p>
                            </div>
                            <div className="border-l-2 border-gold pl-4">
                                <p className="font-playfair text-4xl font-bold text-gold">150+</p>
                                <p className="text-on-surface-variant text-xs font-montserrat uppercase tracking-wider mt-1">
                                    Unique Patents
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-gold/5 rounded-xl filter blur-xl transform translate-x-4 translate-y-4" />
                        <img
                            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop"
                            alt="Watch Movement Machinery"
                            className="relative z-10 w-full h-auto object-cover rounded-xl border border-outline-variant/35 shadow-2xl"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
}
