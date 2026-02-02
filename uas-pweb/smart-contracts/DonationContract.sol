// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title DonationContract
 * @dev Decentralized Donation Platform on Ethereum Sepolia
 * @notice Simple contract untuk menerima dan track donasi
 */
contract DonationContract {
    
    // ==================== Data Structures ====================
    
    struct Donation {
        address donor;
        uint256 amount;
        uint256 timestamp;
    }

    // ==================== State Variables ====================
    
    Donation[] public donations;
    uint256 public totalDonations;
    address public contractOwner;
    
    mapping(address => uint256) public donorTotalAmount;
    mapping(address => uint256) public donorCount;

    // ==================== Events ====================
    
    event DonationReceived(
        address indexed donor, 
        uint256 amount, 
        uint256 timestamp
    );
    
    event FundsWithdrawn(
        address indexed recipient, 
        uint256 amount,
        uint256 timestamp
    );

    // ==================== Constructor ====================
    
    constructor() {
        contractOwner = msg.sender;
    }

    // ==================== Main Functions ====================
    
    /**
     * @dev Terima donasi dari pengirim
     * Minimal donasi: 0.001 ETH
     */
    function donate() public payable {
        require(msg.value > 0, "Donation amount must be greater than 0");
        require(msg.sender != address(0), "Invalid sender address");
        
        // Simpan donation ke array
        donations.push(Donation(
            msg.sender,
            msg.value,
            block.timestamp
        ));
        
        // Update totals
        totalDonations += msg.value;
        donorTotalAmount[msg.sender] += msg.value;
        donorCount[msg.sender] += 1;
        
        // Emit event
        emit DonationReceived(msg.sender, msg.value, block.timestamp);
    }

    /**
     * @dev Terima ETH langsung ke contract
     * Otomatis trigger donate()
     */
    receive() external payable {
        donate();
    }

    // ==================== View Functions ====================
    
    /**
     * @dev Dapatkan total jumlah donasi yang pernah diterima
     */
    function getDonationCount() public view returns (uint256) {
        return donations.length;
    }

    /**
     * @dev Dapatkan total nilai semua donasi
     */
    function getTotalDonations() public view returns (uint256) {
        return totalDonations;
    }

    /**
     * @dev Dapatkan saldo contract
     */
    function getContractBalance() public view returns (uint256) {
        return address(this).balance;
    }

    /**
     * @dev Dapatkan donasi berdasarkan index
     */
    function getDonationByIndex(uint256 _index) public view returns (
        address donor,
        uint256 amount,
        uint256 timestamp
    ) {
        require(_index < donations.length, "Index out of bounds");
        Donation memory donation = donations[_index];
        return (donation.donor, donation.amount, donation.timestamp);
    }

    /**
     * @dev Dapatkan daftar donasi dengan pagination (newest first)
     * @param _limit Jumlah donasi yang diambil
     * @param _offset Offset untuk pagination
     */
    function getDonations(uint256 _limit, uint256 _offset) 
        public 
        view 
        returns (Donation[] memory)
    {
        uint256 totalCount = donations.length;
        
        // Handle empty list
        if (totalCount == 0) {
            return new Donation[](0);
        }
        
        // Handle offset out of range
        if (_offset >= totalCount) {
            return new Donation[](0);
        }
        
        // Calculate size
        uint256 remaining = totalCount - _offset;
        uint256 size = remaining < _limit ? remaining : _limit;
        
        Donation[] memory result = new Donation[](size);
        
        // Fill array (newest first)
        for (uint256 i = 0; i < size; i++) {
            uint256 index = totalCount - 1 - (_offset + i);
            result[i] = donations[index];
        }
        
        return result;
    }

    /**
     * @dev Dapatkan total donasi dari donor tertentu
     */
    function getDonorTotal(address _donor) public view returns (uint256) {
        return donorTotalAmount[_donor];
    }

    /**
     * @dev Dapatkan jumlah donasi dari donor tertentu
     */
    function getDonorDonationCount(address _donor) public view returns (uint256) {
        return donorCount[_donor];
    }

    /**
     * @dev Dapatkan statistik platform
     */
    function getStats() public view returns (
        uint256 totalDonationCount,
        uint256 totalDonationAmount,
        uint256 contractBalance
    ) {
        return (
            donations.length,
            totalDonations,
            address(this).balance
        );
    }

    /**
     * @dev Dapatkan recent donations
     */
    function getRecentDonations(uint256 _count) 
        public 
        view 
        returns (Donation[] memory)
    {
        uint256 totalCount = donations.length;
        uint256 size = _count < totalCount ? _count : totalCount;
        
        Donation[] memory result = new Donation[](size);
        
        for (uint256 i = 0; i < size; i++) {
            result[i] = donations[totalCount - 1 - i];
        }
        
        return result;
    }

    // ==================== Admin Functions ====================
    
    /**
     * @dev Owner withdraw donasi dari contract
     */
    function withdraw(uint256 _amount) public {
        require(msg.sender == contractOwner, "Only owner can withdraw");
        require(_amount > 0, "Withdraw amount must be greater than 0");
        require(_amount <= address(this).balance, "Insufficient contract balance");
        
        (bool success, ) = payable(contractOwner).call{value: _amount}("");
        require(success, "Withdrawal failed");
        
        emit FundsWithdrawn(msg.sender, _amount, block.timestamp);
    }

    /**
     * @dev Owner withdraw semua saldo
     */
    function withdrawAll() public {
        require(msg.sender == contractOwner, "Only owner can withdraw");
        uint256 balance = address(this).balance;
        require(balance > 0, "No funds to withdraw");
        
        (bool success, ) = payable(contractOwner).call{value: balance}("");
        require(success, "Withdrawal failed");
        
        emit FundsWithdrawn(msg.sender, balance, block.timestamp);
    }

    /**
     * @dev Change contract owner
     */
    function changeOwner(address _newOwner) public {
        require(msg.sender == contractOwner, "Only owner can change owner");
        require(_newOwner != address(0), "Invalid new owner address");
        contractOwner = _newOwner;
    }
}

