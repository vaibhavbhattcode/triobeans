import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { apiService } from '../../services/api';
import { X, ShoppingBag, Plus, Minus, Trash2, CheckCircle2, Coffee } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, clearCart, totalAmount } = useCart();
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [tableNumber, setTableNumber] = useState('T-01');
  const [orderType, setOrderType] = useState<'Dine-In' | 'Takeaway' | 'Workstation Delivery'>('Dine-In');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<any>(null);

  if (!isCartOpen) return null;

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!customerName || !phone) {
      alert('Please provide your name and phone number.');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        customerName,
        phone,
        tableNumber: orderType === 'Dine-In' ? tableNumber : '',
        orderType,
        items: cart.map((c) => ({
          menuItemId: c.item._id,
          name: c.item.name,
          price: c.item.price,
          quantity: c.quantity
        })),
        totalAmount
      };

      const res = await apiService.createOrder(payload);
      if (res.success) {
        setOrderSuccess(res.data || { orderId: 'TB-' + Math.floor(100000 + Math.random() * 900000) });
        clearCart();
      }
    } catch (err: any) {
      alert(err.message || 'Order failed to submit.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCartOpen(false)}
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md bg-coffee-900 border-l border-gold-500/20 shadow-2xl flex flex-col justify-between p-6 text-cream"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-6 h-6 text-gold-500" />
                <h2 className="font-serif text-xl font-bold">Your Trio Beans Order</h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {orderSuccess ? (
                <div className="text-center py-10 space-y-4">
                  <CheckCircle2 className="w-16 h-16 text-gold-500 mx-auto animate-bounce" />
                  <h3 className="font-serif text-2xl font-bold text-gradient-gold">Order Confirmed!</h3>
                  <p className="text-sm text-cream/70">
                    Order ID: <span className="font-mono text-gold-400 font-bold">{orderSuccess.orderId}</span>
                  </p>
                  <p className="text-xs text-cream/60 leading-relaxed px-4">
                    Our baristas in Surat have received your order. We are crafting your coffee with artisanal precision!
                  </p>
                  <button
                    onClick={() => {
                      setOrderSuccess(null);
                      setIsCartOpen(false);
                    }}
                    className="w-full py-3 bg-gold-500 text-coffee-950 font-bold rounded-xl hover:bg-gold-400 transition"
                  >
                    Done
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="text-center py-16 space-y-4 text-cream/50">
                  <Coffee className="w-12 h-12 mx-auto text-gold-500/40" />
                  <p className="text-base font-serif">Your cart is currently empty.</p>
                  <p className="text-xs">Explore our specialty menu to add delicious roasts & gourmet pairings.</p>
                </div>
              ) : (
                <>
                  {cart.map((cartItem) => (
                    <div
                      key={cartItem.item._id}
                      className="flex items-center gap-4 p-3 rounded-xl bg-coffee-850/80 border border-white/5"
                    >
                      <img
                        src={cartItem.item.image}
                        alt={cartItem.item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm truncate">{cartItem.item.name}</h4>
                        <p className="text-xs text-gold-400 font-mono">₹{cartItem.item.price}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(cartItem.item._id, cartItem.quantity - 1)}
                            className="p-1 rounded bg-white/10 hover:bg-white/20 text-xs"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold w-4 text-center">{cartItem.quantity}</span>
                          <button
                            onClick={() => updateQuantity(cartItem.item._id, cartItem.quantity + 1)}
                            className="p-1 rounded bg-white/10 hover:bg-white/20 text-xs"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(cartItem.item._id)}
                        className="p-2 text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}

                  {/* Customer Details Form */}
                  <form onSubmit={handleSubmitOrder} className="pt-4 border-t border-white/10 space-y-3">
                    <h3 className="text-xs uppercase font-bold tracking-widest text-gold-400">Checkout Details</h3>
                    <div>
                      <label className="block text-xs text-cream/70 mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full px-3 py-2 bg-coffee-950 border border-white/10 rounded-lg text-sm focus:border-gold-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-cream/70 mb-1">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-3 py-2 bg-coffee-950 border border-white/10 rounded-lg text-sm focus:border-gold-500 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-1">
                      {(['Dine-In', 'Takeaway', 'Workstation Delivery'] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setOrderType(type)}
                          className={`py-1.5 text-xs rounded-lg border font-medium transition ${
                            orderType === type
                              ? 'bg-gold-500 text-coffee-950 border-gold-500 font-bold'
                              : 'bg-coffee-950 border-white/10 text-cream/70 hover:border-gold-500/50'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>

                    {orderType === 'Dine-In' && (
                      <div>
                        <label className="block text-xs text-cream/70 mb-1">Table Number</label>
                        <input
                          type="text"
                          value={tableNumber}
                          onChange={(e) => setTableNumber(e.target.value)}
                          placeholder="e.g. Table 04"
                          className="w-full px-3 py-2 bg-coffee-950 border border-white/10 rounded-lg text-sm focus:border-gold-500 focus:outline-none"
                        />
                      </div>
                    )}

                    <div className="pt-4 border-t border-white/10 space-y-3">
                      <div className="flex justify-between items-center text-sm font-bold">
                        <span>Total Payable</span>
                        <span className="text-gold-400 font-mono text-lg">₹{totalAmount}</span>
                      </div>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3 bg-gold-500 text-coffee-950 font-bold rounded-xl hover:bg-gold-400 transition shadow-lg shadow-gold-500/20 disabled:opacity-50"
                      >
                        {isSubmitting ? 'Placing Order...' : 'Place Order Now'}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
