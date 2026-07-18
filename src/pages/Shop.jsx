import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import products, { categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import Breadcrumb from '../components/Breadcrumb';

export default function Shop() {
    const [searchParams, setSearchParams] = useSearchParams();
    const searchCategory = searchParams.get('category') || 'all';
    const searchQuery = searchParams.get('search') || '';

    const [selectedCategory, setSelectedCategory] = useState(searchCategory);
    const [sortBy, setSortBy] = useState('featured');
    const [searchVal, setSearchVal] = useState(searchQuery);

    useEffect(() => {
        setSelectedCategory(searchCategory);
    }, [searchCategory]);

    useEffect(() => {
        setSearchVal(searchQuery);
    }, [searchQuery]);

    // Handle filtering
    const filteredProducts = products.filter((product) => {
        const matchesCategory =
            selectedCategory === 'all' || product.category === selectedCategory;
        const matchesSearch =
            product.name.toLowerCase().includes(searchVal.toLowerCase()) ||
            product.brand.toLowerCase().includes(searchVal.toLowerCase()) ||
            product.description.toLowerCase().includes(searchVal.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Handle sorting
    const sortedProducts = [...filteredProducts].sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return b.featured ? 1 : -1; // featured first as default
    });

    const handleCategoryChange = (catId) => {
        setSelectedCategory(catId);
        setSearchParams((prevParams) => {
            if (catId === 'all') {
                prevParams.delete('category');
            } else {
                prevParams.set('category', catId);
            }
            return prevParams;
        });
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setSearchParams((prevParams) => {
            if (searchVal.trim()) {
                prevParams.set('search', searchVal.trim());
            } else {
                prevParams.delete('search');
            }
            return prevParams;
        });
    };

    return (
        <div className="pt-28 pb-20 px-5 md:px-10 lg:px-20 max-w-[1440px] mx-auto min-h-screen">
            {/* Breadcrumb */}
            <div className="mb-8">
                <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Shop' }]} />
            </div>

            {/* Header and Details from Stitch design */}
            <div className="mb-12 space-y-4">
                <h1 className="font-playfair text-4xl md:text-5xl font-bold tracking-tight text-on-surface">
                    The Master Gallery
                </h1>
                <p className="font-montserrat text-on-surface-variant max-w-2xl text-sm md:text-base leading-relaxed">
                    Discover a curated selection of world-class timepieces, where technical precision meets artistic expression in every tick.
                </p>
            </div>

            {/* Control panel */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar Filters */}
                <div className="space-y-8 lg:col-span-1">
                    {/* Search Local */}
                    <div className="space-y-3">
                        <h3 className="font-montserrat text-xs tracking-wider uppercase text-gold font-semibold">
                            Search Gallery
                        </h3>
                        <form onSubmit={handleSearchSubmit} className="relative">
                            <input
                                type="text"
                                value={searchVal}
                                onChange={(e) => setSearchVal(e.target.value)}
                                placeholder="Product name, brand..."
                                className="w-full bg-surface-container border border-outline-variant/30 rounded py-2 pl-3 pr-10
                  text-on-surface font-montserrat text-sm focus:outline-none focus:border-gold/50"
                            />
                            <button
                                type="submit"
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-gold transition-colors"
                            >
                                <span className="material-icons text-sm">search</span>
                            </button>
                        </form>
                    </div>

                    {/* Categories list */}
                    <div className="space-y-3">
                        <h3 className="font-montserrat text-xs tracking-wider uppercase text-gold font-semibold">
                            Collections
                        </h3>
                        <div className="flex flex-col gap-2">
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => handleCategoryChange(cat.id)}
                                    className={`text-left font-montserrat text-sm py-2 px-3 rounded transition-all duration-300 ${selectedCategory === cat.id
                                            ? 'bg-gold/10 text-gold border-l-2 border-gold font-semibold'
                                            : 'text-on-surface-variant hover:text-gold hover:bg-white/5'
                                        }`}
                                >
                                    <p>{cat.name}</p>
                                    {cat.description && (
                                        <p className="text-[10px] text-outline mt-0.5">{cat.description}</p>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Sort By */}
                    <div className="space-y-3">
                        <h3 className="font-montserrat text-xs tracking-wider uppercase text-gold font-semibold">
                            Sort Timepieces
                        </h3>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="w-full bg-surface-container border border-outline-variant/30 rounded py-2 px-3
                text-on-surface font-montserrat text-sm focus:outline-none focus:border-gold"
                        >
                            <option value="featured">Featured First</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Highest Rated</option>
                        </select>
                    </div>
                </div>

                {/* Product Cards Grid */}
                <div className="lg:col-span-3">
                    {sortedProducts.length === 0 ? (
                        <div className="text-center py-24 glass rounded-xl space-y-4">
                            <span className="material-icons text-outline text-6xl">hourglass_empty</span>
                            <h3 className="font-playfair text-2xl text-on-surface font-semibold">
                                No Masterpieces Found
                            </h3>
                            <p className="text-on-surface-variant text-sm font-montserrat max-w-sm mx-auto">
                                No results matched your precise curation parameters. Try modifying your search term or selection categories.
                            </p>
                            <button
                                onClick={() => {
                                    setSelectedCategory('all');
                                    setSearchVal('');
                                    setSearchParams({});
                                }}
                                className="mt-4 px-6 py-3 bg-gold text-obsidian font-montserrat text-xs tracking-wider uppercase font-semibold
                  hover:bg-gold-light transition-colors rounded-sm"
                            >
                                Reset Filters
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                            {sortedProducts.map((product, index) => (
                                <ProductCard key={product.id} product={product} index={index} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
