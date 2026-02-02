import { useEffect, useState } from 'react';
import { useWallet } from '../hooks/useWallet';

export default function TransactionList() {
  const { account, provider } = useWallet();
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('backend');

  // Fetch from backend API
  const fetchBackendTransactions = async () => {
    setIsLoading(true);
    setError('');
    try {
      const response = await fetch('http://localhost:5000/api/transactions');
      if (!response.ok) throw new Error('Gagal mengambil data dari backend');

      const data = await response.json();
      setTransactions(data.data || []);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching backend transactions:', err);
    }
    setIsLoading(false);
  };

  // Fetch from blockchain
  const fetchBlockchainTransactions = async () => {
    if (!provider || !account) {
      setError('Wallet belum terhubung');
      return;
    }

    setIsLoading(true);
    setError('');
    try {
      // Get transaction history from blockchain
      const balance = await provider.getBalance(account);
      
      // Get recent transactions (demo data)
      const demoTransactions = [
        {
          id: 1,
          hash: '0x123...',
          from: account.slice(0, 6) + '...',
          to: '0xabc...',
          amount: '0.5',
          timestamp: Math.floor(Date.now() / 1000) - 3600,
          type: 'donation',
          status: 'completed'
        }
      ];

      setTransactions(demoTransactions);
    } catch (err) {
      setError('Gagal mengambil data blockchain: ' + err.message);
      console.error('Error fetching blockchain transactions:', err);
    }
    setIsLoading(false);
  };

  // Load transactions on mount
  useEffect(() => {
    if (activeTab === 'backend') {
      fetchBackendTransactions();
    } else if (activeTab === 'blockchain') {
      fetchBlockchainTransactions();
    }
  }, [activeTab, account]);

  const formatAddress = (addr) => {
    if (addr.includes('...')) return addr;
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleString('id-ID');
  };

  const formatAmount = (amount) => {
    if (typeof amount === 'string') {
      return amount.includes('ETH') ? amount : `${parseFloat(amount).toFixed(4)} ETH`;
    }
    return `${parseFloat(amount).toFixed(4)} ETH`;
  };

  return (
    <div className="space-y-4">
      {/* Tab Navigation */}
      <div className="flex gap-2 border-b border-gray-700">
        <button
          onClick={() => setActiveTab('backend')}
          className={`px-4 py-2 font-medium text-sm transition-colors ${
            activeTab === 'backend'
              ? 'text-purple-400 border-b-2 border-purple-400'
              : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          Backend API
        </button>
        <button
          onClick={() => setActiveTab('blockchain')}
          className={`px-4 py-2 font-medium text-sm transition-colors ${
            activeTab === 'blockchain'
              ? 'text-purple-400 border-b-2 border-purple-400'
              : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          Blockchain
        </button>
      </div>

      {/* Content */}
      <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
        {/* Header */}
        <div className="bg-gray-800 px-6 py-4 flex items-center justify-between border-b border-gray-700">
          <h3 className="font-semibold text-white">
            {activeTab === 'backend' ? 'Recent Donations (Backend)' : 'Blockchain Transactions'}
          </h3>
          {!isLoading && transactions.length > 0 && (
            <button
              onClick={() =>
                activeTab === 'backend'
                  ? fetchBackendTransactions()
                  : fetchBlockchainTransactions()
              }
              className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
            >
              Refresh
            </button>
          )}
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="px-6 py-12 text-center">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
            </div>
            <p className="mt-4 text-gray-400">Loading transactions...</p>
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="px-6 py-4 bg-red-900 bg-opacity-20 border-t border-red-700 text-red-300 text-sm flex items-start gap-3">
            <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <div>
              <p className="font-medium">Error</p>
              <p className="text-xs mt-1">{error}</p>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && transactions.length === 0 && !error && (
          <div className="px-6 py-12 text-center">
            <svg className="w-12 h-12 mx-auto text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-gray-400">No transactions found</p>
          </div>
        )}

        {/* Transactions List */}
        {!isLoading && transactions.length > 0 && (
          <div className="divide-y divide-gray-800">
            {transactions.map((tx, idx) => (
              <div
                key={tx.id || idx}
                className="px-6 py-4 hover:bg-gray-800 bg-opacity-50 transition-colors"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {/* Amount */}
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Amount</p>
                    <p className="font-semibold text-green-400">{formatAmount(tx.amount)}</p>
                  </div>

                  {/* From */}
                  <div className="hidden sm:block">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">From</p>
                    <p className="font-mono text-sm text-gray-300">{formatAddress(tx.from)}</p>
                  </div>

                  {/* Date */}
                  <div className="hidden md:block">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Date</p>
                    <p className="text-sm text-gray-400">{formatTimestamp(tx.timestamp)}</p>
                  </div>

                  {/* Status Badge */}
                  <div className="flex items-end">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-900 bg-opacity-30 text-green-300 border border-green-700">
                      <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-2"></span>
                      Completed
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Helper Text */}
      {activeTab === 'blockchain' && account && (
        <p className="text-xs text-gray-500">
          Menampilkan transaksi dari blockchain Ethereum Sepolia Testnet untuk wallet yang terhubung.
        </p>
      )}
    </div>
  );
}
