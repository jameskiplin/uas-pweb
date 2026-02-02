import { useState } from 'react';
import { ethers } from 'ethers';
import { useWallet } from '../hooks/useWallet';
import DONATION_CONTRACT_ABI from '../abi/DonationContractABI.json';

// ⚠️ PENTING: GANTI DENGAN ADDRESS CONTRACT YANG SUDAH DI-DEPLOY KE SEPOLIA
// Ambil dari Remix IDE setelah deploy
const CONTRACT_ADDRESS = '0xFBd2c28dec067a4a1A442fC4b7c0180893Edb775';

export default function DonationForm({ onDonationSuccess }) {
  const { signer, account, updateBalance, balance } = useWallet();
  const [amount, setAmount] = useState('0.01');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [txHash, setTxHash] = useState('');
  const [estimatedGas, setEstimatedGas] = useState('0');

  const handleDonate = async (e) => {
    e.preventDefault();
    
    if (!account) {
      setError('Please connect your wallet first');
      return;
    }

    if (!signer) {
      setError('Signer not available');
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    // Validasi balance
    const currentBalance = parseFloat(balance);
    const donationAmount = parseFloat(amount);
    const estimatedGasFee = 0.005;

    if (currentBalance < donationAmount + estimatedGasFee) {
      setError(`Insufficient balance! You have ${currentBalance.toFixed(4)} ETH but need ${(donationAmount + estimatedGasFee).toFixed(4)} ETH (donation + gas fee).`);
      return;
    }

    setIsSubmitting(true);
    setError('');
    setSuccess('');
    setTxHash('');

    try {
      // Convert amount to Wei
      const donationAmountWei = ethers.parseEther(amount);

      // Create contract instance
      const contract = new ethers.Contract(CONTRACT_ADDRESS, DONATION_CONTRACT_ABI, signer);

      // Send donation transaction
      const tx = await contract.donate({ 
        value: donationAmountWei,
        gasLimit: 200000
      });
      
      setTxHash(tx.hash);
      setSuccess(`📤 Transaction sent! Waiting for confirmation...`);

      // Wait for confirmation
      const receipt = await tx.wait();
      
      if (receipt && receipt.status === 1) {
        setSuccess(`✅ Donation successful! ${amount} ETH donated.\n\nTransaction: ${tx.hash}`);
        setAmount('0.01');
        
        // Update balance after successful donation
        setTimeout(() => {
          updateBalance();
          if (onDonationSuccess) onDonationSuccess();
        }, 2000);
      } else {
        setError('❌ Transaction failed. Please try again.');
        setTxHash('');
      }
    } catch (err) {
      let errorMessage = 'Gagal mengirim donasi';
      
      if (err.code === 'ACTION_REJECTED') {
        errorMessage = '❌ Anda membatalkan transaksi';
      } else if (err.code === 'CALL_EXCEPTION' || err.code === 'UNPREDICTABLE_GAS_LIMIT') {
        errorMessage = '❌ Contract error. Check contract address is correct.';
      } else if (err.message?.includes('insufficient')) {
        errorMessage = `❌ Insufficient balance`;
      } else if (err.reason) {
        errorMessage = `❌ ${err.reason}`;
      } else if (err.message) {
        errorMessage = `❌ ${err.message.substring(0, 100)}`;
      }

      setError(errorMessage);
      console.error('Error donating:', err);
    }

    setIsSubmitting(false);
  };

  const quickAmounts = ['0.01', '0.02', '0.03', '0.05'];

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border border-gray-700 p-6 shadow-lg">
      <h3 className="text-xl font-bold text-white mb-6">Make a Donation</h3>

      <form onSubmit={handleDonate} className="space-y-6">
        {/* Amount Input */}
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-300 mb-2">
            Amount (ETH)
          </label>
          <div className="relative">
            <input
              type="number"
              id="amount"
              step="0.001"
              min="0.001"
              max={parseFloat(balance) - 0.005}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              disabled={isSubmitting || !account}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="0.0"
            />
            <span className="absolute right-4 top-3 text-gray-400">ETH</span>
          </div>
          <div className="flex justify-between mt-2">
            <p className="text-xs text-gray-400">
              Minimum: 0.001 ETH | On Sepolia Testnet
            </p>
            <p className="text-xs text-gray-400">
              Balance: {parseFloat(balance).toFixed(4)} ETH
            </p>
          </div>
          {parseFloat(amount) > 0 && (
            <p className="text-xs text-yellow-400 mt-2">
              💡 Estimated total: {(parseFloat(amount) + 0.005).toFixed(4)} ETH (donation + ~0.005 ETH gas)
            </p>
          )}
        </div>

        {/* Quick Amount Buttons */}
        <div>
          <label className="text-sm font-medium text-gray-300 mb-2 block">Quick Select</label>
          <div className="grid grid-cols-4 gap-2">
            {quickAmounts.map((quickAmount) => (
              <button
                key={quickAmount}
                type="button"
                onClick={() => setAmount(quickAmount)}
                disabled={isSubmitting || !account}
                className={`py-2 rounded-lg font-medium text-sm transition-all ${
                  amount === quickAmount
                    ? 'bg-purple-600 text-white border border-purple-500'
                    : 'bg-gray-700 text-gray-300 border border-gray-600 hover:bg-gray-600 disabled:opacity-50'
                }`}
              >
                {quickAmount}
              </button>
            ))}
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="bg-red-900 bg-opacity-30 border border-red-700 rounded-lg p-3 flex items-start gap-3">
            <svg className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <div>
              <p className="font-medium text-red-300">Error</p>
              <p className="text-sm text-red-200 mt-1">{error}</p>
            </div>
          </div>
        )}

        {/* Success Alert */}
        {success && (
          <div className="bg-green-900 bg-opacity-30 border border-green-700 rounded-lg p-3 flex items-start gap-3">
            <svg className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <div>
              <p className="font-medium text-green-300">Success!</p>
              <p className="text-sm text-green-200 mt-1">{success}</p>
              {txHash && (
                <a
                  href={`https://sepolia.etherscan.io/tx/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-green-400 hover:text-green-300 mt-2 inline-flex items-center gap-1"
                >
                  View on Etherscan
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M11 3a1 1 0 100 2h3.586L9.293 11.293a1 1 0 001.414 1.414L15.586 6h-3.586a1 1 0 100-2h5a1 1 0 011 1v5a1 1 0 11-2 0V4a1 1 0 01-1-1z" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting || !account}
          className="w-full py-3 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              <span>Processing...</span>
            </>
          ) : !account ? (
            'Connect Wallet to Donate'
          ) : (
            'Donate Now'
          )}
        </button>

        {/* Info */}
        <div className="bg-blue-900 bg-opacity-20 border border-blue-700 rounded-lg p-3 text-xs text-blue-200">
          <p className="font-medium mb-2">⚠️ PENTING!</p>
          <ul className="space-y-1 mb-3">
            <li>• <strong>Contract Address HARUS di-update!</strong> File: <code className="bg-blue-950 px-1 py-0.5 rounded">DonationForm.jsx baris 8</code></li>
            <li>• Deploy contract di Remix IDE ke Sepolia testnet</li>
            <li>• Copy address contract dari Remix</li>
            <li>• Ganti placeholder dengan address yang benar</li>
          </ul>
          <p className="font-medium mb-2">📌 Langkah Deploy:</p>
          <ol className="space-y-1">
            <li>1. Buka <a href="https://remix.ethereum.org/" target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:text-blue-200 underline">Remix IDE</a></li>
            <li>2. Paste DonationContract.sol code</li>
            <li>3. Compile (Solidity Compiler)</li>
            <li>4. Deploy dengan MetaMask ke Sepolia</li>
            <li>5. Copy contract address setelah deploy</li>
            <li>6. Update address di file ini</li>
          </ol>
          <p className="text-yellow-300 mt-3 font-medium">Gas fee estimasi ~0.005 ETH per transaksi</p>
        </div>
      </form>
    </div>
  );
}
