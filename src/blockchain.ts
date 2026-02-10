import SHA256 from 'crypto-js/sha256';

export interface BlockData {
  index: number;
  timestamp: number;
  data: string;
  previousHash: string;
  nonce: number;
  hash: string;
}

export class Block {
  public index: number;
  public timestamp: number;
  public data: string;
  public previousHash: string;
  public nonce: number = 0;
  public hash: string;

  constructor(index: number, timestamp: number, data: string, previousHash: string) {
    this.index = index;
    this.timestamp = timestamp;
    this.data = data;
    this.previousHash = previousHash;
    this.hash = this.calculateHash();
  }

  calculateHash(): string {
    const input = this.index + this.timestamp + JSON.stringify(this.data) + this.previousHash + this.nonce;
    return SHA256(input).toString();
  }

  mine(difficulty: number): number {
    const startTime = performance.now();
    const target = '0'.repeat(difficulty);
    
    while (this.hash.substring(0, difficulty) !== target) {
      this.nonce++;
      this.hash = this.calculateHash();
    }
    
    const endTime = performance.now();
    return Math.round(endTime - startTime);
  }

  getTruncatedHash(): string {
    return this.hash.substring(0, 10) + '...';
  }

  getTruncatedPreviousHash(): string {
    return this.previousHash.substring(0, 10) + '...';
  }
}

export class Blockchain {
  public chain: Block[] = [];
  public difficulty: number = 2;

  constructor() {
    this.createGenesisBlock();
  }

  private createGenesisBlock(): void {
    const genesisBlock = new Block(0, Date.now(), 'Genesis Block', '0');
    genesisBlock.mine(this.difficulty);
    this.chain.push(genesisBlock);
  }

  getLatestBlock(): Block {
    return this.chain[this.chain.length - 1];
  }

  addBlock(data: string): Block {
    const newBlock = new Block(
      this.chain.length,
      Date.now(),
      data,
      this.getLatestBlock().hash
    );
    newBlock.mine(this.difficulty);
    this.chain.push(newBlock);
    return newBlock;
  }

  isValid(): boolean {
    for (let i = 1; i < this.chain.length; i++) {
      const currentBlock = this.chain[i];
      const previousBlock = this.chain[i - 1];

      // Check if current block's hash is correct
      if (currentBlock.hash !== currentBlock.calculateHash()) {
        return false;
      }

      // Check if previous hash is correct
      if (currentBlock.previousHash !== previousBlock.hash) {
        return false;
      }

      // Check if block meets difficulty requirement
      if (!currentBlock.hash.startsWith('0'.repeat(this.difficulty))) {
        return false;
      }
    }
    return true;
  }

  setDifficulty(difficulty: number): void {
    this.difficulty = difficulty;
  }

  editBlockData(index: number, newData: string): void {
    if (index >= 0 && index < this.chain.length) {
      this.chain[index].data = newData;
      this.chain[index].hash = this.chain[index].calculateHash();
    }
  }
}
