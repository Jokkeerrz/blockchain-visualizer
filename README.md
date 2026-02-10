# 🔗 Blockchain Visualizer

An interactive web application that visualizes blockchain technology in real-time. Watch blocks being mined, understand how hashing works, and see what happens when someone tries to tamper with the blockchain.

## 🎯 Features

### Core Features
- **Display the Blockchain**: Each block shows its number, timestamp, data, previous hash, nonce, and hash
- **Mining**: Input transaction data and click "Mine Block" to start the mining process
- **Real-time Validation**: Visual indicator shows whether the blockchain is valid (green) or broken (red)
- **Difficulty Selector**: Choose difficulty levels 1-4 (each adds a leading zero requirement)
- **Tamper Detection**: Edit block data to break the chain and watch validation fail
- **Auto-Mining**: Quickly mine multiple blocks at once to see the chain grow
- **Transaction Ledger**: View all transactions in chronological order

### Visual Features
- **Block Linking**: Color-coded visual indicators show which blocks are properly linked
- **Mining Time**: Display how long each mining operation took
- **Chain Status Indicator**: Pulsing indicator shows chain health at a glance
- **Responsive Design**: Works on desktop and mobile devices
- **Dark Theme**: Easy on the eyes with modern dark UI

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd blockchain-visualizer
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and go to `http://localhost:3000/`

## 📚 How It Works

### Understanding the Blockchain

1. **Genesis Block**: The first block (Block #0) is created automatically when the app loads

2. **Mining Blocks**: 
   - Enter transaction data (e.g., "Alice pays Bob 10")
   - Click "Mine Block"
   - The app finds a nonce that makes the hash start with the required number of zeros
   - The block is added to the chain

3. **Hash Linking**:
   - Each block contains the hash of the previous block
   - This creates an unbreakable chain
   - If you change data in any block, its hash changes
   - This breaks the link to the next block

4. **Validation**:
   - The app continuously checks if the chain is valid
   - A valid chain has all blocks properly linked and correctly hashed
   - Tampering with any block makes the entire chain invalid

### Difficulty Levels

The difficulty determines how many leading zeros are required in the hash:

- **Level 1** (Easy): 1 leading zero - Mines almost instantly
- **Level 2** (Medium): 2 leading zeros - Takes a few milliseconds  
- **Level 3** (Hard): 3 leading zeros - Takes longer (seconds)
- **Level 4** (Very Hard): 4 leading zeros - Takes much longer (10+ seconds)

Higher difficulty = harder to find valid nonce = better security

## 🎮 Usage Guide

### Mining Your First Block

1. Type a transaction in the "Block Data" input field
   - Example: "Alice pays Bob 10"
   
2. Select a difficulty level (start with Level 2)

3. Click "Mine Block"

4. Watch the mining animation as the app finds the right nonce

5. See your new block appear in the blockchain visualization

### Tampering with Blocks

1. Click the "Edit" button on any block (except Block #0)

2. Change the data

3. Click "Save"

4. Watch the chain validation status turn red

5. Notice how broken links are highlighted

### Auto-Mining

Click "Auto-Mine 4 Blocks" to quickly add 4 sample transactions to the chain:
- "Alice pays Bob 10"
- "Bob pays Charlie 5"
- "Charlie pays Alice 3"
- "David pays Eve 8"

### Change Difficulty

1. Select a new difficulty level (1-4)

2. All existing blocks will be re-mined at the new difficulty

3. Observe how mining time changes with difficulty

## 🏗️ Project Structure

```
blockchain-visualizer/
├── src/
│   ├── components/          # React components
│   │   ├── BlockCard.tsx   # Individual block display
│   │   ├── BlockCard.css   # Block styles
│   │   ├── MiningForm.tsx  # Mining controls
│   │   ├── MiningForm.css  # Mining form styles
│   │   ├── ValidationStatus.tsx  # Chain status display
│   │   ├── ValidationStatus.css  # Status styles
│   │   ├── TransactionLedger.tsx # Transaction list
│   │   └── TransactionLedger.css # Ledger styles
│   ├── blockchain.ts       # Blockchain logic (Block, Blockchain classes)
│   ├── App.tsx            # Main application component
│   ├── App.css            # Application styles
│   ├── main.tsx           # React entry point
│   └── index.css          # Global styles
├── index.html              # HTML template
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript configuration
├── tsconfig.node.json      # TypeScript config for Vite
├── vite.config.ts          # Vite configuration
└── README.md              # This file
```

## 💻 Technology Stack

- **React 18**: UI framework
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server
- **crypto-js**: SHA-256 hashing for blockchain
- **CSS3**: Modern styling and animations

## 🔐 Blockchain Implementation

### Block Class
```typescript
class Block {
  index: number
  timestamp: number
  data: string        // Transaction data
  previousHash: string // Hash of previous block
  nonce: number       // Found during mining
  hash: string        // Current block's hash
  
  calculateHash()     // SHA-256 of block data
  mine(difficulty)    // Find nonce with leading zeros
}
```

### Blockchain Class
```typescript
class Blockchain {
  chain: Block[]
  difficulty: number
  
  addBlock(data): Block           // Mine new block
  isValid(): boolean              // Check chain validity
  setDifficulty(level): void      // Change mining difficulty
  editBlockData(index, data): void // Modify block (for demo)
}
```

## 📈 Learn More

### What's Happening Under the Hood

1. **Hashing**: Each block contains a hash (SHA-256) of its data
2. **Chaining**: Each block references the previous block's hash
3. **Proof of Work**: Mining finds a nonce that makes the hash start with 0s
4. **Immutability**: Changing old data breaks all subsequent blocks
5. **Validation**: The chain checks all links and hashes are valid

### Real-World Blockchain

This visualizer demonstrates core blockchain concepts used in:
- Bitcoin: Uses SHA-256 hashing and proof-of-work
- Ethereum: Uses Keccak-256 hashing
- Other cryptocurrencies: Use similar validation logic

## 🚀 Build for Production

To create an optimized production build:

```bash
npm run build
```

This creates a `dist/` folder with optimized files ready to deploy.

To preview the production build:

```bash
npm run preview
```

## 🐛 Known Limitations

1. **In-Memory Storage**: All blockchain data is stored in browser memory
   - Refreshing the page resets the blockchain
   - Data is not persisted to disk

2. **Single-User**: No network functionality
   - Only one instance per browser
   - Can't sync between different computers

3. **No Keys/Signatures**: Simplified version
   - Real blockchains use cryptographic signatures
   - This demo doesn't verify transaction authenticity

4. **Simplified Difficulty**: 
   - Real blockchains auto-adjust difficulty
   - This version uses fixed difficulty levels

## 🔮 Future Enhancements

Possible features to add:

- [ ] Persistent storage (localStorage)
- [ ] Digital signatures for transactions
- [ ] Network simulation (multiple peers)
- [ ] More hashing algorithms
- [ ] Merkle tree visualization
- [ ] Block rewards and mining pools
- [ ] Transaction validation rules
- [ ] Export blockchain to file

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as an educational tool to visualize blockchain technology.

## 📧 Support

For questions or issues, check the source code comments or modify the application to experiment with blockchain concepts!

---

**Happy Mining! 🔗⛏️**
