import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import products from '../data/products';

export default function SearchBar({ onClose }) {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();

    const results = query.length >= 2
        ? products.filter(
            (p) =>
                p.name.toLowerCase().includes(query.toLowerCase()) ||
                p.brand.toLowerCase().includes(query.toLowerCase()) ||
                p.category.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 5)
        : [];

    const handleSelect = (productId) => {
        navigate(`/product/${productId}`);
        onClose();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
            onClose();
        }
    };

    return (
        <div className="relative">
            <form onSubmit={handleSubmit} className="relative">
                <span className="material-icons absolute left-4 top-1/2 -translate-y-1/2 text-outline text-lg">
                    search
                </span>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search timepieces, brands..."
                    className="w-full bg-surface-container-high/80 border border-outline-variant/30 rounded-lg py-3 pl-12 pr-12
            text-on-surface font-montserrat text-sm placeholder:text-outline
            focus:outline-none focus:border-gold/50 transition-colors"
                    autoFocus
                />
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors"
                >
                    <span className="material-icons text-lg">close</span>
                </button>
            </form>

            {results.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 glass rounded-lg overflow-hidden z-50 shadow-xl shadow-black/30">
                    {results.map((product) => (
                        <button
                            key={product.id}
                            onClick={() => handleSelect(product.id)}
                            className="w-full flex items-center gap-4 px-4 py-3 hover:bg-white/5 transition-colors text-left"
                        >
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-10 h-10 rounded-md object-cover"
                            />
                            <div className="flex-1 min-w-0">
                                <p className="text-on-surface text-sm font-medium truncate">
                                    {product.name}
                                </p>
                                <p className="text-on-surface-variant text-xs">{product.brand}</p>
                            </div>
                            <p className="text-gold text-sm font-semibold">
                                ${product.price.toLocaleString()}
                            </p>
                        </button>
                    ))}
                </div>
            )}

            {query.length >= 2 && results.length === 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 glass rounded-lg p-6 text-center z-50">
                    <span className="material-icons text-outline text-3xl mb-2 block">search_off</span>
                    <p className="text-on-surface-variant text-sm">
                        No timepieces found for &ldquo;{query}&rdquo;
                    </p>
                </div>
            )}
        </div>
    );
}
