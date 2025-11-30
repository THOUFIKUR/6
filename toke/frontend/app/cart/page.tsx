'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart, CartItem } from '@/context/CartContext';
import { useTheme } from '@/context/ThemeContext';
import Link from 'next/link';
import { FiPlus, FiMinus, FiTrash2, FiArrowLeft } from 'react-icons/fi';

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, getSubtotal, getTotal } = useCart();
  const { settings } = useTheme();
  const router = useRouter();
  const [showCustomItemForm, setShowCustomItemForm] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customPrice, setCustomPrice] = useState('0');
  const { addItem } = useCart();

  const themeColor = settings?.themeColor || '#007bff';
  const buttonColor = settings?.buttonColor || '#007bff';

  const handleCheckout = () => {
    if (items.length === 0) {
      alert('Cart is empty!');
      return;
    }
    router.push('/payment');
  };

  const handleAddCustomItem = () => {
    const price = parseFloat(customPrice);
    if (!customName.trim()) {
      alert('Please enter item name');
      return;
    }
    if (price < 0 || price > 150) {
      alert('Price must be between ₹0 and ₹150');
      return;
    }

    addItem({
      name: customName.trim(),
      price: price,
      quantity: 1,
      custom: true,
    });

    setCustomName('');
    setCustomPrice('0');
    setShowCustomItemForm(false);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: settings?.backgroundColor || '#ffffff' }}>
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Link
            href="/"
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <FiArrowLeft size={24} />
          </Link>
          <h1 className="text-3xl font-bold" style={{ color: themeColor }}>
            Shopping Cart
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">Your cart is empty</p>
            <Link
              href="/"
              className="inline-block px-6 py-2 rounded-lg text-white"
              style={{ backgroundColor: themeColor }}
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="bg-white p-4 rounded-lg shadow-md flex gap-4"
                >
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold">{item.name}</h3>
                      {item.custom && (
                        <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                          Custom
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 mb-2">
                      ₹{item.price} × {item.quantity}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(index, item.quantity - 1)}
                        className="p-1 rounded hover:bg-gray-100"
                      >
                        <FiMinus size={18} />
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(index, item.quantity + 1)}
                        className="p-1 rounded hover:bg-gray-100"
                      >
                        <FiPlus size={18} />
                      </button>
                      <button
                        onClick={() => removeItem(index)}
                        className="ml-auto p-2 text-red-600 hover:bg-red-50 rounded"
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Custom Item Form */}
              {showCustomItemForm ? (
                <div className="bg-white p-4 rounded-lg shadow-md">
                  <h3 className="font-semibold mb-3">Add Custom Item</h3>
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Item name"
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                    <input
                      type="number"
                      placeholder="Price (₹0-150)"
                      min="0"
                      max="150"
                      value={customPrice}
                      onChange={(e) => setCustomPrice(e.target.value)}
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={handleAddCustomItem}
                        className="flex-1 px-4 py-2 rounded-lg text-white"
                        style={{ backgroundColor: buttonColor }}
                      >
                        Add
                      </button>
                      <button
                        onClick={() => {
                          setShowCustomItemForm(false);
                          setCustomName('');
                          setCustomPrice('0');
                        }}
                        className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowCustomItemForm(true)}
                  className="w-full py-3 border-2 border-dashed rounded-lg hover:bg-gray-50 transition-colors"
                  style={{ borderColor: themeColor, color: themeColor }}
                >
                  + Add Custom Item
                </button>
              )}
            </div>

            {/* Bill Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-lg shadow-md sticky top-4">
                <h2 className="text-xl font-bold mb-4">Bill Summary</h2>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>₹{getSubtotal().toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span style={{ color: themeColor }}>₹{getTotal().toFixed(2)}</span>
                  </div>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: buttonColor }}
                >
                  Proceed to Checkout
                </button>
                <button
                  onClick={clearCart}
                  className="w-full mt-2 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

