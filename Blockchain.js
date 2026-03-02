/**
 * Seminar 2.1 Blockchain primitive
 */

const SHA256 = require('ethereum-cryptography/sha256').sha256;
const utf8ToBytes = require('ethereum-cryptography/utils').utf8ToBytes;

class Block {
    constructor(data) {
        this.data = data; // Here we simplify data, let it be just a simple string
        this.previousHash = null;
    }

    toHash() {
        const hashBytes = utf8ToBytes(this.data + this.previousHash);
        return SHA256(hashBytes); // a hash as byte array
    }
}

class Blockchain {
    constructor() {
        // TODO 1: Create the genesis block here
        this.chain = [new Block('genesis')];
    }

    addBlock(block) {
        // TODO 2 Compute block.previousHash = previousBlock.toHash()
        const previousBlock = this.chain[this.chain.length - 1];
        block.previousHash = previousBlock.toHash();
        this.chain.push(block);
    }

    isValid() {
        // TODO 3 Check every block previous hash
        for (let i = 1; i < this.chain.length; i++) {
            const current = this.chain[i];
            const prev = this.chain[i - 1];

            const expectedPrevHash = prev.toHash();
            const actualPrevHash = current.previousHash;

            // compare byte arrays
            if (!expectedPrevHash || !actualPrevHash || expectedPrevHash.length !== actualPrevHash.length) {
                return false;
            }
            for (let j = 0; j < expectedPrevHash.length; j++) {
                if (expectedPrevHash[j] !== actualPrevHash[j]) {
                    return false;
                }
            }
        }
        return true;
    }
}

module.exports = { Block, Blockchain };