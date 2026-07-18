import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import products from '../data/products';
import ProductCard from '../components/ProductCard';
import Breadcrumb from '../components/Breadcrumb';
import { addToCart } from '../store/cartSlice';
import { toggleWishlist, selectIsInWishlist } from '../store/wishlistSlice';

export default function ProductDetails() {
    const { id } = useParams();
    const dispatch = useDispatch();

    // Find product by id, default to Chronograph XL (id: 7) as fallback
    const product = products.find((p) => p.id === parseInt(id)) || products.find((p) => p.id === 7);

    const isInWishlist = useSelector((state) => selectIsInWishlist(state, product.id));

    const [activeTab, setActiveTab] = useState('swiss');
    const [activeImage, setActiveImage] = useState(product.image);

    useEffect(() => {
        if (product) {
            setActiveImage(product.image);
        }
        window.scrollTo(0, 0);
    }, [product, id]);

    if (!product) {
        return (
            <div className="pt-32 text-center text-on-surface font-montserrat min-h-screen">
                <p>Timepiece not found</p>
                <Link to="/shop" className="text-gold underline mt-4 inline-block">
                    Return to Shop
                </Link>
            </div>
        );
    }

    // Related timepieces (Horological Companions)
    const relatedTimepieces = products
        .filter((p) => p.id !== product.id && p.category === product.category)
        .slice(0, 4);

    const tabsContent = {
        swiss: {
            title: 'Swiss Movement',
            details: product.specs.movement || 'Calibre 8900 Master Chronometer, certified by METAS. Resilient to magnetic fields up to 15,000 gauss.',
            icon: 'precision_manufacturing',
        },
        crystal: {
            title: 'Sapphire Crystal',
            details: product.specs.crystal || 'Scratch-resistant sapphire with double-sided anti-reflective treatment.',
            icon: 'lens',
        },
        water: {
            title: 'Water Resistant',
            details: product.specs.waterResistance || 'Engineered for depth. Certified up to 100 meters (330 feet) of ocean immersion.',
            icon: 'water',
        },
    };

    const expertVerdicts = [
        {
            author: 'James D.',
            text: '"The weight of the gold is significant without being cumbersome. The obsidian dial is truly the deepest black I\'ve ever seen on a watch. A remarkable addition to my collection."',
            rating: 5,
        },
        {
            author: 'Arthur L.',
            text: '"Exceptional craftsmanship. The box itself is a work of art. Highly recommended for anyone seeking a timeless heirloom."',
            rating: 5,
        },
    ];

    return (
        <div className="pt-28 pb-20">
            <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-20">
                {/* Breadcrumb */}
                <div className="mb-10">
                    <Breadcrumb
                        items={[
                            { label: 'Home', to: '/' },
                            { label: 'Shop', to: '/shop' },
                            { label: product.name },
                        ]}
                    />
                </div>

                {/* Main Product Info */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
                    {/* Images Gallery */}
                    <div className="lg:col-span-7 space-y-4">
                        <div className="aspect-square bg-surface-container rounded-xl overflow-hidden border border-outline-variant/20 relative">
                            <img
                                src={activeImage}
                                alt={product.name}
                                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                            />
                            <button
                                onClick={() => dispatch(toggleWishlist(product))}
                                className={`absolute top-4 right-4 p-3 rounded-full glass transition-colors z-10 ${isInWishlist ? 'text-gold' : 'text-white hover:text-gold'
                                    }`}
                            >
                                <span className="material-icons">{isInWishlist ? 'favorite' : 'favorite_border'}</span>
                            </button>
                        </div>

                        {/* Thumbnail selector */}
                        <div className="flex gap-4">
                            {product.images?.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImage(img)}
                                    className={`w-24 h-24 rounded-lg overflow-hidden border transition-all ${activeImage === img ? 'border-gold' : 'border-outline-variant/30 hover:border-gold/50'
                                        }`}
                                >
                                    <img src={img} alt={`${product.name} gallery ${idx}`} className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Specifications CTA */}
                    <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
                        <span className="font-montserrat text-xs tracking-[0.2em] text-gold font-semibold uppercase">
                            {product.brand}
                        </span>
                        <h1 className="font-playfair text-3xl md:text-5xl font-bold text-on-surface">
                            {product.name}
                        </h1>
                        <p className="text-2xl font-montserrat text-gold font-bold">
                            ${product.price.toLocaleString()}.00
                        </p>
                        <div className="border-t border-outline-variant/20 pt-6">
                            <p className="text-on-surface-variant text-sm font-montserrat leading-relaxed">
                                {product.description}
                            </p>
                        </div>

                        {/* Specs Quick Bullet Points */}
                        <div className="grid grid-cols-2 gap-4 py-4 border-y border-outline-variant/15 text-sm font-montserrat">
                            <div>
                                <span className="text-outline block text-xs uppercase tracking-wider">Movement</span>
                                <span className="text-on-surface font-semibold">{product.movement}</span>
                            </div>
                            <div>
                                <span className="text-outline block text-xs uppercase tracking-wider">Case Size</span>
                                <span className="text-on-surface font-semibold">{product.caseDiameter}</span>
                            </div>
                            <div>
                                <span className="text-outline block text-xs uppercase tracking-wider">Material</span>
                                <span className="text-on-surface font-semibold">{product.material}</span>
                            </div>
                            <div>
                                <span className="text-outline block text-xs uppercase tracking-wider">Water Resistance</span>
                                <span className="text-on-surface font-semibold">{product.waterResistance}</span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-4 pt-4">
                            <button
                                onClick={() => dispatch(addToCart(product))}
                                className="flex-1 bg-gold hover:bg-gold-light text-obsidian py-4 font-montserrat text-xs font-bold tracking-wider uppercase
                  transition-colors rounded-sm flex items-center justify-center gap-2"
                            >
                                <span className="material-icons text-base">shopping_bag</span>
                                Acquire Timepiece
                            </button>
                            <button
                                onClick={() => dispatch(toggleWishlist(product))}
                                className={`px-5 border transition-colors rounded-sm flex items-center justify-center ${isInWishlist ? 'border-gold text-gold bg-gold/5' : 'border-outline-variant/40 text-on-surface-variant hover:border-gold hover:text-gold'
                                    }`}
                            >
                                <span className="material-icons">{isInWishlist ? 'favorite' : 'favorite_border'}</span>
                            </button>
                        </div>

                        {/* Quality assurances badge */}
                        <p className="text-[11px] text-outline font-montserrat text-center pt-2">
                            ✓ Free Secure Insured Shipping • 5-Year Global Warranty • Boutique Pickup Available
                        </p>
                    </div>
                </div>

                {/* Fine Details Tabs Section */}
                <div className="border-t border-outline-variant/20 pt-16 mb-24">
                    <div className="text-center mb-12">
                        <span className="font-montserrat text-xs tracking-[0.24em] uppercase text-outline block mb-2">
                            HOROLOGICAL SPECIFICATIONS
                        </span>
                        <h2 className="font-playfair text-3xl font-bold text-on-surface">The Fine Details</h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        {/* Tabs Sidebar */}
                        <div className="lg:col-span-4 flex flex-col gap-3">
                            {Object.keys(tabsContent).map((tabKey) => (
                                <button
                                    key={tabKey}
                                    onClick={() => setActiveTab(tabKey)}
                                    className={`text-left p-4 rounded-lg font-montserrat text-sm transition-all duration-300 flex items-center gap-4 ${activeTab === tabKey
                                            ? 'bg-gold/10 border border-gold/40 text-gold shadow-lg shadow-gold/5'
                                            : 'bg-surface-container-high/40 hover:bg-surface-container-high/80 text-on-surface-variant'
                                        }`}
                                >
                                    <span className="material-icons text-base">{tabsContent[tabKey].icon}</span>
                                    <span className="font-semibold">{tabsContent[tabKey].title}</span>
                                </button>
                            ))}
                        </div>

                        {/* Tab Detail Pane */}
                        <div className="lg:col-span-8 glass rounded-xl p-8 flex flex-col justify-center min-h-[220px]">
                            <div className="space-y-4 animate-fade-in">
                                <h3 className="font-playfair text-2xl font-semibold text-on-surface">
                                    {tabsContent[activeTab].title}
                                </h3>
                                <p className="text-on-surface-variant font-montserrat text-base leading-relaxed">
                                    {tabsContent[activeTab].details}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Expert Reviews Section */}
                <div className="border-t border-outline-variant/20 pt-16 mb-24">
                    <div className="text-center mb-16">
                        <span className="font-montserrat text-xs tracking-[0.24em] uppercase text-outline block mb-2">
                            CLIENT TESTIMONIALS
                        </span>
                        <h2 className="font-playfair text-3xl font-bold text-on-surface">Expert Verdicts</h2>
                        <p className="text-on-surface-variant font-montserrat text-sm mt-2">
                            Based on {product.reviews} verified owners of the {product.name}.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {expertVerdicts.map((review, idx) => (
                            <div key={idx} className="glass-gold rounded-xl p-8 space-y-4">
                                <div className="flex gap-1">
                                    {[...Array(review.rating)].map((_, i) => (
                                        <span key={i} className="material-icons text-gold text-sm">star</span>
                                    ))}
                                </div>
                                <p className="text-on-surface font-montserrat italic leading-relaxed text-sm md:text-base">
                                    {review.text}
                                </p>
                                <p className="text-gold font-montserrat text-xs font-semibold uppercase tracking-wider">
                                    — {review.author}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RELATED TIMEPIECES (Horological Companions) */}
                <div className="border-t border-outline-variant/20 pt-16">
                    <div className="flex items-end justify-between mb-12">
                        <div>
                            <span className="font-montserrat text-xs tracking-[0.24em] uppercase text-outline block mb-2">
                                ACCOMPANYING SELECTION
                            </span>
                            <h2 className="font-playfair text-3xl font-bold text-on-surface">Horological Companions</h2>
                        </div>
                        <Link
                            to="/shop"
                            className="font-montserrat text-xs tracking-wider uppercase text-gold hover:text-gold-light transition-colors"
                        >
                            View Entire Collection
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {relatedTimepieces.map((relatedProd, index) => (
                            <ProductCard key={relatedProd.id} product={relatedProd} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
