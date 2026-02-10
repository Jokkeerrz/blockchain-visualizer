import { useState, useCallback } from 'react';
import { Blockchain } from './blockchain';
import { BlockCard } from './components/BlockCard';
import { ValidationStatus } from './components/ValidationStatus';
import { MiningForm } from './components/MiningForm';
import { TransactionLedger } from './components/TransactionLedger';
import './App.css';

function App() {
  const [blockchain, setBlockchain] = useState(() => new Blockchain());
  const [isMining, setIsMining] = useState(false);
  const [miningTime, setMiningTime] = useState<number | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleDifficultyChange = useCallback((newDifficulty: number) => {
    const newBlockchain = new Blockchain();
    newBlockchain.setDifficulty(newDifficulty);
    
    // Re-mine all existing blocks except genesis
    for (let i = 1; i < blockchain.chain.length; i++) {
      const block = blockchain.chain[i];
      newBlockchain.addBlock(block.data);
    }
    
    setBlockchain(newBlockchain);
    setMiningTime(null);
    setRefreshTrigger(prev => prev + 1);
  }, [blockchain]);

  const handleMine = useCallback(async (data: string) => {
    setIsMining(true);
    setMiningTime(null);

    // Use setTimeout to allow UI to update
    await new Promise(resolve => setTimeout(resolve, 0));

    try {
      const startTime = performance.now();
      blockchain.addBlock(data);
      const endTime = performance.now();
      
      const timeTaken = Math.round(endTime - startTime);
      setMiningTime(timeTaken);
      
      // Trigger re-render
      setBlockchain(new Blockchain());
      setBlockchain(() => {
        const newChain = new Blockchain();
        newChain.setDifficulty(blockchain.difficulty);
        newChain.chain = [...blockchain.chain];
        return newChain;
      });
      
      setRefreshTrigger(prev => prev + 1);
    } catch (error) {
      console.error('Mining error:', error);
    } finally {
      setIsMining(false);
    }
  }, [blockchain]);

  const handleEditBlock = useCallback((index: number, newData: string) => {
    blockchain.editBlockData(index, newData);
    setRefreshTrigger(prev => prev + 1);
  }, [blockchain]);

  const isChainValid = blockchain.isValid();

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1>🔗 Blockchain Visualizer</h1>
          <p className="subtitle">Explore how blockchain works with real-time visualization</p>
        </div>
      </header>

      <main className="container">
        {/* Validation Status */}
        <ValidationStatus isValid={isChainValid} blockCount={blockchain.chain.length} />

        {/* Mining Controls */}
        <MiningForm
          difficulty={blockchain.difficulty}
          onDifficultyChange={handleDifficultyChange}
          onMine={handleMine}
          isMining={isMining}
          miningTime={miningTime}
        />

        {/* Main Content Grid */}
        <div className="main-grid">
          {/* Blocks Visualization */}
          <div className="blocks-section">
            <h2>The Blockchain</h2>
            <p className="section-info">
              Each card represents a block. Blocks are chained together through hashes.
              Edit block data to see how tampering breaks the chain.
            </p>
            <div className="blocks-container">
              {blockchain.chain.map((block, index) => (
                <BlockCard
                  key={`${index}-${refreshTrigger}`}
                  block={block}
                  blockIndex={index}
                  isLinkedToPrevious={
                    index === 0 || block.previousHash === blockchain.chain[index - 1].hash
                  }
                  canTamper={true}
                  onEdit={handleEditBlock}
                  isValid={isChainValid}
                />
              ))}
            </div>
          </div>

          {/* Transaction Ledger */}
          <aside className="ledger-section">
            <TransactionLedger
              blocks={blockchain.chain.map(block => ({
                index: block.index,
                data: block.data,
                timestamp: block.timestamp
              }))}
            />
          </aside>
        </div>
      </main>

      <footer className="app-footer">
        <p>
          Learn how blockchain works: Blocks contain data, a hash of the previous block, and a nonce found through mining.
          Tampering with any block breaks the chain because hashes no longer match. ⛓️
        </p>
      </footer>
    </div>
  );
}

export default App;
