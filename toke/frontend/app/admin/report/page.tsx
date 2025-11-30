'use client';

import { useEffect, useState } from 'react';
import { useTheme } from '@/context/ThemeContext';
import api from '@/lib/api';
import { FiPrinter, FiArrowLeft } from 'react-icons/fi';
import { useRouter } from 'next/navigation';

interface Transaction {
  id: string;
  items: any[];
  subtotal: number;
  total: number;
  paymentStatus: boolean;
  upiTransactionId?: string;
  timestamp: string;
}

export default function ReportPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const { settings } = useTheme();
  const router = useRouter();

  useEffect(() => {
    fetchTransactions();
  }, []);

  useEffect(() => {
    // Auto-print when page loads
    window.addEventListener('load', handlePrint);
    return () => window.removeEventListener('load', handlePrint);
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await api.get('/api/transactions');
      // Filter only paid transactions
      const paidTransactions = response.data.filter((t: Transaction) => t.paymentStatus);
      setTransactions(paidTransactions);
    } catch (error) {
      console.error('Failed to fetch transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const themeColor = settings?.themeColor || '#007bff';
  const totalSales = transactions.reduce((sum, t) => sum + t.total, 0);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading report...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: settings?.backgroundColor || '#ffffff' }}>
      <div className="container mx-auto px-4 py-6">
        {/* Print Controls */}
        <div className="no-print mb-6 flex items-center gap-4">
          <button
            onClick={() => router.push('/admin/transactions')}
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
            Print Report
          </button>
        </div>

        {/* Report */}
        <div className="bg-white p-8 rounded-lg shadow-lg">
          {/* Logo */}
          {settings?.logo && (
            <div className={`flex mb-6 ${settings.logoPosition === 'right' ? 'justify-end' : 'justify-start'}`}>
              <img
                src={settings.logo}
                alt="Logo"
                className={`w-24 h-24 object-contain ${
                  settings.logoShape === 'circle' ? 'rounded-full' : 'rounded-lg'
                }`}
              />
            </div>
          )}

          {/* Report Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2" style={{ color: themeColor }}>
              Transaction Report
            </h1>
            <p className="text-gray-600">
              Generated on {new Date().toLocaleString()}
            </p>
          </div>

          <hr className="mb-6" />

          {/* Summary */}
          <div className="mb-8 p-4 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Total Transactions</p>
                <p className="text-2xl font-bold">{transactions.length}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Sales</p>
                <p className="text-2xl font-bold" style={{ color: themeColor }}>
                  ₹{totalSales.toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          {/* Transactions Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2" style={{ borderColor: themeColor }}>
                  <th className="text-left py-3 px-4">Date & Time</th>
                  <th className="text-left py-3 px-4">Items</th>
                  <th className="text-right py-3 px-4">Total</th>
                  <th className="text-left py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => (
                  <tr key={transaction.id} className="border-b">
                    <td className="py-3 px-4">
                      {new Date(transaction.timestamp).toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      {Array.isArray(transaction.items) ? (
                        <div className="space-y-1">
                          {transaction.items.map((item: any, idx: number) => (
                            <p key={idx} className="text-sm">
                              {item.name} × {item.quantity} @ ₹{item.price}
                            </p>
                          ))}
                        </div>
                      ) : (
                        <span className="text-gray-400">No items</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right font-semibold">
                      ₹{transaction.total.toFixed(2)}
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-green-800 font-semibold">PAID</span>
                      {transaction.upiTransactionId && (
                        <p className="text-xs text-gray-500 mt-1">
                          UPI: {transaction.upiTransactionId}
                        </p>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 font-bold" style={{ borderColor: themeColor }}>
                  <td colSpan={2} className="py-3 px-4">
                    Grand Total
                  </td>
                  <td className="py-3 px-4 text-right" style={{ color: themeColor }}>
                    ₹{totalSales.toFixed(2)}
                  </td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Footer */}
          <div className="text-center text-gray-600 text-sm mt-8">
            <p>End of Report</p>
          </div>
        </div>
      </div>
    </div>
  );
}

