import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import {
    selectCartItems,
    selectCartTotal,
    removeFromCart,
    updateQuantity,
    addToCart,
} from '../store/cartSlice';
import { accessories } from '../data/products';
import Breadcrumb from '../components/Breadcrumb';

export default function Cart() {
    const cartItems = useSelector(selectCartItems);
    const total = useSelector(selectCartTotal);
    const dispatch = useDispatch();

    const handleAddAccessory = (acc) => {
        dispatch(addToCart({
            id: acc.id,
            name: acc.name,
            price: acc.price,
            image: acc.image,
            material: 'Luxury Match',
            caseDiameter: 'Accessory',
            category: 'accessory',
        }));
    };

    return (
        <div className="pt-28 pb-20">
            <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-20 animate-fade-in">
                {/* Breadcrumb */}
                <div className="mb-8">
                    <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Shopping Bag' }]} />
                </div>

                {/* Header */}
                <div className="mb-12">
                    <h1 className="font-playfair text-4xl md:text-5xl font-bold text-on-surface">
                        Your Collection
                    </h1>
                    <p className="font-montserrat text-on-surface-variant text-sm md:text-base mt-2">
                        Refining your selection of exquisite timepieces. Review your choices before confirming the acquisition.
                    </p>
                </div>

                {cartItems.length === 0 ? (
                    /* Empty State */
                    <div className="glass rounded-xl p-16 text-center max-w-2xl mx-auto space-y-6">
                        <span className="material-icons text-outline text-6xl">watch_off</span>
                        <h2 className="font-playfair text-2xl font-semibold text-on-surface">
                            Your bag is empty
                        </h2>
                        <p className="text-on-surface-variant font-montserrat text-sm max-w-xs mx-auto leading-relaxed">
                            Curate your collection of horological masterpieces. Discover our catalog to add your first piece.
                        </p>
                        <Link
                            to="/shop"
                            className="inline-block bg-gold hover:bg-gold-light text-obsidian px-8 py-3 rounded-sm
                font-montserrat text-xs tracking-wider uppercase font-bold transition-colors"
                        >
                            Explore Collection
                        </Link>
                    </div>
                ) : (
                    /* Shopping Bag Page Content */
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        {/* Items List */}
                        <div className="lg:col-span-8 space-y-6">
                            {cartItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="glass-gold rounded-xl p-6 flex flex-col sm:flex-row gap-6 items-center border border-gold/10"
                                >
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-lg border border-outline-variant/30"
                                    />
                                    <div className="flex-1 text-center sm:text-left space-y-1">
                                        <h3 className="font-playfair text-lg font-bold text-on-surface">{item.name}</h3>
                                        <p className="text-on-surface-variant text-xs font-montserrat">
                                            {item.material} / {item.caseDiameter}
                                        </p>
                                        <p className="text-gold font-montserrat text-base font-semibold pt-1">
                                            ${item.price.toLocaleString()}.00
                                        </p>

                                        {/* Quantity Controls */}
                                        <div className="flex items-center justify-center sm:justify-start gap-4 pt-3">
                                            <button
                                                onClick={() =>
                                                    dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
                                                }
                                                className="w-8 h-8 flex items-center justify-center border border-outline-variant/40 rounded text-on-surface-variant hover:text-gold hover:border-gold/40 transition-colors"
                                            >
                                                −
                                            </button>
                                            <span className="text-on-surface font-montserrat font-semibold w-6 text-center">
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() =>
                                                    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
                                                }
                                                className="w-8 h-8 flex items-center justify-center border border-outline-variant/40 rounded text-on-surface-variant hover:text-gold hover:border-gold/40 transition-colors"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    <div className="flex flex-col items-center sm:items-end justify-between self-stretch pt-2 sm:pt-0">
                                        <button
                                            onClick={() => dispatch(removeFromCart(item.id))}
                                            className="text-outline hover:text-error transition-colors p-2"
                                            aria-label="Remove item"
                                        >
                                            <span className="material-icons text-xl">delete_outline</span>
                                        </button>
                                        <p className="text-on-surface font-montserrat font-bold text-lg hidden sm:block">
                                            ${(item.price * item.quantity).toLocaleString()}.00
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Side Summaries & accessories */}
                        <div className="lg:col-span-4 space-y-8">
                            {/* Order Summary */}
                            <div className="glass rounded-xl p-6 space-y-6">
                                <h3 className="font-playfair text-xl font-semibold text-on-surface">Order Summary</h3>
                                <div className="space-y-3 font-montserrat text-sm border-b border-outline-variant/20 pb-4">
                                    <div className="flex justify-between text-on-surface-variant">
                                        <span>Selected Items</span>
                                        <span className="text-on-surface">${total.toLocaleString()}.00</span>
                                    </div>
                                    <div className="flex justify-between text-on-surface-variant">
                                        <span>Shipping Insurance</span>
                                        <span className="text-gold font-semibold">Complimentary</span>
                                    </div>
                                    <div className="flex justify-between text-on-surface-variant">
                                        <span>Luxury Excise Tax</span>
                                        <span className="text-on-surface">Estimated in Checkout</span>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center font-playfair font-bold text-lg">
                                    <span className="text-on-surface">Acquisition Total</span>
                                    <span className="text-gold text-2xl">${total.toLocaleString()}.00</span>
                                </div>
                                <p className="text-[11px] text-outline font-montserrat italic leading-relaxed text-center">
                                    * Custom duties and luxury tax applied where applicable. Secured transit fully backed by Lloyd&apos;s of London insurance.
                                </p>
                                <Link
                                    to="/checkout"
                                    className="block text-center bg-gold hover:bg-gold-light text-obsidian py-4 font-montserrat text-xs tracking-wider uppercase font-bold
                    transition-colors rounded-sm shadow-lg shadow-gold/10"
                                >
                                    Proceed to Acquisition
                                </Link>
                            </div>

                            {/* Recommended Pairings - Stitch design */}
                            <div className="glass rounded-xl p-6 space-y-4">
                                <h3 className="font-playfair text-base font-semibold text-on-surface">
                                    Recommended Pairings
                                </h3>
                                <div className="space-y-4">
                                    {accessories.map((acc) => (
                                        <div
                                            key={acc.id}
                                            className="flex items-center gap-3 p-2 bg-obsidian/45 rounded-lg border border-outline-variant/10"
                                        >
                                            <img src={acc.image} alt={acc.name} className="w-12 h-12 object-cover rounded" />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-on-surface text-xs font-montserrat font-bold truncate">
                                                    {acc.name}
                                                </p>
                                                <p className="text-gold font-montserrat text-xs font-semibold mt-0.5">
                                                    ${acc.price.toLocaleString()}
                                                </p>
                                            </div>
                                            <button
                                                onClick={() => handleAddAccessory(acc)}
                                                className="p-1 px-3 bg-gold/10 hover:bg-gold hover:text-obsidian text-gold text-[10px] font-semibold tracking-wider font-montserrat uppercase rounded-sm transition-all"
                                            >
                                                Add
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
