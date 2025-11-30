'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useTheme } from '@/context/ThemeContext';
import api from '@/lib/api';
import Link from 'next/link';
import { FiCheck, FiArrowLeft } from 'react-icons/fi';

export default function PaymentPage() {
  const { items, getSubtotal, getTotal, clearCart } = useCart();
  const { settings } = useTheme();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);
  const [transactionId, setTransactionId] = useState<string | null>(null);
  const [upiId, setUpiId] = useState('');
  const [showUpiInput, setShowUpiInput] = useState(false);

  const themeColor = settings?.themeColor || '#007bff';
  const buttonColor = settings?.buttonColor || '#007bff';

  useEffect(() => {
    if (items.length === 0) {
      router.push('/cart');
    }
  }, [items, router]);

  const handleCreateTransaction = async () => {
    try {
      setLoading(true);
      const transactionResponse = await api.post('/api/transactions', {
        items: items.map((item) => ({
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          category: item.category,
          custom: item.custom || false,
        })),
        subtotal: getSubtotal(),
        total: getTotal(),
      });

      const newTransactionId = transactionResponse.data.id;
      setTransactionId(newTransactionId);
      setShowUpiInput(true);
    } catch (error: any) {
      console.error('Transaction creation error:', error);
      alert(error.response?.data?.error || 'Failed to create transaction');
      setLoading(false);
    }
  };

  const handleMarkAsPaid = async () => {
    if (!transactionId) return;

    try {
      setLoading(true);
      await api.put(`/api/transactions/${transactionId}/pay`, {
        upiTransactionId: upiId || undefined,
      });

      // Show success animation
      setPaid(true);
      setTimeout(() => {
        clearCart();
        router.push(`/receipt/${transactionId}`);
      }, 2000);
    } catch (error: any) {
      console.error('Payment error:', error);
      alert(error.response?.data?.error || 'Failed to update payment status');
      setLoading(false);
    }
  };

  const handleIPaid = () => {
    if (!transactionId) {
      handleCreateTransaction();
    } else {
      handleMarkAsPaid();
    }
  };

  const handleShowUpiInput = () => {
    setShowUpiInput(true);
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: settings?.backgroundColor || '#ffffff' }}>
      <div className="container mx-auto px-4 py-6 max-w-2xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Link
            href="/cart"
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <FiArrowLeft size={24} />
          </Link>
          <h1 className="text-3xl font-bold" style={{ color: themeColor }}>
            Payment
          </h1>
        </div>

        {/* Payment Summary */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          <div className="space-y-2 mb-4">
            {items.map((item, index) => (
              <div key={index} className="flex justify-between">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-2 flex justify-between font-bold text-lg">
            <span>Total:</span>
            <span style={{ color: themeColor }}>₹{getTotal().toFixed(2)}</span>
          </div>
        </div>

        {/* Payment Info */}
        {settings?.upiId && (
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h2 className="text-xl font-semibold mb-4">UPI Payment</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">UPI ID:</p>
                <p className="font-mono font-semibold text-lg">{settings.upiId}</p>
              </div>
              {settings.paymentQR && (
                <div className="flex justify-center">
                  <img
                    src={settings.paymentQR}
                    alt="Payment QR Code"
                    className="w-64 h-64 border-2 border-gray-200 rounded-lg"
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Payment Button */}
        {!paid ? (
          <div className="space-y-4">
            {!showUpiInput ? (
              <>
                <button
                  onClick={handleIPaid}
                  disabled={loading}
                  className="w-full py-4 rounded-lg text-white font-semibold text-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ backgroundColor: buttonColor }}
                >
                  {loading ? 'Processing...' : 'I Paid'}
                </button>
                <button
                  onClick={handleShowUpiInput}
                  className="w-full py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  Add UPI Transaction ID
                </button>
              </>
            ) : (
              <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
                <label className="block">
                  <span className="text-sm text-gray-600 mb-1 block">
                    UPI Transaction ID (Optional)
                  </span>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="Enter UPI transaction ID"
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </label>
                <button
                  onClick={handleMarkAsPaid}
                  disabled={loading}
                  className="w-full py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
                  style={{ backgroundColor: buttonColor }}
                >
                  {loading ? 'Processing...' : 'Confirm Payment'}
                </button>
                <button
                  onClick={() => {
                    setUpiId('');
                    handleMarkAsPaid();
                  }}
                  disabled={loading}
                  className="w-full py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  Skip UPI ID
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-8">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mb-4 animate-bounce" style={{ backgroundColor: '#10b981' }}>
              <FiCheck size={40} className="text-white" />
            </div>
            <p className="text-xl font-semibold text-green-600">Payment Confirmed!</p>
            <p className="text-gray-600 mt-2">Redirecting to receipt...</p>
          </div>
        )}
      </div>
    </div>
  );
}

