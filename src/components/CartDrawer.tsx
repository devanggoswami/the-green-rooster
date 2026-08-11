import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, CheckCircle2, Clock, MapPin, Sparkles } from 'lucide-react';
import { CartItem } from '../types';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onClearCart,
}) => {
  const [orderType, setOrderType] = useState<'pickup' | 'delivery'>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.menuItem.price * item.quantity,
    0
  );
  const deliveryFee = orderType === 'delivery' ? 3.50 : 0;
  const grandTotal = subtotal + deliveryFee;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) return;
    if (orderType === 'delivery' && !deliveryAddress.trim()) return;

    const newId = `ORD-${Math.floor(10000 + Math.random() * 90000)}`;
    setOrderId(newId);
    setIsOrderPlaced(true);
  };

  const handleResetOrder = () => {
    onClearCart();
    setIsOrderPlaced(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-md bg-emerald-950 border-l border-emerald-800 text-white shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-6 bg-emerald-900/60 border-b border-emerald-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500 text-emerald-950 font-bold">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">Your Takeaway Order</h3>
                <p className="text-xs text-emerald-200">The Green Rooster • Kerry</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-emerald-400 hover:text-white rounded-lg hover:bg-emerald-800/60"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {isOrderPlaced ? (
              /* Order Confirmation View */
              <div className="text-center py-8 space-y-5 animate-fade-in">
                <div className="w-16 h-16 bg-amber-500 text-emerald-950 rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce">
                  <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
                </div>
                <h4 className="text-2xl font-bold text-white">Takeaway Order Confirmed!</h4>
                <p className="text-emerald-200 text-xs">
                  Your order <span className="font-mono text-amber-400 font-bold">{orderId}</span> has been sent to our kitchen.
                </p>

                <div className="bg-emerald-900/80 p-4 rounded-2xl border border-emerald-800 text-left space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-300">Order Mode:</span>
                    <span className="font-bold text-white uppercase">{orderType}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-300">Estimated Ready Time:</span>
                    <span className="font-bold text-amber-400">15 - 20 minutes</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-300">Total Paid:</span>
                    <span className="font-bold text-white">€{grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="p-3 bg-amber-400/10 border border-amber-400/20 rounded-xl text-xs text-amber-300 flex items-center gap-2 text-left">
                  <Clock className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>We will send an SMS update to {customerPhone} when ready for pickup/dispatch!</span>
                </div>

                <button
                  onClick={handleResetOrder}
                  className="w-full bg-amber-500 text-emerald-950 font-bold py-3.5 rounded-xl shadow-md hover:bg-amber-400"
                >
                  Done
                </button>
              </div>
            ) : cartItems.length === 0 ? (
              /* Empty Cart View */
              <div className="text-center py-20 space-y-4">
                <ShoppingBag className="w-16 h-16 text-emerald-700 mx-auto" />
                <h4 className="text-xl font-bold text-white">Your Cart is Empty</h4>
                <p className="text-emerald-200 text-xs max-w-xs mx-auto">
                  Add some delicious quarter pounders, fish & chips, or taco fries from our menu!
                </p>
              </div>
            ) : (
              /* Active Cart List */
              <>
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <div
                      key={item.menuItem.id}
                      className="bg-emerald-900/50 border border-emerald-800/80 rounded-2xl p-3.5 flex items-center gap-3"
                    >
                      <img
                        src={item.menuItem.image}
                        alt={item.menuItem.name}
                        className="w-16 h-16 rounded-xl object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h5 className="text-sm font-bold text-white truncate">
                          {item.menuItem.name}
                        </h5>
                        <p className="text-xs text-amber-400 font-bold">
                          €{(item.menuItem.price * item.quantity).toFixed(2)}
                        </p>
                      </div>

                      {/* Quantity Selector */}
                      <div className="flex items-center gap-1.5 bg-emerald-950 px-2 py-1 rounded-lg border border-emerald-800">
                        <button
                          onClick={() => onUpdateQuantity(item.menuItem.id, -1)}
                          className="text-emerald-300 hover:text-white p-0.5"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.menuItem.id, 1)}
                          className="text-emerald-300 hover:text-white p-0.5"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Type Selector */}
                <div className="pt-4 border-t border-emerald-800 space-y-3">
                  <label className="text-xs font-bold uppercase text-emerald-300 block">
                    Fulfilment Method
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setOrderType('pickup')}
                      className={`p-3 rounded-xl border text-xs font-bold transition-all ${
                        orderType === 'pickup'
                          ? 'bg-amber-500 text-emerald-950 border-amber-400'
                          : 'bg-emerald-950 text-emerald-200 border-emerald-800'
                      }`}
                    >
                      Takeaway Pickup (Free)
                    </button>
                    <button
                      type="button"
                      disabled
                      className="p-3 rounded-xl border text-xs font-bold transition-all bg-emerald-950/40 text-emerald-500 border-emerald-900/40 cursor-not-allowed opacity-60 flex flex-col items-center justify-center"
                    >
                      <span>Local Delivery</span>
                      <span className="text-[9px] text-amber-500 font-bold uppercase tracking-wider mt-0.5">Coming Soon</span>
                    </button>
                  </div>
                </div>

                {/* Form Fields */}
                <form onSubmit={handleCheckout} id="takeaway-checkout-form" className="space-y-3 pt-2">
                  <div>
                    <label className="text-[11px] font-bold text-emerald-300 block mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Patrick Murphy"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-emerald-950 border border-emerald-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-emerald-300 block mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+353 87 123 4567"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-emerald-950 border border-emerald-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>

                  {orderType === 'delivery' && (
                    <div>
                      <label className="text-[11px] font-bold text-emerald-300 block mb-1">
                        Delivery Address in Kerry *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="House no, Street name, Town"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        className="w-full bg-emerald-950 border border-emerald-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                      />
                    </div>
                  )}

                  <div>
                    <label className="text-[11px] font-bold text-emerald-300 block mb-1">
                      Kitchen Notes (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Extra curry sauce, no salt"
                      value={specialInstructions}
                      onChange={(e) => setSpecialInstructions(e.target.value)}
                      className="w-full bg-emerald-950 border border-emerald-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                </form>
              </>
            )}
          </div>

          {/* Footer & Checkout Action */}
          {!isOrderPlaced && cartItems.length > 0 && (
            <div className="p-6 bg-emerald-900/80 border-t border-emerald-800 space-y-3">
              <div className="space-y-1.5 text-xs text-emerald-200">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-bold text-white">€{subtotal.toFixed(2)}</span>
                </div>
                {orderType === 'delivery' && (
                  <div className="flex justify-between">
                    <span>Delivery Fee:</span>
                    <span className="font-bold text-white">€{deliveryFee.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-extrabold text-amber-400 pt-2 border-t border-emerald-800">
                  <span>Grand Total:</span>
                  <span>€{grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                form="takeaway-checkout-form"
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-emerald-950 font-extrabold py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-2 text-sm"
              >
                <span>Submit Takeaway Order</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
