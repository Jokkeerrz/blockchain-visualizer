import React from 'react';
import './TransactionLedger.css';

interface TransactionLedgerProps {
  blocks: Array<{ index: number; data: string; timestamp: number }>;
}

export const TransactionLedger: React.FC<TransactionLedgerProps> = ({ blocks }) => {
  return (
    <div className="transaction-ledger">
      <h3>Transaction Ledger</h3>
      <div className="ledger-content">
        {blocks.length === 0 ? (
          <p className="empty-message">No transactions yet</p>
        ) : (
          <ul className="transaction-list">
            {blocks.map((block) => (
              <li key={block.index} className="transaction-item">
                <span className="transaction-index">Block {block.index}</span>
                <span className="transaction-data">{block.data}</span>
                <span className="transaction-time">
                  {new Date(block.timestamp).toLocaleTimeString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
