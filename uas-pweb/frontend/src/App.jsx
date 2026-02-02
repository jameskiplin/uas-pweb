import { useState } from 'react';
import WalletConnect from './components/WalletConnect';
import BalanceDisplay from './components/BalanceDisplay';
import TransactionList from './components/TransactionList';
import DonationForm from './components/DonationForm';
import { useWallet } from './hooks/useWallet';

export default function App() {
  const { isConnected, account } = useWallet();
  const [refreshKey, setRefreshKey] = useState(0);

  const handleDonationSuccess = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-800 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      {/* Header */}
      <header className="relative border-b border-gray-800 bg-gray-900 bg-opacity-50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                Donation Platform
              </h1>
              <p className="text-gray-400 text-sm sm:text-base mt-1">
                Decentralized blockchain-based donations on Ethereum Sepolia
              </p>
            </div>
            <div className="w-full sm:w-auto">
              <WalletConnect />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {!isConnected ? (
          // Not Connected State
          <div className="grid place-items-center min-h-96">
            <div className="text-center max-w-md">
              <div className="mx-auto mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-900 bg-opacity-50 rounded-full border border-purple-700">
                  <svg className="w-8 h-8 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.3 12.9c0-.1 0-.2 0-.3.01-3.44-2.77-6.2-6.2-6.2-3.44 0-6.2 2.76-6.2 6.2s2.76 6.2 6.2 6.2c.1 0 .2 0 .3 0l3.62 3.62c.48.48 1.27.48 1.75 0 .48-.48.48-1.27 0-1.75L12.9 12.9zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm3.5-9.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
                  </svg>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Connect Your Wallet</h2>
              <p className="text-gray-400 mb-6">
                Connect your MetaMask wallet to start making donations on the Ethereum Sepolia testnet.
              </p>
              <div className="bg-gray-800 rounded-lg p-4 text-left text-sm text-gray-300 space-y-2">
                <p className="font-medium text-white">Getting Started:</p>
                <ul className="space-y-1 text-xs">
                  <li>✓ Install MetaMask browser extension</li>
                  <li>✓ Switch to Ethereum Sepolia network</li>
                  <li>✓ Get free testnet ETH from faucet</li>
                  <li>✓ Click "Connect Wallet" button above</li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          // Connected State
          <div className="space-y-8">
            {/* Top Section: Balance and Donation */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Balance Display */}
              <div className="lg:col-span-1">
                <BalanceDisplay />
              </div>

              {/* Donation Form */}
              <div className="lg:col-span-2">
                <DonationForm onDonationSuccess={handleDonationSuccess} />
              </div>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                <p className="text-gray-400 text-sm mb-1">Connected Wallet</p>
                <p className="text-white font-mono text-sm">{account.slice(0, 6)}...{account.slice(-4)}</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                <p className="text-gray-400 text-sm mb-1">Network</p>
                <p className="text-white font-medium text-sm">Sepolia Testnet</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                <p className="text-gray-400 text-sm mb-1">Status</p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <p className="text-white font-medium text-sm">Connected</p>
                </div>
              </div>
              <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                <p className="text-gray-400 text-sm mb-1">Chain ID</p>
                <p className="text-white font-mono text-sm">11155111</p>
              </div>
            </div>

            {/* Transaction History */}
            <div key={refreshKey}>
              <TransactionList />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gray-800 mt-12 sm:mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* About */}
            <div>
              <h3 className="font-semibold text-white mb-3">About</h3>
              <p className="text-gray-400 text-sm">
                A decentralized donation platform built with React, Solidity, and Ethereum blockchain technology.
              </p>
            </div>

            {/* Resources */}
            <div>
              <h3 className="font-semibold text-white mb-3">Resources</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="https://sepolia.etherscan.io" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors">
                    Sepolia Etherscan
                  </a>
                </li>
                <li>
                  <a href="https://metamask.io" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors">
                    MetaMask
                  </a>
                </li>
                <li>
                  <a href="https://www.alchemy.com/faucets/ethereum-sepolia" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors">
                    Sepolia Faucet
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold text-white mb-3">Contact</h3>
              <p className="text-gray-400 text-sm mb-2">
                GitHub: <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300">github.com</a>
              </p>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-500 text-sm text-center">
              © 2025 Donation Platform. Built for Sepolia Testnet | CPMK 2: Full-Stack Web3 Development
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
