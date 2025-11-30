'use client';

import { useState, useEffect } from 'react';
import { useTheme } from '@/context/ThemeContext';
import api from '@/lib/api';
import { FiPrinter, FiRefreshCw } from 'react-icons/fi';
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

interface MonthlySales {
  month: string;
  transactions: Transaction[];
  totalSales: number;
  transactionCount: number;
}

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [monthlySales, setMonthlySales] = useState<MonthlySales[]>([]);
  const [loading, setLoading] = useState(true);
  const [showMonthlyReport, setShowMonthlyReport] = useState(false);
  const [showPrintDialog, setShowPrintDialog] = useState(false);
  const { settings } = useTheme();
  const router = useRouter();

  useEffect(() => {
    fetchTransactions();
    fetchMonthlySales();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await api.get('/api/transactions');
      setTransactions(response.data);
    } catch (error) {
      console.error('Failed to fetch transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMonthlySales = async () => {
    try {
      const response = await api.get('/api/transactions/monthly/sales');
      setMonthlySales(response.data);
    } catch (error) {
      console.error('Failed to fetch monthly sales:', error);
    }
  };

  const handleRefreshMonthlyReport = () => {
    setShowPrintDialog(true);
  };

  const handlePrintAll = () => {
    setShowPrintDialog(false);
    router.push('/admin/report');
  };

  const handleLeave = () => {
    setShowPrintDialog(false);
  };

  const themeColor = settings?.themeColor || '#007bff';
  const buttonColor = settings?.buttonColor || '#007bff';

  return (
    <div className="container mx-auto px-4 py-8" style={{ backgroundColor: settings?.backgroundColor || '#f5f5f5', minHeight: 'calc(100vh - 64px)' }}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold" style={{ color: themeColor }}>
          Transactions
        </h1>
        <div className="flex gap-2">
          <button
            onClick={() => setShowMonthlyReport(!showMonthlyReport)}
            className="px-4 py-2 rounded-lg border hover:bg-gray-50"
          >
            {showMonthlyReport ? 'Hide' : 'Show'} Monthly Report
          </button>
          {showMonthlyReport && (
            <button
              onClick={handleRefreshMonthlyReport}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-white"
              style={{ backgroundColor: buttonColor }}
            >
              <FiRefreshCw size={18} />
              Refresh Report
            </button>
          )}
        </div>
      </div>

      {/* Monthly Sales Report */}
      {showMonthlyReport && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-semibold mb-4">Monthly Sales Report</h2>
          {monthlySales.length === 0 ? (
            <p className="text-gray-500">No sales data available.</p>
          ) : (
            <div className="space-y-4">
              {monthlySales.map((monthData) => (
                <div key={monthData.month} className="border-b pb-4 last:border-0">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold text-lg">{monthData.month}</h3>
                    <div className="text-right">
                      <p className="font-bold text-lg" style={{ color: themeColor }}>
                        ₹{monthData.totalSales.toFixed(2)}
                      </p>
                      <p className="text-sm text-gray-600">
                        {monthData.transactionCount} transaction(s)
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              <div className="pt-4 border-t">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-lg">Total:</span>
                  <span className="font-bold text-xl" style={{ color: themeColor }}>
                    ₹{monthlySales.reduce((sum, m) => sum + m.totalSales, 0).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Transactions List */}
      {loading ? (
        <div className="text-center py-12">
          <p>Loading transactions...</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Date & Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Items
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Payment Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(transaction.timestamp).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="max-w-md">
                      {Array.isArray(transaction.items) && transaction.items.length > 0 ? (
                        <div className="space-y-1">
                          {transaction.items.slice(0, 2).map((item: any, idx: number) => (
                            <p key={idx} className="text-sm">
                              {item.name} × {item.quantity}
                            </p>
                          ))}
                          {transaction.items.length > 2 && (
                            <p className="text-sm text-gray-500">
                              +{transaction.items.length - 2} more items
                            </p>
                          )}
                        </div>
                      ) : (
                        <span className="text-gray-400">No items</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-semibold">
                    ₹{transaction.total.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        transaction.paymentStatus
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {transaction.paymentStatus ? 'PAID' : 'NOT PAID'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => router.push(`/receipt/${transaction.id}`)}
                      className="flex items-center gap-1 px-3 py-1 text-blue-600 hover:bg-blue-50 rounded"
                    >
                      <FiPrinter size={16} />
                      <span>View</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {transactions.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No transactions found.
            </div>
          )}
        </div>
      )}

      {/* Print Dialog */}
      {showPrintDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full mx-4">
            <h3 className="text-xl font-semibold mb-4">Print Transaction Report</h3>
            <p className="text-gray-600 mb-6">
              Do you want to print all transactions?
            </p>
            <div className="flex gap-2 justify-end">
              <button
                onClick={handleLeave}
                className="px-4 py-2 border rounded-lg hover:bg-gray-50"
              >
                Leave
              </button>
              <button
                onClick={handlePrintAll}
                className="px-4 py-2 rounded-lg text-white"
                style={{ backgroundColor: buttonColor }}
              >
                Print all transactions
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

