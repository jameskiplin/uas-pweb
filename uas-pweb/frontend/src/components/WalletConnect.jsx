import { useWallet } from '../hooks/useWallet';
import { useState } from 'react';

export default function WalletConnect() {
  const { account, isConnecting, error, isConnected, connectWallet, disconnectWallet } = useWallet();
  const [showError, setShowError] = useState(false);

  const handleConnect = async () => {
    const success = await connectWallet();
    if (!success && error) {
      setShowError(true);
    }
  };

  const handleDisconnect = () => {
    disconnectWallet();
    setShowError(false);
  };

  const formatAddress = (addr) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <div className="flex items-center gap-3">
      {isConnected ? (
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-gray-300">{formatAddress(account)}</span>
          </div>
          <button
            onClick={handleDisconnect}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors duration-200 text-sm sm:text-base"
          >
            Disconnect
          </button>
        </div>
      ) : (
        <button
          onClick={handleConnect}
          disabled={isConnecting}
          className="px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-all duration-200 text-sm sm:text-base"
        >
          {isConnecting ? 'Menghubungkan...' : 'Connect Wallet'}
        </button>
      )}

      {showError && error && (
        <div className="fixed bottom-4 right-4 max-w-sm bg-red-900 border border-red-700 text-red-100 px-4 py-3 rounded-lg flex items-start gap-3 animate-slide-in">
          <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          <div className="flex-1">
            <p className="font-medium">Gagal Menghubungkan Wallet</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
          <button
            onClick={() => setShowError(false)}
            className="text-red-300 hover:text-red-100"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
