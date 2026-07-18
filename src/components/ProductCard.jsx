import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { toggleWishlist } from '../store/wishlistSlice';

export default function ProductCard({ product, index = 0 }) {
    const [isHovered, setIsHovered] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);
    const dispatch = useDispatch();
    const wishlistItems = useSelector((state) => state.wishlist.items);
    const isInWishlist = wishlistItems.some((item) => item.id === product.id);

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        dispatch(addToCart(product));
    };

    const handleToggleWishlist = (e) => {
        e.preventDefault();
        e.stopPropagation();
        dispatch(toggleWishlist(product));
    };

    return (
        <Link
            to={`/product/${product.id}`}
            className="group block"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{ animationDelay: `${index * 100}ms` }}
        >
            <div className="glass rounded-xl overflow-hidden transition-all duration-500 hover:glow-gold hover:border-gold/20">
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden bg-surface-container">
                    {!imageLoaded && <div className="absolute inset-0 skeleton" />}
                    <img
                        src={product.image}
                        alt={product.name}
                        className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${imageLoaded ? 'opacity-100' : 'opacity-0'
                            }`}
                        onLoad={() => setImageLoaded(true)}
                        loading="lazy"
                    />

                    {/* Overlay Actions */}
                    <div
                        className={`absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent
              flex items-end justify-between p-4 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'
                            }`}
                    >
                        <button
                            onClick={handleAddToCart}
                            className="flex items-center gap-2 bg-gold text-obsidian px-4 py-2 rounded-md
                text-xs font-montserrat font-semibold tracking-wider uppercase
                hover:bg-gold-light transition-colors duration-300"
                        >
                            <span className="material-icons text-sm">shopping_bag</span>
                            Add to Bag
                        </button>
                        <button
                            onClick={handleToggleWishlist}
                            className={`p-2 rounded-full glass transition-all duration-300 ${isInWishlist ? 'text-gold' : 'text-white hover:text-gold'
                                }`}
                        >
                            <span className="material-icons text-lg">
                                {isInWishlist ? 'favorite' : 'favorite_border'}
                            </span>
                        </button>
                    </div>

                    {/* Category Tag */}
                    <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 text-[10px] font-montserrat font-semibold tracking-[0.1em] uppercase
              bg-surface-container-highest/80 backdrop-blur-sm text-on-surface-variant rounded-full">
                            {product.category}
                        </span>
                    </div>
                </div>

                {/* Info */}
                <div className="p-4 space-y-2">
                    <p className="text-on-surface-variant text-[11px] font-montserrat tracking-[0.1em] uppercase">
                        {product.brand}
                    </p>
                    <h3 className="font-playfair text-base font-semibold text-on-surface group-hover:text-gold transition-colors duration-300">
                        {product.name}
                    </h3>
                    <div className="flex items-center justify-between pt-1">
                        <p className="text-gold font-montserrat font-semibold text-lg">
                            ${product.price.toLocaleString()}
                        </p>
                        <div className="flex items-center gap-1">
                            <span className="material-icons text-gold text-sm">star</span>
                            <span className="text-on-surface-variant text-xs font-montserrat">
                                {product.rating}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
