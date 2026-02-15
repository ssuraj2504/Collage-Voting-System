const Block = require('./Block');
const crypto = require('crypto');

/**
 * Blockchain class manages the chain of blocks
 * Provides methods to add blocks and validate chain integrity
 */
class Blockchain {
    /**
     * Initialize blockchain with existing chain or create genesis block
     * @param {Array} existingChain - Optional existing chain to load
     */
    constructor(existingChain = null) {
        if (existingChain && existingChain.length > 0) {
            // Load existing blockchain from database
            this.chain = existingChain;
        } else {
            // Create new blockchain with genesis block
            this.chain = [this.createGenesisBlock()];
        }
    }

    /**
     * Create the first block in the blockchain (Genesis Block)
     * @returns {Block} Genesis block
     */
    createGenesisBlock() {
        return new Block(0, new Date().toISOString(), 'GENESIS', 'GENESIS', 'GENESIS', '0');
    }

    /**
     * Get the most recent block in the chain
     * @returns {Block} Latest block
     */
    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

    /**
     * Add a new vote block to the blockchain
     * @param {string} voterId - Student ID (will be hashed)
     * @param {string} candidateId - Candidate's MongoDB ObjectId
     * @param {string} electionId - Election's MongoDB ObjectId
     * @returns {Block} The newly created block
     */
    addBlock(voterId, candidateId, electionId) {
        const voterHash = this.hashVoterId(voterId);
        const latestBlock = this.getLatestBlock();
        const newIndex = latestBlock.index + 1;
        const timestamp = new Date().toISOString();
        const previousHash = latestBlock.hash;

        const newBlock = new Block(newIndex, timestamp, voterHash, candidateId, electionId, previousHash);
        this.chain.push(newBlock);

        return newBlock;
    }

    /**
     * Hash voter ID using SHA-256 for privacy
     * @param {string} voterId - Student/Voter ID
     * @returns {string} SHA-256 hash
     */
    hashVoterId(voterId) {
        return crypto.createHash('sha256').update(voterId.toString()).digest('hex');
    }

    /**
     * Validate the entire blockchain integrity
     * Checks that all hashes are correct and chain links are valid
     * @returns {boolean} True if chain is valid, false otherwise
     */
    isChainValid() {
        // Check each block starting from block 1 (skip genesis)
        for (let i = 1; i < this.chain.length; i++) {
            const currentBlock = this.chain[i];
            const previousBlock = this.chain[i - 1];

            // Verify block's hash is correct
            const recalculatedHash = new Block(
                currentBlock.index,
                currentBlock.timestamp,
                currentBlock.voterHash,
                currentBlock.candidateId,
                currentBlock.electionId,
                currentBlock.previousHash
            ).calculateHash();

            if (currentBlock.hash !== recalculatedHash) {
                console.log(`Block ${i} has been tampered with!`);
                return false;
            }

            // Verify chain link (previousHash matches)
            if (currentBlock.previousHash !== previousBlock.hash) {
                console.log(`Block ${i} chain link broken!`);
                return false;
            }
        }

        return true;
    }

    /**
     * Get all blocks in the chain
     * @returns {Array} Array of blocks
     */
    getChain() {
        return this.chain;
    }

    /**
     * Get total number of blocks (excluding genesis)
     * @returns {number} Number of vote blocks
     */
    getVoteCount() {
        return this.chain.length - 1; // Exclude genesis block
    }
}

module.exports = Blockchain;
