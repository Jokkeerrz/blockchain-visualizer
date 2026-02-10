import React from 'react';
import './MiningForm.css';

interface MiningFormProps {
  difficulty: number;
  onDifficultyChange: (difficulty: number) => void;
  onMine: (data: string) => Promise<void>;
  isMining: boolean;
  miningTime: number | null;
}

export const MiningForm: React.FC<MiningFormProps> = ({
  difficulty,
  onDifficultyChange,
  onMine,
  isMining,
  miningTime
}) => {
  const [blockData, setBlockData] = React.useState('');

  const handleMine = async () => {
    if (blockData.trim()) {
      await onMine(blockData);
      setBlockData('');
    }
  };

  const handleAutoMine = async () => {
    const transactions = [
      'Alice pays Bob 10',
      'Bob pays Charlie 5',
      'Charlie pays Alice 3',
      'David pays Eve 8'
    ];

    for (const tx of transactions) {
      await onMine(tx);
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  };

  return (
    <div className="mining-form">
      <div className="controls-section">
        <div className="control-group">
          <label>Difficulty Level:</label>
          <div className="difficulty-buttons">
            {[1, 2, 3, 4].map(level => (
              <button
                key={level}
                className={`difficulty-btn ${difficulty === level ? 'active' : ''}`}
                onClick={() => onDifficultyChange(level)}
                disabled={isMining}
              >
                Level {level}
              </button>
            ))}
          </div>
          <p className="difficulty-info">
            {difficulty === 1 && 'Mining: 1 leading zero'}
            {difficulty === 2 && 'Mining: 2 leading zeros'}
            {difficulty === 3 && 'Mining: 3 leading zeros'}
            {difficulty === 4 && 'Mining: 4 leading zeros'}
          </p>
        </div>

        <div className="control-group">
          <label htmlFor="block-data">Block Data (Transaction):</label>
          <input
            id="block-data"
            type="text"
            value={blockData}
            onChange={(e) => setBlockData(e.target.value)}
            placeholder="e.g., Alice pays Bob 10"
            disabled={isMining}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !isMining && blockData.trim()) {
                handleMine();
              }
            }}
          />
        </div>

        <div className="button-group">
          <button
            onClick={handleMine}
            disabled={isMining || !blockData.trim()}
            className="btn-primary"
          >
            {isMining ? 'Mining...' : 'Mine Block'}
          </button>
          <button
            onClick={handleAutoMine}
            disabled={isMining}
            className="btn-secondary"
          >
            Auto-Mine 4 Blocks
          </button>
        </div>

        {miningTime !== null && (
          <div className="mining-result">
            ⚡ Mined in <strong>{miningTime}ms</strong>
          </div>
        )}
      </div>

      {isMining && (
        <div className="mining-spinner">
          <div className="spinner"></div>
          <p>Mining block... This may take a moment depending on difficulty.</p>
        </div>
      )}
    </div>
  );
};
