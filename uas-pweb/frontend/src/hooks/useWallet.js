import { useContext } from 'react';
import { WalletContext } from '../context/WalletContext';

export function useWallet() {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet harus digunakan dalam WalletProvider');
  }
  return context;
}
