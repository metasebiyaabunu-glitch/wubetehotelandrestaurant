import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Plus, Minus, Trash2, Check, Flame, HelpCircle, Utensils, Award } from 'lucide-react';
import { MENU_ITEMS } from '../data';
import { MenuItem, CartItem } from '../types';

export default function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [tableNumber, setTableNumber] = useState<string>('');
  const [orderType, setOrderType] = useState<'dine-in' | 'takeaway'>('dine-in');
  const [customerName, setCustomerName] = useState<string>('');
  const [orderSubmitted, setOrderSubmitted] = useState<boolean>(false);
  const [lastOrderId, setLastOrderId] = useState<string>('');

  const categories = [
    { id: 'all', name: 'All Dishes' },
    { id: 'signature', name: 'Signature Dishes' },
    { id: 'ethiopian', name: 'Traditional Ethiopian' },
    { id: 'foreign', name: 'Foreign Dishes' },
    { id: 'drinks', name: 'Drinks & House Mead' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === selectedCategory);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.menuItem.id === item.id);
      if (existing) {
        return prev.map(i => i.menuItem.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { menuItem: item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => {
      const existing = prev.find(i => i.menuItem.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(i => i.menuItem.id === itemId ? { ...i, quantity: i.quantity - 1 } : i);
      }
      return prev.filter(i => i.menuItem.id !== itemId);
    });
  };

  const deleteFromCart = (itemId: string) => {
    setCart(prev => prev.filter(i => i.menuItem.id !== itemId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (orderType === 'dine-in' && !tableNumber) return;
    if (!customerName) return;

    // Simulate placing order
    const randomId = 'WUB-' + Math.floor(1000 + Math.random() * 9000);
    setLastOrderId(randomId);
    setOrderSubmitted(true);
    setCart([]);
  };

  const resetOrder = () => {
    setOrderSubmitted(false);
    setTableNumber('');
    setCustomerName('');
    setLastOrderId('');
  };

  return (
    <div className="bg-brand-cream py-12 sm:py-16 border-b border-brand-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] mb-3 text-brand-gold block">Culinary Highlights</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-brand-brown">
            Signature Dining Menu
          </h2>
          <p className="mt-4 text-sm text-brand-brown/80 leading-relaxed max-w-2xl mx-auto">
            Savor the rich heritage of Ethiopian cooking alongside beautifully prepared international specialties. Prepared daily by skilled local chefs with premium fresh ingredients.
          </p>
          <div className="mt-4 flex items-center justify-center space-x-2 text-brand-gold font-bold text-xs uppercase tracking-wider">
            <Award className="h-4 w-4" />
            <span>Famous Raw Beef (Tere Siga), Traditional Kitfo, & Fresh Nile Perch</span>
          </div>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-10 items-start">
          
          {/* Main Menu Grid / List */}
          <div className="lg:col-span-8">
            {/* Category Slider Tabs */}
            <div className="flex space-x-2 overflow-x-auto pb-4 scrollbar-none border-b border-brand-border/60">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all border cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-brand-brown text-white border-brand-brown'
                      : 'bg-transparent text-brand-brown/70 border-brand-border hover:bg-brand-sand/50'
                  }`}
                  id={`cat-btn-${cat.id}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Menu Items Cards Grid */}
            <motion.div 
              layout
              className="mt-8 grid sm:grid-cols-2 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    key={item.id}
                    className="bg-white border border-brand-border overflow-hidden hover:shadow-sm transition-all flex flex-col justify-between"
                    id={`menu-item-card-${item.id}`}
                  >
                    <div>
                      {/* Optional Image */}
                      {item.image && (
                        <div className="aspect-[16:10] w-full relative overflow-hidden bg-brand-sand">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/40 to-transparent" />
                          
                          {/* Signatures overlay */}
                          {item.isSignature && (
                            <div className="absolute top-3 left-3 flex items-center space-x-1 bg-brand-gold text-white text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1">
                              <Award className="h-3.5 w-3.5" />
                              <span>Signature</span>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="p-6">
                        <div className="flex justify-between items-start">
                          <h3 className="font-serif font-bold text-base text-brand-brown leading-tight">
                            {item.name}
                          </h3>
                          {/* Spice Level indicator */}
                          {item.spicyLevel && item.spicyLevel > 0 && (
                            <div className="flex items-center space-x-0.5 ml-2" title={`Spicy Level: ${item.spicyLevel}`}>
                              {[...Array(item.spicyLevel)].map((_, i) => (
                                <Flame key={i} className="h-4 w-4 text-red-500 fill-red-500" />
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Description */}
                        <p className="text-xs text-brand-brown/70 mt-3 leading-relaxed font-sans">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Pricing and Quick Add */}
                    <div className="px-6 pb-6 pt-3 flex items-center justify-between border-t border-brand-border/60 bg-brand-sand/10">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-brown/40">Price</span>
                        <div className="flex items-baseline space-x-1">
                          <span className="font-serif font-bold text-lg text-brand-brown">{item.price}</span>
                          <span className="text-[10px] font-bold text-brand-gold uppercase">ETB</span>
                        </div>
                      </div>

                      <button
                        onClick={() => addToCart(item)}
                        className="flex items-center space-x-1 bg-brand-brown text-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-brand-brown/90 transition-all cursor-pointer"
                        id={`add-to-cart-${item.id}`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add To Tray</span>
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Checkout Simulator Side Panel / Drawer */}
          <div className="lg:col-span-4 mt-8 lg:mt-0 sticky top-24">
            <div className="bg-white border border-brand-border p-6">
              <div className="flex items-center justify-between border-b border-brand-border pb-4">
                <div className="flex items-center space-x-2">
                  <ShoppingCart className="h-5 w-5 text-brand-gold" />
                  <h3 className="font-serif font-bold text-lg text-brand-brown">
                    Tray Simulator
                  </h3>
                </div>
                <span className="bg-brand-sand text-brand-brown text-xs font-bold px-3 py-1 border border-brand-border">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)} Items
                </span>
              </div>

              {orderSubmitted ? (
                /* SUCCESS SCREEN */
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                  id="order-success-screen"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center border border-brand-gold bg-brand-cream text-brand-gold mb-4">
                    <Check className="h-6 w-6" />
                  </div>
                  <h4 className="font-serif font-bold text-lg text-brand-brown">Order Transmitted!</h4>
                  <p className="text-xs text-brand-brown/70 mt-3 px-2 leading-relaxed">
                    Thank you, <span className="font-semibold text-brand-brown">{customerName}</span>! Your order has been registered on our hotel dashboard.
                  </p>
                  
                  <div className="mt-5 bg-brand-sand/30 border border-brand-border p-4 text-left">
                    <div className="flex justify-between text-xs font-mono text-brand-brown/70 mb-2">
                      <span>Order ID:</span>
                      <span className="font-bold text-brand-brown">{lastOrderId}</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono text-brand-brown/70">
                      <span>Service Mode:</span>
                      <span className="font-bold text-brand-brown capitalize">{orderType} {orderType === 'dine-in' && `(Table ${tableNumber})`}</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-brand-brown font-medium mt-5 bg-brand-sand/40 border border-brand-border p-3 leading-normal">
                    💡 Please mention Order ID <strong>{lastOrderId}</strong> to your table server. Our culinary team gets to work immediately!
                  </p>

                  <button
                    onClick={resetOrder}
                    className="mt-6 w-full bg-brand-brown text-white py-3 text-xs font-bold uppercase tracking-widest hover:bg-brand-brown/90 transition-all cursor-pointer"
                  >
                    Place Another Request
                  </button>
                </motion.div>
              ) : (
                /* ACTIVE CART */
                <div className="mt-4">
                  {cart.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center border border-brand-border bg-brand-sand/30 text-brand-brown/50 mb-3">
                        <Utensils className="h-5 w-5" />
                      </div>
                      <p className="text-sm font-serif font-bold text-brand-brown">Your table tray is empty</p>
                      <p className="text-xs text-brand-brown/60 mt-1 max-w-[200px] mx-auto leading-relaxed">Select delicious stews, raw beef cuts, or mead to populate your tray.</p>
                    </div>
                  ) : (
                    <form onSubmit={handlePlaceOrder} className="space-y-4">
                      {/* Cart List */}
                      <div className="max-h-60 overflow-y-auto pr-1 space-y-3 divide-y divide-brand-border/60">
                        {cart.map((item) => (
                          <div key={item.menuItem.id} className="flex items-center justify-between pt-3 first:pt-0">
                            <div className="flex-1 pr-3">
                              <h4 className="text-xs font-bold text-brand-brown leading-snug">
                                {item.menuItem.name}
                              </h4>
                              <p className="text-[10px] font-bold text-brand-gold mt-0.5 uppercase tracking-wider">
                                {item.menuItem.price} ETB
                              </p>
                            </div>

                            <div className="flex items-center space-x-2">
                              <div className="flex items-center bg-brand-sand/30 border border-brand-border">
                                <button
                                  type="button"
                                  onClick={() => removeFromCart(item.menuItem.id)}
                                  className="p-1 text-brand-brown hover:bg-brand-sand/60 transition-colors"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="px-2.5 text-xs font-bold text-brand-brown min-w-[20px] text-center">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => addToCart(item.menuItem)}
                                  className="p-1 text-brand-brown hover:bg-brand-sand/60 transition-colors"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                              
                              <button
                                type="button"
                                onClick={() => deleteFromCart(item.menuItem.id)}
                                className="text-brand-brown/40 hover:text-red-600 p-1 transition-colors"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Total Divider */}
                      <div className="border-t border-brand-border pt-3">
                        <div className="flex justify-between items-baseline">
                          <span className="text-xs font-bold uppercase tracking-widest text-brand-brown/60">Tray Subtotal</span>
                          <div className="flex items-baseline space-x-1">
                            <span className="font-serif font-bold text-xl text-brand-brown">{cartTotal}</span>
                            <span className="text-[10px] font-bold text-brand-gold uppercase">ETB</span>
                          </div>
                        </div>
                      </div>

                      {/* Order Form Fields */}
                      <div className="border-t border-brand-border pt-4 space-y-3">
                        {/* Service Type Selection */}
                        <div>
                          <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Service Type</label>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => setOrderType('dine-in')}
                              className={`py-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                                orderType === 'dine-in'
                                  ? 'bg-brand-brown text-white border-brand-brown'
                                  : 'border-brand-border text-brand-brown/60 hover:bg-brand-sand/20'
                              }`}
                            >
                              Dine-in (Table)
                            </button>
                            <button
                              type="button"
                              onClick={() => setOrderType('takeaway')}
                              className={`py-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                                orderType === 'takeaway'
                                  ? 'bg-brand-brown text-white border-brand-brown'
                                  : 'border-brand-border text-brand-brown/60 hover:bg-brand-sand/20'
                              }`}
                            >
                              Takeaway
                            </button>
                          </div>
                        </div>

                        {/* Customer Name */}
                        <div>
                          <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Your Name</label>
                          <input
                            type="text"
                            required
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder="e.g. Lukas B."
                            className="w-full text-xs border border-brand-border p-2.5 outline-none focus:border-brand-gold bg-brand-sand/10"
                          />
                        </div>

                        {/* Conditional Table Number */}
                        {orderType === 'dine-in' && (
                          <div>
                            <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Table Number</label>
                            <input
                              type="number"
                              required
                              min="1"
                              max="30"
                              value={tableNumber}
                              onChange={(e) => setTableNumber(e.target.value)}
                              placeholder="e.g. 5"
                              className="w-full text-xs border border-brand-border p-2.5 outline-none focus:border-brand-gold bg-brand-sand/10"
                            />
                          </div>
                        )}
                      </div>

                      {/* Place Order CTA */}
                      <button
                        type="submit"
                        className="w-full bg-brand-gold text-white py-3 text-xs font-bold uppercase tracking-[0.2em] shadow-xs hover:bg-brand-gold/90 transition-colors cursor-pointer mt-4"
                        id="submit-order-btn"
                      >
                        Transmit Order
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
