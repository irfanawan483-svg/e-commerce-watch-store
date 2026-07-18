import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import {
    selectCartItems,
    selectCartTotal,
    selectIsDrawerOpen,
    closeCartDrawer,
    removeFromCart,
    updateQuantity,
} from '../store/cartSlice';

export default function CartDrawer() {
    const items = useSelector(selectCartItems);
    const total = useSelector(selectCartTotal);
    const isOpen = useSelector(selectIsDrawerOpen);
    const dispatch = useDispatch();

    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 animate-fade-in"
                    onClick={() => dispatch(closeCartDrawer())}
                />
            )}

            {/* Drawer */}
            <div
                className={`fixed top-0 right-0 h-full w-full max-w-md bg-surface-container border-l border-outline-variant/20 z-50
          transform transition-transform duration-500 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-outline-variant/20">
                    <div className="flex items-center gap-3">
                        <span className="material-icons text-gold">shopping_bag</span>
                        <h2 className="font-playfair text-xl font-semibold text-on-surface">
                            Your Collection
                        </h2>
                    </div>
                    <button
                        onClick={() => dispatch(closeCartDrawer())}
                        className="p-2 text-on-surface-variant hover:text-gold transition-colors"
                    >
                        <span className="material-icons">close</span>
                    </button>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6" style={{ maxHeight: 'calc(100vh - 250px)' }}>
                    {items.length === 0 ? (
                        <div className="text-center py-16">
                            <span className="material-icons text-outline text-5xl mb-4 block">
                                watch_off
                            </span>
                            <p className="text-on-surface-variant font-montserrat text-sm mb-6">
                                Your collection is empty
                            </p>
                            <Link
                                to="/shop"
                                onClick={() => dispatch(closeCartDrawer())}
                                className="inline-flex items-center gap-2 bg-gold text-obsidian px-6 py-3 rounded-md
                  font-montserrat text-xs font-semibold tracking-wider uppercase hover:bg-gold-light transition-colors"
                            >
                                Explore Collection
                            </Link>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div
                                key={item.id}
                                className="flex gap-4 glass-gold rounded-lg p-3 animate-fade-in"
                            >
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-20 h-20 object-cover rounded-md"
                                />
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-playfair text-sm font-semibold text-on-surface truncate">
                                        {item.name}
                                    </h4>
                                    <p className="text-on-surface-variant text-xs font-montserrat mt-1">
                                        {item.material} / {item.caseDiameter}
                                    </p>
                                    <p className="text-gold font-montserrat font-semibold text-sm mt-1">
                                        ${item.price.toLocaleString()}
                                    </p>
                                    <div className="flex items-center gap-3 mt-2">
                                        <button
                                            onClick={() =>
                                                dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
                                            }
                                            className="w-6 h-6 flex items-center justify-center border border-outline-variant/40 rounded text-on-surface-variant hover:text-gold hover:border-gold/40 transition-colors text-xs"
                                        >
                                            −
                                        </button>
                                        <span className="text-on-surface text-sm font-montserrat w-4 text-center">
                                            {item.quantity}
                                        </span>
                                        <button
                                            onClick={() =>
                                                dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
                                            }
                                            className="w-6 h-6 flex items-center justify-center border border-outline-variant/40 rounded text-on-surface-variant hover:text-gold hover:border-gold/40 transition-colors text-xs"
                                        >
                                            +
                                        </button>
                                        <button
                                            onClick={() => dispatch(removeFromCart(item.id))}
                                            className="ml-auto text-outline hover:text-error transition-colors"
                                        >
                                            <span className="material-icons text-sm">delete_outline</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div className="border-t border-outline-variant/20 p-6 space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-on-surface-variant font-montserrat text-sm">Subtotal</span>
                            <span className="text-on-surface font-playfair text-xl font-semibold">
                                ${total.toLocaleString()}.00
                            </span>
                        </div>
                        <p className="text-on-surface-variant text-xs font-montserrat">
                            Inclusive of Luxury Tax
                        </p>
                        <div className="flex gap-3">
                            <Link
                                to="/cart"
                                onClick={() => dispatch(closeCartDrawer())}
                                className="flex-1 text-center py-3 border border-gold/40 text-gold rounded-md
                  font-montserrat text-xs tracking-wider uppercase font-semibold
                  hover:bg-gold/10 transition-colors duration-300"
                            >
                                View Bag
                            </Link>
                            <Link
                                to="/checkout"
                                onClick={() => dispatch(closeCartDrawer())}
                                className="flex-1 text-center py-3 bg-gold text-obsidian rounded-md
                  font-montserrat text-xs tracking-wider uppercase font-semibold
                  hover:bg-gold-light transition-colors duration-300"
                            >
                                Checkout
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
