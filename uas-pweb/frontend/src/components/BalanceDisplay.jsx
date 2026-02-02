import { useWallet } from '../hooks/useWallet';
import { useEffect, useState } from 'react';

export default function BalanceDisplay() {
  const { account, balance, provider, updateBalance } = useWallet();
  const [isUpdating, setIsUpdating] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Auto update balance setiap 10 detik
  useEffect(() => {
    if (!account) return;

    const interval = setInterval(async () => {
      setIsUpdating(true);
      await updateBalance();
      setLastUpdated(new Date());
      setIsUpdating(false);
    }, 10000);

    return () => clearInterval(interval);
  }, [account, updateBalance]);

  if (!account) {
    return (
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700">
        <p className="text-center text-gray-400">Connect your wallet to see balance</p>
      </div>
    );
  }

  const formattedBalance = parseFloat(balance).toFixed(4);
  const shortAddress = `${account.slice(0, 6)}...${account.slice(-4)}`;

  return (
    <div className="bg-gradient-to-br from-purple-900 to-purple-800 rounded-xl p-6 border border-purple-700 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-purple-200">Wallet Balance</h3>
        <button
          onClick={updateBalance}
          disabled={isUpdating}
          className="p-1 hover:bg-purple-700 rounded-lg transition-colors disabled:opacity-50"
          title="Refresh balance"
        >
          <svg
            className={`w-4 h-4 text-purple-300 ${isUpdating ? 'animate-spin' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-purple-200 text-xs uppercase tracking-wider mb-1">Available Balance</p>
          <p className="text-4xl font-bold text-white">{formattedBalance}</p>
          <p className="text-purple-300 text-sm mt-1">ETH (Sepolia Testnet)</p>
        </div>

        <div className="pt-3 border-t border-purple-700">
          <p className="text-purple-200 text-xs uppercase tracking-wider mb-1">Wallet Address</p>
          <div className="flex items-center gap-2">
            <p className="text-sm font-mono text-purple-100">{shortAddress}</p>
            <button
              onClick={() => navigator.clipboard.writeText(account)}
              className="p-1 hover:bg-purple-700 rounded transition-colors"
              title="Copy address"
            >
              <svg className="w-4 h-4 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
            </button>
          </div>
        </div>

        {lastUpdated && (
          <div className="pt-2 text-xs text-purple-400">
            Last updated: {lastUpdated.toLocaleTimeString()}
          </div>
        )}
      </div>
    </div>
  );
}
