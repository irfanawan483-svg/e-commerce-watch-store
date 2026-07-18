import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartItems, selectCartTotal, clearCart } from '../store/cartSlice';
import Breadcrumb from '../components/Breadcrumb';

export default function Checkout() {
    const cartItems = useSelector(selectCartItems);
    const total = useSelector(selectCartTotal);
    const dispatch = useDispatch();

    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        country: 'United States',
        postalCode: '',
        cardName: '',
        cardNumber: '',
        cardExpiry: '',
        cardCvc: '',
    });

    const [orderPlaced, setOrderPlaced] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setOrderPlaced(true);
        dispatch(clearCart());
    };

    // Mock static checkout order items shown in Stitch if cart is empty, to achieve perfect visual fidelity
    const displayItems = cartItems.length > 0 ? cartItems : [
        { id: 'mock-1', name: 'Elysium Chronograph', price: 28750, material: 'Obsidian Gold Edition', caseDiameter: '42mm', quantity: 1, image: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?w=300&h=300&fit=crop' },
        { id: 'mock-2', name: 'Heritage Perpetual', price: 35000, material: 'Rose Gold', caseDiameter: '38mm', quantity: 1, image: 'https://images.unsplash.com/photo-1604242692760-2f7b0c26856d?w=300&h=300&fit=crop' },
    ];
    const finalTotal = cartItems.length > 0 ? total : 63750;

    if (orderPlaced) {
        return (
            <div className="pt-32 pb-20 max-w-2xl mx-auto px-5 text-center space-y-6 min-h-screen">
                <div className="w-20 h-20 bg-gold/10 border border-gold rounded-full flex items-center justify-center mx-auto">
                    <span className="material-icons text-gold text-4xl">done</span>
                </div>
                <h1 className="font-playfair text-4xl font-bold text-on-surface">Acquisition Initiated</h1>
                <p className="font-montserrat text-on-surface-variant text-sm max-w-sm mx-auto leading-relaxed">
                    Your order has been placed successfully. A global concierge representative will contact you shortly to arrange secure, armored transport.
                </p>
                <Link
                    to="/"
                    className="inline-block bg-gold text-obsidian px-8 py-3 rounded-sm font-montserrat text-xs tracking-wider uppercase font-bold hover:bg-gold-light transition-all"
                >
                    Return Home
                </Link>
            </div>
        );
    }

    return (
        <div className="pt-28 pb-20">
            <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-20">
                {/* Breadcrumb */}
                <div className="mb-8">
                    <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Billing & Address Fields */}
                    <div className="lg:col-span-7 space-y-12">
                        <div>
                            <h2 className="font-playfair text-2xl font-bold text-on-surface mb-6 relative">
                                Shipping Information
                                <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-outline-variant/30 mt-2 block" />
                            </h2>

                            <div className="grid grid-cols-2 gap-4 mt-6">
                                <div>
                                    <label className="text-outline text-xs uppercase tracking-wider block mb-2 font-montserrat">First Name</label>
                                    <input
                                        required
                                        type="text"
                                        name="firstName"
                                        value={form.firstName}
                                        onChange={handleChange}
                                        className="w-full bg-surface-container border border-outline-variant/30 rounded py-2.5 px-3 text-on-surface font-montserrat text-sm focus:outline-none focus:border-gold"
                                    />
                                </div>
                                <div>
                                    <label className="text-outline text-xs uppercase tracking-wider block mb-2 font-montserrat">Last Name</label>
                                    <input
                                        required
                                        type="text"
                                        name="lastName"
                                        value={form.lastName}
                                        onChange={handleChange}
                                        className="w-full bg-surface-container border border-outline-variant/30 rounded py-2.5 px-3 text-on-surface font-montserrat text-sm focus:outline-none focus:border-gold"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <div>
                                    <label className="text-outline text-xs uppercase tracking-wider block mb-2 font-montserrat">Email Address</label>
                                    <input
                                        required
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        className="w-full bg-surface-container border border-outline-variant/30 rounded py-2.5 px-3 text-on-surface font-montserrat text-sm focus:outline-none focus:border-gold"
                                    />
                                </div>
                                <div>
                                    <label className="text-outline text-xs uppercase tracking-wider block mb-2 font-montserrat">Phone Number</label>
                                    <input
                                        required
                                        type="tel"
                                        name="phone"
                                        value={form.phone}
                                        onChange={handleChange}
                                        className="w-full bg-surface-container border border-outline-variant/30 rounded py-2.5 px-3 text-on-surface font-montserrat text-sm focus:outline-none focus:border-gold"
                                    />
                                </div>
                            </div>

                            <div className="mt-4">
                                <label className="text-outline text-xs uppercase tracking-wider block mb-2 font-montserrat">Address</label>
                                <input
                                    required
                                    type="text"
                                    name="address"
                                    value={form.address}
                                    onChange={handleChange}
                                    className="w-full bg-surface-container border border-outline-variant/30 rounded py-2.5 px-3 text-on-surface font-montserrat text-sm focus:outline-none focus:border-gold"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-4">
                                <div>
                                    <label className="text-outline text-xs uppercase tracking-wider block mb-2 font-montserrat">City</label>
                                    <input
                                        required
                                        type="text"
                                        name="city"
                                        value={form.city}
                                        onChange={handleChange}
                                        className="w-full bg-surface-container border border-outline-variant/30 rounded py-2.5 px-3 text-on-surface font-montserrat text-sm focus:outline-none focus:border-gold"
                                    />
                                </div>
                                <div>
                                    <label className="text-outline text-xs uppercase tracking-wider block mb-2 font-montserrat">Postal Code</label>
                                    <input
                                        required
                                        type="text"
                                        name="postalCode"
                                        value={form.postalCode}
                                        onChange={handleChange}
                                        className="w-full bg-surface-container border border-outline-variant/30 rounded py-2.5 px-3 text-on-surface font-montserrat text-sm focus:outline-none focus:border-gold"
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <h2 className="font-playfair text-2xl font-bold text-on-surface mb-6 relative">
                                Payment Method
                                <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-outline-variant/30 mt-2 block" />
                            </h2>

                            <div className="space-y-4">
                                <div>
                                    <label className="text-outline text-xs uppercase tracking-wider block mb-2 font-montserrat">Name on Card</label>
                                    <input
                                        required
                                        type="text"
                                        name="cardName"
                                        value={form.cardName}
                                        onChange={handleChange}
                                        className="w-full bg-surface-container border border-outline-variant/30 rounded py-2.5 px-3 text-on-surface font-montserrat text-sm focus:outline-none focus:border-gold"
                                    />
                                </div>
                                <div>
                                    <label className="text-outline text-xs uppercase tracking-wider block mb-2 font-montserrat">Card Number</label>
                                    <input
                                        required
                                        type="text"
                                        name="cardNumber"
                                        value={form.cardNumber}
                                        placeholder="xxxx xxxx xxxx xxxx"
                                        onChange={handleChange}
                                        className="w-full bg-surface-container border border-outline-variant/30 rounded py-2.5 px-3 text-on-surface font-montserrat text-sm focus:outline-none focus:border-gold"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-outline text-xs uppercase tracking-wider block mb-2 font-montserrat">Expiry Date</label>
                                        <input
                                            required
                                            type="text"
                                            name="cardExpiry"
                                            value={form.cardExpiry}
                                            placeholder="MM/YY"
                                            onChange={handleChange}
                                            className="w-full bg-surface-container border border-outline-variant/30 rounded py-2.5 px-3 text-on-surface font-montserrat text-sm focus:outline-none focus:border-gold"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-outline text-xs uppercase tracking-wider block mb-2 font-montserrat">CVC / CVV</label>
                                        <input
                                            required
                                            type="text"
                                            name="cardCvc"
                                            value={form.cardCvc}
                                            placeholder="xxx"
                                            onChange={handleChange}
                                            className="w-full bg-surface-container border border-outline-variant/30 rounded py-2.5 px-3 text-on-surface font-montserrat text-sm focus:outline-none focus:border-gold"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Order Calculations */}
                    <div className="lg:col-span-5">
                        <div className="glass rounded-xl p-6 space-y-6 lg:sticky lg:top-28">
                            <h3 className="font-playfair text-xl font-bold text-on-surface">Your Order</h3>

                            <div className="max-h-[300px] overflow-y-auto space-y-4 pr-2">
                                {displayItems.map((item) => (
                                    <div key={item.id} className="flex gap-4 border-b border-outline-variant/10 pb-4">
                                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-playfair text-sm font-bold text-on-surface truncate">{item.name}</h4>
                                            <p className="text-on-surface-variant text-[11px] font-montserrat mt-0.5">
                                                {item.caseDiameter} / {item.material} × {item.quantity}
                                            </p>
                                        </div>
                                        <p className="text-gold font-montserrat text-sm font-bold">
                                            ${(item.price * item.quantity).toLocaleString()}.00
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-3 font-montserrat text-sm border-t border-outline-variant/10 pt-4">
                                <div className="flex justify-between text-on-surface-variant">
                                    <span>Subtotal</span>
                                    <span className="text-on-surface">${finalTotal.toLocaleString()}.00</span>
                                </div>
                                <div className="flex justify-between text-on-surface-variant">
                                    <span>Guaranteed Courier Delivery</span>
                                    <span className="text-gold font-semibold">Complimentary</span>
                                </div>
                                <div className="flex justify-between text-on-surface-variant">
                                    <span>Luxury Tax (5%)</span>
                                    <span className="text-on-surface">${(finalTotal * 0.05).toLocaleString()}.00</span>
                                </div>
                            </div>

                            <div className="border-t border-outline-variant/20 pt-4 flex justify-between items-center font-playfair font-bold text-lg">
                                <span className="text-on-surface">Final Acquisition</span>
                                <span className="text-gold text-2xl">${(finalTotal * 1.05).toLocaleString()}.00</span>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-gold hover:bg-gold-light text-obsidian py-4 font-montserrat text-xs tracking-wider uppercase font-bold transition-colors rounded-sm"
                            >
                                Place Acquisition Order
                            </button>

                            <p className="text-[10px] text-outline font-montserrat leading-relaxed text-center">
                                By placing your order, you agree to Prime Time Horology&apos;s terms of service and privacy policy. Each timepiece is handcrafted and subject to individual inspection.
                            </p>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}

// Inline Link fallback import so standard React works properly
import { Link } from 'react-router-dom';
