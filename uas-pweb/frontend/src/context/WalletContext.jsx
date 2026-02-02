import { createContext, useState, useCallback, useEffect } from 'react';
import { ethers } from 'ethers';

export const WalletContext = createContext();

export function WalletProvider({ children }) {
  const [account, setAccount] = useState('');
  const [balance, setBalance] = useState('0');
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState('');
  const [isConnected, setIsConnected] = useState(false);

  // Connect wallet
  const connectWallet = useCallback(async () => {
    setIsConnecting(true);
    setError('');
    
    try {
      if (!window.ethereum) {
        setError('MetaMask tidak ditemukan. Silakan install MetaMask terlebih dahulu.');
        setIsConnecting(false);
        return false;
      }

      // Request account access
      await window.ethereum.request({ method: 'eth_requestAccounts' });
      
      // Create provider
      const ethersProvider = new ethers.BrowserProvider(window.ethereum);
      setProvider(ethersProvider);

      // Get signer and address
      const ethersSigner = await ethersProvider.getSigner();
      setSigner(ethersSigner);

      const address = await ethersSigner.getAddress();
      setAccount(address);

      // Get balance
      const balanceWei = await ethersProvider.getBalance(address);
      const balanceEth = ethers.formatEther(balanceWei);
      setBalance(balanceEth);

      setIsConnected(true);
      setIsConnecting(false);
      return true;
    } catch (err) {
      const errorMessage = 
        err.code === 'INVALID_ARGUMENT' ? 'Koneksi ke wallet gagal. Silakan coba lagi.' :
        err.message.includes('User rejected') ? 'Anda menolak koneksi wallet.' :
        err.message || 'Gagal menghubungkan wallet.';
      
      setError(errorMessage);
      setIsConnecting(false);
      return false;
    }
  }, []);

  // Disconnect wallet
  const disconnectWallet = useCallback(() => {
    setAccount('');
    setBalance('0');
    setProvider(null);
    setSigner(null);
    setError('');
    setIsConnected(false);
  }, []);

  // Update balance
  const updateBalance = useCallback(async () => {
    if (provider && account) {
      try {
        const balanceWei = await provider.getBalance(account);
        const balanceEth = ethers.formatEther(balanceWei);
        setBalance(balanceEth);
      } catch (err) {
        console.error('Error updating balance:', err);
      }
    }
  }, [provider, account]);

  // Listen to account changes
  useEffect(() => {
    if (!window.ethereum) return;

    const handleAccountsChanged = (accounts) => {
      if (accounts.length === 0) {
        disconnectWallet();
      } else if (accounts[0] !== account) {
        setAccount(accounts[0]);
        updateBalance();
      }
    };

    const handleChainChanged = () => {
      // Reload page when chain changes
      window.location.reload();
    };

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);

    return () => {
      window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      window.ethereum.removeListener('chainChanged', handleChainChanged);
    };
  }, [account, disconnectWallet, updateBalance]);

  const value = {
    account,
    balance,
    provider,
    signer,
    isConnecting,
    error,
    isConnected,
    connectWallet,
    disconnectWallet,
    updateBalance,
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
}
