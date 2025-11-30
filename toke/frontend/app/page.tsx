'use client';

import { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { useTheme } from '@/context/ThemeContext';
import api from '@/lib/api';
import Link from 'next/link';
import { FiShoppingCart } from 'react-icons/fi';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  image?: string;
  stockAvailable: number;
}

const categories = ['Breakfast', 'Lunch', 'Snacks'];

export default function HomePage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>(categories[0]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();
  const { settings } = useTheme();

  useEffect(() => {
    fetchMenuItems();
  }, [selectedCategory]);

  const fetchMenuItems = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/menu', {
        params: { category: selectedCategory },
      });
      setMenuItems(response.data);
    } catch (error) {
      console.error('Failed to fetch menu items:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (item: MenuItem) => {
    if (item.stockAvailable <= 0) {
      alert('This item is out of stock!');
      return;
    }

    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
      category: item.category,
      custom: false,
    });
  };

  const themeColor = settings?.themeColor || '#007bff';

  return (
    <div className="min-h-screen" style={{ backgroundColor: settings?.backgroundColor || '#ffffff' }}>
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold" style={{ color: themeColor }}>
            Restaurant Menu
          </h1>
          <Link
            href="/cart"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-white"
            style={{ backgroundColor: themeColor }}
          >
            <FiShoppingCart size={24} />
            Cart
          </Link>
        </div>
      </header>

      {/* Category Tabs */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-lg font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              style={
                selectedCategory === category
                  ? { backgroundColor: themeColor }
                  : {}
              }
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading menu items...</p>
          </div>
        ) : menuItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No items available in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-4">
                  <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-lg font-bold" style={{ color: themeColor }}>
                      ₹{item.price}
                    </span>
                    <span
                      className={`text-sm px-2 py-1 rounded ${
                        item.stockAvailable > 0
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {item.stockAvailable > 0 ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                  <button
                    onClick={() => handleAddToCart(item)}
                    disabled={item.stockAvailable <= 0}
                    className={`w-full py-2 rounded-lg font-semibold text-white transition-opacity ${
                      item.stockAvailable <= 0
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'hover:opacity-90'
                    }`}
                    style={
                      item.stockAvailable > 0
                        ? { backgroundColor: themeColor }
                        : {}
                    }
                  >
                    {item.stockAvailable > 0 ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

