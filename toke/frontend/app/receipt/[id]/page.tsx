'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';
import api from '@/lib/api';
import { FiPrinter, FiArrowLeft } from 'react-icons/fi';

interface Transaction {
  id: string;
  items: Array<{
    name: string;
    price: number;
    quantity: number;
    custom?: boolean;
  }>;
  subtotal: number;
  total: number;
  paymentStatus: boolean;
  upiTransactionId?: string;
  timestamp: string;
}

export default function ReceiptPage() {
  const params = useParams();
  const router = useRouter();
  const { settings } = useTheme();
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransaction();
  }, [params.id]);

  const fetchTransaction = async () => {
    try {
      const response = await api.get(`/api/transactions/${params.id}`);
      setTransaction(response.data);
    } catch (error) {
      console.error('Failed to fetch transaction:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading receipt...</p>
      </div>
    );
  }

  if (!transaction) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Receipt not found</p>
      </div>
    );
  }

  const themeColor = settings?.themeColor || '#007bff';
  const logoPosition = settings?.logoPosition || 'left';
  const logoShape = settings?.logoShape || 'square';

  return (
    <div className="min-h-screen" style={{ backgroundColor: settings?.backgroundColor || '#ffffff' }}>
      <div className="container mx-auto px-4 py-6 max-w-2xl">
        {/* Print Controls */}
        <div className="no-print mb-6 flex items-center gap-4">
          <button
            onClick={() => router.push('/')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <FiArrowLeft size={24} />
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-6 py-2 rounded-lg text-white"
            style={{ backgroundColor: themeColor }}
          >
            <FiPrinter size={20} />
            Print Receipt
          </button>
        </div>

        {/* Receipt */}
        <div className="bg-white p-8 rounded-lg shadow-lg">
          {/* Logo */}
          {settings?.logo && (
            <div
              className={`flex mb-6 ${logoPosition === 'right' ? 'justify-end' : 'justify-start'}`}
            >
              <img
                src={settings.logo}
                alt="Logo"
                className={`w-24 h-24 object-contain ${
                  logoShape === 'circle' ? 'rounded-full' : 'rounded-lg'
                }`}
              />
            </div>
          )}

          {/* Receipt Header */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold mb-2" style={{ color: themeColor }}>
              Restaurant Receipt
            </h1>
            <p className="text-gray-600">
              {new Date(transaction.timestamp).toLocaleString()}
            </p>
          </div>

          <hr className="mb-6" />

          {/* Items */}
          <div className="mb-6">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Item</th>
                  <th className="text-center py-2">Qty</th>
                  <th className="text-right py-2">Price</th>
                  <th className="text-right py-2">Total</th>
                </tr>
              </thead>
              <tbody>
                {transaction.items.map((item, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-2">
                      {item.name}
                      {item.custom && (
                        <span className="ml-2 text-xs text-gray-500">(Custom)</span>
                      )}
                    </td>
                    <td className="text-center py-2">{item.quantity}</td>
                    <td className="text-right py-2">₹{item.price.toFixed(2)}</td>
                    <td className="text-right py-2">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <hr className="mb-6" />

          {/* Totals */}
          <div className="mb-6 space-y-2">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>₹{transaction.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg">
              <span>Total:</span>
              <span style={{ color: themeColor }}>₹{transaction.total.toFixed(2)}</span>
            </div>
          </div>

          {/* Payment Status */}
          <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: transaction.paymentStatus ? '#d1fae5' : '#fee2e2' }}>
            <div className="flex items-center gap-2">
              {transaction.paymentStatus ? (
                <>
                  <span className="text-2xl">✅</span>
                  <span className="font-semibold text-green-800">PAID</span>
                </>
              ) : (
                <>
                  <span className="text-2xl">❌</span>
                  <span className="font-semibold text-red-800">Payment Not Paid</span>
                </>
              )}
            </div>
          </div>

          {/* UPI Transaction ID */}
          {transaction.upiTransactionId && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">UPI Transaction ID:</p>
              <p className="font-mono font-semibold">{transaction.upiTransactionId}</p>
            </div>
          )}

          {/* Footer */}
          <div className="text-center text-gray-600 text-sm mt-8">
            <p>Thank you for your visit!</p>
          </div>
        </div>
      </div>
    </div>
  );
}

