const crypto = require('crypto');

/**
 * Block class represents a single block in the blockchain
 * Each block contains vote information and cryptographic hashes
 */
class Block {
  /**
   * Constructor for creating a new block
   * @param {number} index - Position of block in chain
   * @param {string} timestamp - Time when block was created
   * @param {string} voterHash - SHA-256 hash of voter's student ID (for privacy)
   * @param {string} candidateId - MongoDB ObjectId of the candidate
   * @param {string} electionId - MongoDB ObjectId of the election
   * @param {string} previousHash - Hash of the previous block in chain
   */
  constructor(index, timestamp, voterHash, candidateId, electionId, previousHash = '') {
    this.index = index;
    this.timestamp = timestamp;
    this.voterHash = voterHash;
    this.candidateId = candidateId;
    this.electionId = electionId;
    this.previousHash = previousHash;
    this.hash = this.calculateHash();
  }

  /**
   * Calculate SHA-256 hash for this block
   * Hash is based on all block properties except the hash itself
   * @returns {string} SHA-256 hash of the block
   */
  calculateHash() {
    const data = this.index + this.timestamp + this.voterHash + 
                 this.candidateId + this.electionId + this.previousHash;
    return crypto.createHash('sha256').update(data).digest('hex');
  }
}

module.exports = Block;
