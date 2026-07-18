import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { selectWishlistItems, toggleWishlist, clearWishlist } from '../store/wishlistSlice';
import { addToCart } from '../store/cartSlice';
import ProductCard from '../components/ProductCard';
import Breadcrumb from '../components/Breadcrumb';

export default function Wishlist() {
    const items = useSelector(selectWishlistItems);
    const dispatch = useDispatch();

    const handleMoveToCart = (item) => {
        dispatch(addToCart(item));
        dispatch(toggleWishlist(item)); // removes it from wishlist
    };

    return (
        <div className="pt-28 pb-20 px-5 md:px-10 lg:px-20 max-w-[1440px] mx-auto min-h-screen">
            {/* Breadcrumb */}
            <div className="mb-8">
                <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'My Wishlist' }]} />
            </div>

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-6 mb-12">
                <div>
                    <h1 className="font-playfair text-4xl md:text-5xl font-bold text-on-surface">Curated Wishlist</h1>
                    <p className="text-on-surface-variant font-montserrat text-sm mt-2 max-w-xl leading-relaxed">
                        Curate your collection of horological masterpieces. Your selected timepieces await their place on your wrist.
                    </p>
                </div>
                {items.length > 0 && (
                    <button
                        onClick={() => dispatch(clearWishlist())}
                        className="text-xs font-montserrat text-outline hover:text-gold uppercase tracking-widest font-semibold border-b border-outline hover:border-gold pb-1 transition-colors self-start"
                    >
                        Clear Wishlist
                    </button>
                )}
            </div>

            {items.length === 0 ? (
                /* Empty wishlist page */
                <div className="text-center py-24 glass rounded-xl space-y-6 max-w-2xl mx-auto">
                    <span className="material-icons text-outline text-5xl">favorite_border</span>
                    <h2 className="font-playfair text-2xl font-semibold text-on-surface">Your Wishlist is Empty</h2>
                    <p className="text-on-surface-variant text-sm font-montserrat max-w-sm mx-auto">
                        Discover our collection of exclusive timepieces and save your favorites here.
                    </p>
                    <Link
                        to="/shop"
                        className="inline-block px-8 py-3 bg-gold hover:bg-gold-light text-obsidian font-montserrat text-xs tracking-wider uppercase font-semibold transition-all rounded-sm"
                    >
                        EXPLORE COLLECTION
                    </Link>
                </div>
            ) : (
                /* Grid */
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
                    {items.map((item, idx) => (
                        <div key={item.id} className="relative group">
                            <ProductCard product={item} index={idx} />
                            <div className="absolute top-4 left-4 z-10 flex gap-2">
                                <button
                                    onClick={() => handleMoveToCart(item)}
                                    className="bg-gold text-obsidian px-3 py-1.5 rounded-sm font-montserrat text-[10px] uppercase font-bold tracking-widest hover:bg-gold-light shadow-md transition-all opacity-0 group-hover:opacity-100 duration-300"
                                >
                                    Acquire
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
