# 🎁 Decentralized Donation Platform

> Full-Stack Web3 Application with Blockchain Integration (CPMK 2)

[![Ethereum](https://img.shields.io/badge/Ethereum-Sepolia-blue)](https://sepolia.etherscan.io/)
[![React](https://img.shields.io/badge/React-18.2-61dafb)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green)](https://nodejs.org/)
[![Solidity](https://img.shields.io/badge/Solidity-0.8.19-363636)](https://soliditylang.org/)
[![License](https://img.shields.io/badge/License-MIT-green)](#license)

## 📋 Project Overview

Aplikasi web3 donation yang mengintegrasikan blockchain Ethereum Sepolia dengan antarmuka web yang responsif. Platform ini memungkinkan pengguna untuk terhubung dengan MetaMask, melihat saldo dompet mereka, dan membuat donasi yang direkam di smart contract.

### ✨ Fitur Utama

- 🔗 **Wallet Integration**: Koneksi MetaMask dengan manajemen state yang robust
- 💰 **Balance Display**: Tampil real-time saldo wallet dengan auto-refresh
- 💸 **Donation Form**: Form interaktif untuk mendonasikan ETH ke smart contract
- 📊 **Transaction History**: Daftar transaksi dari backend API dan blockchain
- 📱 **Responsive Design**: Sepenuhnya responsif menggunakan Tailwind CSS dan CSS Grid/Flexbox
- ⚠️ **Error Handling**: Penanganan error komprehensif untuk koneksi wallet
- 🎨 **Modern UI**: Dark theme dengan gradient dan animasi yang smooth
- 🚀 **Performance**: Optimized dengan lazy loading dan code splitting

## 🏗️ Tech Stack

### Frontend
- **React 18.2** - UI Library
- **Vite 5.0** - Build tool
- **Tailwind CSS 3.4** - Styling framework
- **Ethers.js 6.9** - Blockchain interaction
- **Context API** - State management

### Backend
- **Node.js** - Runtime environment
- **Express.js 4.18** - REST API framework
- **CORS** - Cross-origin resource sharing

### Blockchain
- **Solidity 0.8.19** - Smart contract language
- **Ethereum Sepolia** - Testnet network
- **MetaMask** - Wallet integration

## 📁 Project Structure

```
uas-pweb/
├── smart-contracts/
│   └── DonationContract.sol         # Smart contract dengan fungsi donasi
├── backend/
│   ├── server.js                    # Express API server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── WalletConnect.jsx   # Wallet connection component
│   │   │   ├── BalanceDisplay.jsx  # Balance display component
│   │   │   ├── TransactionList.jsx # Transaction history
│   │   │   └── DonationForm.jsx    # Donation form
│   │   ├── context/
│   │   │   └── WalletContext.jsx   # Global wallet state
│   │   ├── hooks/
│   │   │   └── useWallet.js        # Custom wallet hook
│   │   ├── App.jsx                 # Main component
│   │   ├── main.jsx                # Entry point
│   │   └── index.css               # Global styles
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
├── README.md                        # Project documentation
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ dan npm/yarn
- **MetaMask** browser extension
- **Git** untuk version control
- Ether testnet gratis dari faucet

### Installation

#### 1. Clone Repository

```bash
git clone https://github.com/yourusername/uas-pweb.git
cd uas-pweb
```

#### 2. Setup Backend

```bash
cd backend
npm install
```

#### 3. Setup Frontend

```bash
cd frontend
npm install
```

### Configuration

#### Backend Environment (.env - optional)

```bash
PORT=5000
NODE_ENV=development
```

#### Frontend MetaMask Setup

1. Install [MetaMask](https://metamask.io/) extension
2. Buka MetaMask dan klik Settings → Networks → Add Network
3. Tambahkan Sepolia dengan data berikut:
   - **Network Name**: Ethereum Sepolia
   - **RPC URL**: `https://sepolia.infura.io/v3/YOUR_INFURA_KEY`
   - **Chain ID**: `11155111`
   - **Currency Symbol**: ETH
   - **Block Explorer**: `https://sepolia.etherscan.io`

#### Get Testnet ETH

Dapatkan Sepolia testnet ETH gratis dari:
- [Alchemy Faucet](https://www.alchemy.com/faucets/ethereum-sepolia)
- [QuickNode Faucet](https://faucet.quicknode.com/ethereum/sepolia)
- [Chainlink Faucet](https://faucets.chain.link/sepolia)

### Running the Application

#### Terminal 1 - Start Backend

```bash
cd backend
npm run dev
# Server akan berjalan di http://localhost:5000
```

#### Terminal 2 - Start Frontend

```bash
cd frontend
npm run dev
# App akan berjalan di http://localhost:5173
```

Browser akan terbuka otomatis. Jika tidak, buka [http://localhost:5173](http://localhost:5173)

## 📖 Usage Guide

### 1. Connect Wallet

1. Klik tombol "Connect Wallet" di header
2. Izinkan MetaMask untuk terhubung
3. Pilih akun yang ingin digunakan

### 2. View Balance

- Saldo wallet akan ditampilkan di card sebelah kanan
- Saldo diperbarui otomatis setiap 10 detik
- Klik refresh icon untuk update manual

### 3. Make a Donation

1. Masukkan jumlah ETH yang ingin didonasikan
2. Gunakan quick select buttons untuk nominal populer
3. Klik "Donate Now"
4. Konfirmasi transaksi di MetaMask
5. Tunggu confirmasi blockchain
6. Lihat hash transaksi di Etherscan

### 4. View Transactions

- **Backend Tab**: Menampilkan dummy data dari API
- **Blockchain Tab**: Menampilkan transaksi dari blockchain Sepolia
- Klik Refresh untuk memperbarui data

## 🔧 Smart Contract Details

### DonationContract.sol

```solidity
struct Donation {
    address donor;
    uint256 amount;
    uint256 timestamp;
}

function donate() public payable - Membuat donasi baru
function getDonationCount() public view - Jumlah donasi total
function getDonations(uint256 limit, uint256 offset) - Ambil donasi dengan pagination
function getTotalDonations() public view - Total nilai donasi
function getContractBalance() public view - Saldo contract
```

### Events

- `DonationReceived(address indexed donor, uint256 amount, uint256 timestamp)` - Ketika ada donasi baru
- `DonationWithdrawn(address indexed recipient, uint256 amount)` - Ketika ada penarikan dana

## 📡 API Endpoints

### Backend REST API

#### Get All Donations
```bash
GET /api/transactions?limit=10&offset=0
```

Response:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "from": "0x...",
      "to": "0xDonation...",
      "amount": "0.5",
      "timestamp": 1234567890,
      "status": "completed"
    }
  ],
  "total": 10,
  "limit": 10,
  "offset": 0
}
```

#### Get Transaction by ID
```bash
GET /api/transactions/:id
```

#### Get Donation Statistics
```bash
GET /api/donations/stats
```

Response:
```json
{
  "success": true,
  "data": {
    "totalAmount": "15.45",
    "totalDonations": 10,
    "uniqueDonors": 8,
    "averageDonation": "1.54",
    "topDonation": "5.00"
  }
}
```

#### Get Top Donors
```bash
GET /api/donors/top?limit=5
```

#### Record New Donation
```bash
POST /api/donations
Body: { "from": "0x...", "amount": "0.5" }
```

#### Health Check
```bash
GET /api/health
```

## 🎨 UI Components

### WalletConnect
- Menampilkan status koneksi
- Tombol untuk connect/disconnect
- Error handling dengan alert
- Menampilkan address terpendek

### BalanceDisplay
- Saldo wallet real-time
- Auto-refresh setiap 10 detik
- Copy address to clipboard
- Last updated timestamp

### DonationForm
- Input field untuk jumlah
- Quick select buttons
- Error dan success alerts
- Transaction hash link ke Etherscan
- Info tentang testnet dan faucet

### TransactionList
- Tab untuk Backend API dan Blockchain
- Pagination support
- Loading dan error states
- Responsive table layout

## 🚨 Error Handling

Aplikasi menangani berbagai error scenarios:

1. **MetaMask Not Installed**
   - Message: "MetaMask tidak ditemukan"
   - Suggestion: Install MetaMask

2. **Wrong Network**
   - Otomatis detect network changes
   - Reload page untuk sync

3. **Insufficient Balance**
   - Validate jumlah donasi
   - Suggest untuk top-up dari faucet

4. **Transaction Failed**
   - Tampilkan error message
   - Link ke Etherscan untuk debug

5. **API Connection Error**
   - Fallback ke dummy data
   - Retry button

## 📊 Performance Optimization

- ✅ Code splitting dengan dynamic imports
- ✅ Lazy loading components
- ✅ Memoization untuk prevent re-renders
- ✅ CSS minification dengan Tailwind
- ✅ Image optimization
- ✅ Efficient state management dengan Context API

## 🔒 Security Considerations

- ✅ No private keys stored locally
- ✅ CORS configured untuk backend
- ✅ Input validation di form
- ✅ Safe contract interactions
- ✅ Event-based updates

## 🐛 Troubleshooting

### Issue: MetaMask connection fails

**Solution:**
1. Pastikan MetaMask extension terinstall
2. Refresh page browser
3. Check network connection
4. Clear MetaMask cache

### Issue: Wrong balance displayed

**Solution:**
1. Click refresh button di BalanceDisplay
2. Verifikasi network adalah Sepolia
3. Check transaction history di Etherscan

### Issue: Backend tidak connect

**Solution:**
```bash
# Terminal 1
cd backend
npm install
npm run dev

# Pastikan port 5000 tidak digunakan
lsof -i :5000  # macOS/Linux
netstat -ano | findstr :5000  # Windows
```

### Issue: Transaction pending lama

**Solution:**
1. Check di [Sepolia Etherscan](https://sepolia.etherscan.io/)
2. Tunggu beberapa menit
3. Gas price biasanya rendah di testnet

## 📚 Learning Resources

- [Ethers.js Documentation](https://docs.ethers.org/)
- [Solidity Documentation](https://docs.soliditylang.org/)
- [MetaMask Developer Docs](https://docs.metamask.io/)
- [Sepolia Testnet](https://sepolia.etherscan.io/)
- [Ethereum Smart Contracts](https://ethereum.org/en/developers/)
- [React Hooks](https://react.dev/reference/react)
- [Tailwind CSS](https://tailwindcss.com/)

## 🚀 Deployment Guide

### Deploy Smart Contract

1. Compile contract:
   ```bash
   # Menggunakan Remix IDE di browser
   # https://remix.ethereum.org/
   ```

2. Deploy ke Sepolia:
   - Buka Remix IDE
   - Paste DonationContract.sol
   - Compile (Ctrl+S)
   - Deploy dengan MetaMask ke Sepolia
   - Copy contract address

3. Update contract address di `frontend/src/components/DonationForm.jsx`

### Deploy Backend

**Option 1: Heroku**
```bash
heroku create your-app-name
git push heroku main
heroku logs --tail
```

**Option 2: Railway**
```bash
railway init
railway up
```

**Option 3: Render**
```bash
# Dari dashboard Render
# Connect GitHub repo
# Pilih branch
# Deploy
```

### Deploy Frontend

**Option 1: Vercel**
```bash
npm install -g vercel
vercel
```

**Option 2: Netlify**
```bash
npm install -g netlify-cli
netlify deploy
```

**Option 3: GitHub Pages**
```bash
npm run build
# Deploy dist folder ke GitHub Pages
```

## 📄 License

MIT License - Lihat [LICENSE](LICENSE) untuk details

## 👨‍💻 Author

- **Name**: Your Name
- **Email**: your.email@example.com
- **GitHub**: [@yourusername](https://github.com/yourusername)

## 🤝 Contributing

Contributions are welcome! Silakan buka Pull Request dengan deskripsi perubahan.

### Development Setup

```bash
# Fork dan clone repo
git clone https://github.com/yourusername/uas-pweb.git
cd uas-pweb

# Buat feature branch
git checkout -b feature/amazing-feature

# Commit changes
git commit -m 'Add amazing feature'

# Push ke branch
git push origin feature/amazing-feature

# Buat Pull Request
```

## 📞 Support

Jika ada pertanyaan atau issues:
1. Cek [Issues](https://github.com/yourusername/uas-pweb/issues)
2. Buat issue baru dengan deskripsi detail
3. Attach screenshot/error messages
4. Tag dengan label yang sesuai

## 🎓 Course Information

**Course:** Full-Stack Web3 Development  
**CPMK 2:** Mengembangkan aplikasi web full-stack yang fungsional, responsif, dan aman, serta mengintegrasikan fungsi untuk berinteraksi dengan blockchain dan smart contract.

**Requirements Checklist:**
- ✅ Frontend (React.js) - Komponen untuk transaksi & daftar donasi
- ✅ Wallet Integration - Ethers.js dengan MetaMask
- ✅ Balance Display - Saldo wallet real-time
- ✅ Backend API - GET /api/transactions dengan dummy data JSON
- ✅ Blockchain Integration - Ethereum Sepolia testnet
- ✅ Smart Contract - DonationContract dengan read/write functions
- ✅ Responsive Design - CSS Grid/Flexbox dengan Tailwind
- ✅ Error Handling - Comprehensive error handling untuk wallet connection
- ✅ GitHub Repository - Complete with README dan instructions

---

**Last Updated:** Januari 2025  
**Version:** 1.0.0

Selamat menggunakan Donation Platform! 🎉
